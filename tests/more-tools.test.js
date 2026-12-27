// The games for two names, ages and birthdays, the parts of a day, moles, yogas and saved birth details.
import { describe, it, expect, vi } from "vitest";
import React from "react";
import { renderToString } from "react-dom/server";
import { flames, letterGame, nameMatch } from "../src/lib/qubit/name-games.js";
import { BIRTHDAYS, between, birthdayIn, nextBirthday } from "../src/lib/qubit/birthdays.js";
import { DAY_PARTS, ghatiAt, muhurtas, praharAt, shoolOf } from "../src/lib/qubit/day-parts.js";
import { MOLES, YOGA_KINDS, YOGA_LIST } from "../src/lib/qubit/signs-and-yogas.js";
import { MAX_PEOPLE, birthOf, readPeople, removePerson, savePerson } from "../src/lib/people.js";
import { dayTimes } from "../src/lib/qubit/panchang-day.js";
import { PLACES } from "../src/lib/qubit/calendars.js";
import { MORE_TOOLS } from "../src/lib/qubit-tools-more.js";
import { MORE_SEO } from "../src/lib/qubit-seo/tools-more.js";
import { kitTools } from "../src/lib/qubit-tools-kits.js";

vi.mock("@/tools/utils.js", () => ({ copyText: async () => {}, saveBlob: () => {} }));
vi.stubGlobal("React", React);
const N = await import("../src/tools/names/name-tools.jsx");
const { default: MoleMap } = await import("../src/tools/names/MoleMap.jsx");
const { default: YogaList } = await import("../src/tools/names/YogaList.jsx");
const { default: VedicClock } = await import("../src/tools/panchang/VedicClock.jsx");
const { PanchangCity } = await import("../src/tools/lists/panchang.jsx");
const html = (C, p) => renderToString(React.createElement(C, p)), BAD = /NaN|undefined|\[object|>null</, D = (y, m, d) => ({ y, m, d }), DELHI = PLACES[0];

describe("two names", () => {
  it("counts letters and adds neighbours", () => {
    // ASHA + ROHAN: L0 O1 V0 E0 S1 -> 1 1 0 1 -> 2 1 1 -> 3 2
    const r = letterGame("Asha", "Rohan", "LOVES");
    expect(r.rows).toEqual([[0, 1, 0, 0, 1], [1, 1, 0, 1], [2, 1, 1], [3, 2]]); expect(r.score).toBe(32);
    expect(letterGame("Rohan", "ASHA", "LOVES").score).toBe(32); expect(letterGame("", "Rohan", "LOVES")).toBeNull(); expect(letterGame("आशा", "Rohan", "LOVES")).toBeNull();
    const long = letterGame("s".repeat(50), "loves".repeat(10), "FRIENDS"); expect(long.score).toBeGreaterThanOrEqual(0); expect(long.score).toBeLessThan(100);
  });
  it("plays FLAMES the way it is played on paper", () => {
    // ASHA / ROHAN share one A and the H, so S A and R O N are left: five letters.
    const r = flames("Asha", "Rohan"); expect(r.count).toBe(5); expect(r.order).toHaveLength(5);
    const ring = [..."FLAMES"]; let at = 0; const out = []; while (ring.length > 1) { for (let i = 1; i < 5; i++) at = (at + 1) % ring.length; out.push(ring.splice(at, 1)[0]); at %= ring.length; }
    expect(r.order).toEqual(out); expect(r.win[0]).toBe(ring[0]);
    expect(flames("Rohan", "asha").win).toEqual(r.win); expect(flames("Asha", "ASHA").win).toBeNull(); expect(flames("123", "Asha")).toBeNull();
  });
  it("matches names the same both ways", () => { expect(nameMatch("Asha", "Rohan").score).toBe(nameMatch("Rohan", "Asha").score); expect(nameMatch("Asha", "Asha").score).toBe(85); expect(nameMatch("Brd", "Asha").parts.map((p) => p.label)).toEqual(["Expression", "Personality"]); expect(nameMatch("", "Asha")).toBeNull(); });
});

describe("ages and birthdays", () => {
  it("counts whole years, months and days", () => {
    expect(between(D(1990, 3, 14), D(2026, 12, 27))).toMatchObject({ years: 36, months: 9, days: 13 });
    expect(between(D(2000, 2, 29), D(2001, 2, 28))).toMatchObject({ years: 1, months: 0, days: 0, total: 365 });
    expect(between(D(2025, 1, 31), D(2025, 3, 1))).toMatchObject({ years: 0, months: 1, days: 1 });
    expect(between(D(2025, 5, 5), D(2025, 5, 5))).toMatchObject({ years: 0, months: 0, days: 0, total: 0 });
    for (let i = 0; i < 800; i++) { const t = new Date(Date.UTC(2023, 0, 1 + i)), x = between(D(1999, 12, 31), D(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate())); expect(x.days).toBeGreaterThanOrEqual(0); expect(x.days).toBeLessThan(31); expect(x.months).toBeLessThan(12); }
  });
  it("finds the next birthday, leap days included", () => { expect(nextBirthday(D(1990, 3, 14), D(2026, 3, 14))).toEqual(D(2026, 3, 14)); expect(nextBirthday(D(1990, 3, 14), D(2026, 3, 15))).toEqual(D(2027, 3, 14)); expect(birthdayIn(D(2000, 2, 29), 2027)).toEqual(D(2027, 2, 28)); expect(birthdayIn(D(2000, 2, 29), 2028)).toEqual(D(2028, 2, 29)); });
  it("knows the weekday of well-known days", () => { const day = (d) => BIRTHDAYS["what-day-was-i-born"].run({ f: { dob: d } }).headline.value; expect(day(D(1947, 8, 15))).toBe("Friday"); expect(day(D(1969, 7, 20))).toBe("Sunday"); expect(day(D(1800, 1, 1))).toBe("Wednesday"); });
  it("answers sensibly at the edges", () => {
    const run = (id, f, today = D(2026, 12, 27)) => BIRTHDAYS[id].run({ f, today });
    expect(run("birthday-countdown", { dob: D(1990, 12, 27) }).headline.value).toBe("It is today!"); expect(run("birthday-countdown", { dob: D(1990, 12, 28) }).headline.value).toBe("1 day");
    expect(() => run("age-calculator", { dob: D(2027, 1, 1), on: D(2026, 1, 1) })).toThrow(/before/); expect(run("age-difference-calculator", { a: D(1992, 7, 28), b: D(1990, 3, 14) }).headline.note).toBe("The second person is older"); expect(run("age-difference-calculator", { a: D(1992, 7, 28), b: D(1992, 7, 28) }).headline.value).toBe("The same day");
    const p = run("planet-age-calculator", { dob: D(1990, 3, 14) }).tables[0].rows; expect(p).toHaveLength(8); expect(Number(p.find((r) => r[0] === "Mars")[2])).toBeCloseTo(13437 / 686.98, 1);
  });
});

describe("the parts of a day", () => {
  it("cuts thirty muhurtas without gaps, with Abhijit and Brahma where the panchang has them", () => {
    for (let d = 1; d < 9; d++) { const t = dayTimes(D(2026, 12, d), DELHI), l = muhurtas(t); expect(l).toHaveLength(30); expect(+l[0].from).toBe(+t.rise); expect(+l[29].to).toBe(+t.next); for (let i = 1; i < 30; i++) expect(Math.abs(l[i].from - l[i - 1].to)).toBeLessThan(2); expect(Math.abs(l[7].from - t.abhijit.from)).toBeLessThan(2); expect(l[7].good).toBe(t.wd !== 3); expect(l[28].name).toBe("Brahma"); }
  });
  it("counts ghati, pal and vipal", () => { const r = new Date(0); expect(ghatiAt(new Date(24 * 60000 + 24000 + 400), r)).toEqual({ ghati: 1, pal: 1, vipal: 1 }); expect(ghatiAt(new Date(-5), r)).toEqual({ ghati: 0, pal: 0, vipal: 0 }); const t = { rise: new Date(0), set: new Date(4000), next: new Date(8000) }; expect([0, 1000, 3999, 4000, 7999].map((x) => praharAt(new Date(x), t).n)).toEqual([1, 2, 4, 5, 8]); });
  it("names one direction to avoid for each weekday", () => { expect([0, 1, 2, 3, 4, 5, 6].map((w) => shoolOf(w).avoid)).toEqual(["West", "East", "North", "North", "South", "West", "East"]); const run = (to) => DAY_PARTS["disha-shool-finder"].run({ f: { on: D(2026, 12, 28), to } }).headline.value; expect(run("East")).toContain("Disha shool"); expect(run("North")).toBe("North is clear"); });
});

describe("saved birth details", () => {
  const v = { date: "1990-03-14", time: "06:30", unknown: false, at: { ...DELHI } };
  it("keeps, replaces, removes and gives back a person", () => {
    let l = savePerson([], "  Asha   Rao ", v); expect(l[0].name).toBe("Asha Rao"); expect(birthOf(l[0])).toMatchObject({ date: v.date, time: v.time, unknown: false });
    l = savePerson(savePerson(l, "Rohan", v), "asha rao", { ...v, unknown: true }); expect(l.map((p) => p.name)).toEqual(["asha rao", "Rohan"]); expect(birthOf(l[0])).toMatchObject({ time: "12:00", unknown: true });
    expect(removePerson(l, "rohan")).toHaveLength(1); expect(savePerson(l, " ", v)).toBe(l); expect(savePerson(l, "X", { ...v, date: "" })).toBe(l);
    for (let i = 0; i < 60; i++) l = savePerson(l, `P${i}`, v); expect(l).toHaveLength(MAX_PEOPLE);
    expect(readPeople(JSON.stringify(l))).toEqual(l);
  });
  it("is not upset by a broken list", () => { for (const bad of [null, "", "{", "{}", '[null,{"name":"x"},3]']) expect(readPeople(bad)).toEqual([]); });
});

describe("the lists and screens", () => {
  it("have places on the drawing and a kind for every yoga", () => {
    expect(new Set(MOLES.map((m) => m.id)).size).toBe(MOLES.length); for (const m of MOLES) { expect(m.x > 0 && m.x < 200 && m.y > 10 && m.y < 370, m.id).toBe(true); expect(m.text.length).toBeGreaterThan(10); expect(m.text).not.toMatch(/\b(die|death|illness|divorce)\b/i); }
    expect(YOGA_LIST).toHaveLength(31); for (const y of YOGA_LIST) { expect(YOGA_KINDS[y.kind], y.name).toBeTruthy(); expect(y.gives, y.name).toBeTruthy(); }
  });
  it("all draw", () => {
    const list = [[N.NamePercent, { id: "love-calculator" }], [N.NamePercent, { id: "friendship-calculator" }], [N.Flames], [N.NameMatch], [MoleMap], [YogaList], [VedicClock], [PanchangCity, { p: { place: "mumbai" } }]];
    for (const [C, p] of list) { const h = html(C, p); expect(h.length).toBeGreaterThan(400); expect(h).not.toMatch(BAD); }
    expect(html(PanchangCity, { p: { place: "mumbai" } })).toContain("Mumbai");
  });
  it("have their own words for search, and real cities", () => { for (const t of MORE_TOOLS) { const s = MORE_SEO[t.id]; expect(s.steps, t.id).toHaveLength(3); expect(s.faq.flat().every(Boolean), t.id).toBe(true); } const c = kitTools().filter((t) => t.kit === "panchangCity"); expect(c).toHaveLength(23); for (const t of c) expect(PLACES.some((p) => p.id === t.p.place)).toBe(true); });
});

describe("the Load example button", () => {
  it("has code that loads", async () => { expect(typeof (await import("../src/components/site/example-fill.js")).fillExample).toBe("function"); });
});
