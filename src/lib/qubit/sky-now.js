// What the home page draws: where the planets are at a moment, and the festivals of the coming weeks. Pure, so it is
// tested without a browser.
import { GLYPH, PLANETS, SIGN_NAMES, dms, elong, lon, signOf, speed } from "./ephem.js";
import { addDays, festivalsOn, gregToJdn, islamicEventsInYear } from "./calendars.js";
import { SIKH_DAYS, christianDays, eastEaster, jewishDays } from "./faith-dates.js";

// Days the monthly calendar does not carry because they follow the Sun, not the Moon: month, day, name, faith. The same
// days as in the calendar of all faiths (allFaithDays).
const SOLAR = [[1, 14, "Makar Sankranti and Pongal", "Hindu"], [3, 21, "Navroz", "Parsi and Baha'i"], [8, 16, "Parsi New Year (Shahenshahi)", "Parsi and Baha'i"], [12, 8, "Bodhi Day", "Buddhist"]];

/** Every planet at a moment: its longitude, its sign and whether it seems to move backwards. */
export const planetsAt = (date) => PLANETS.map((name) => {
  const x = lon(name, date), v = speed(name, date);
  return { name, glyph: GLYPH[name], lon: x, sign: SIGN_NAMES[signOf(x)], at: dms(x), speed: v, back: v < 0 };
});

/** The Moon's angle from the Sun (0 new, 180 full) and how much of its face is lit, 0 to 1. */
export function moonAt(date) {
  const angle = elong(date), lit = (1 - Math.cos((angle * Math.PI) / 180)) / 2;
  const name = lit < 0.02 ? "New Moon" : lit > 0.98 ? "Full Moon" : Math.abs(lit - 0.5) < 0.06 ? (angle < 180 ? "First quarter" : "Last quarter") : `${angle < 180 ? "Waxing" : "Waning"} ${lit < 0.5 ? "crescent" : "gibbous"}`;
  return { angle, lit, name };
}

/** Where to write each glyph so that none overlap: the true angles, pushed apart until they are `min` degrees from each other. */
export function spread(angles, min = 13) {
  const order = angles.map((a, i) => ({ i, a })).sort((p, q) => p.a - q.a), n = order.length;
  for (let round = 0; round < 60; round++) {
    let moved = false;
    for (let k = 0; k < n; k++) {
      const p = order[k], q = order[(k + 1) % n], room = q.a - p.a + (k === n - 1 ? 360 : 0);
      if (room < min - 0.01) { const d = (min - room) / 2; p.a -= d; q.a += d; moved = true; }
    }
    if (!moved) break;
  }
  const out = [];
  for (const { i, a } of order) out[i] = ((a % 360) + 360) % 360;
  return out;
}

/**
 * The festivals of the next `days` days for a place, a day at a time: [{ j, name, faith }]. It is a generator because a
 * month of tithis takes a moment to work out, and the page does a few days whenever the browser is free.
 */
export function* comingUp(from, at, days = 45) {
  const first = gregToJdn(from.y, from.m, from.d), last = first + days, cache = new Map(), fixed = [];
  for (const y of new Set([from.y, addDays(from, days).y])) {
    for (const e of islamicEventsInYear(y)) fixed.push({ j: e.jdn, name: e.name, faith: "Muslim" });
    for (const c of christianDays(y)) if (c.big) fixed.push({ j: c.j, name: c.name, faith: "Christian" });
    for (const c of jewishDays(y)) fixed.push({ j: c.j, name: c.name, faith: "Jewish" });
    fixed.push({ j: eastEaster(y), name: "Orthodox Easter", faith: "Christian" });
    for (const [m, d, name, faith] of SOLAR) fixed.push({ j: gregToJdn(y, m, d), name, faith });
    for (const [m, d, name] of SIKH_DAYS) fixed.push({ j: gregToJdn(y, m, d), name, faith: "Sikh" });
  }
  const seen = new Set();
  for (let j = first; j < last; j++) {
    const d = addDays(from, j - first);
    const today = [...festivalsOn(d.y, d.m, d.d, at, cache).map((f) => ({ j, name: f.name, faith: "Hindu" })), ...fixed.filter((f) => f.j === j)];
    yield today.filter((f) => !seen.has(f.name) && seen.add(f.name));
  }
}
