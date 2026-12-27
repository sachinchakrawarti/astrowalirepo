// Older ways of cutting up a day: the thirty muhurtas, ghati and pal counted from sunrise, and the direction to avoid.
import { clock, dayText } from "./ephem.js";
import { VAAR, WEEKDAY, dayTimes } from "./panchang-day.js";

// name | 1 good, 0 to avoid. The names differ a little from one text to the next.
const LIST = (s) => s.split(", ").map((x) => ({ name: x.slice(2), good: x[0] === "1" }));
const DAY_MU = LIST("0 Rudra, 0 Ahi, 1 Mitra, 0 Pitri, 1 Vasu, 1 Vara, 1 Vishvedeva, 1 Abhijit (Vidhi), 1 Satamukhi, 0 Puruhuta, 0 Vahini, 0 Naktanchara, 1 Varuna, 1 Aryaman, 0 Bhaga");
const NIGHT_MU = LIST("0 Girisha, 0 Ajapada, 1 Ahirbudhnya, 1 Pushan, 1 Ashvini, 0 Yama, 0 Agni, 1 Vidhatri, 1 Kanda, 1 Aditi, 1 Jiva (Amrita), 1 Vishnu, 1 Dyumadgadyuti, 1 Brahma, 1 Samudra");
/** The thirty muhurtas from one sunrise to the next: fifteen of the day and fifteen of the night. `t` comes from dayTimes. */
export function muhurtas(t) {
  const cut = (list, a, b, day) => list.map((m, i) => ({ ...m, day, good: m.good && !(day && ((i === 7 && t.wd === 3) || (i === 13 && t.wd === 0))), from: new Date(+a + ((b - a) * i) / 15), to: new Date(+a + ((b - a) * (i + 1)) / 15) }));
  return [...cut(DAY_MU, t.rise, t.set, true), ...cut(NIGHT_MU, t.set, t.next, false)];
}

export const GHATI = 24 * 60000; // sixty ghati in a day, sixty pal in a ghati, sixty vipal in a pal
/** The time since sunrise in ghati, pal and vipal. */
export function ghatiAt(now, rise) { const n = Math.max(0, now - rise), g = Math.floor(n / GHATI), p = Math.floor((n % GHATI) / 24000), v = Math.floor((n % 24000) / 400); return { ghati: g, pal: p, vipal: v }; }
const PRAHAR = ["Purvahna, the first part of the day", "Madhyahna, towards noon", "Aparahna, the afternoon", "Sayankala, towards sunset", "Pradosha, the evening", "Nishitha, towards midnight", "Triyama, the deep night", "Usha, before dawn"];
/** Which of the eight prahars a moment falls in: four of the day and four of the night. */
export function praharAt(now, t) { const day = now < t.set, k = day ? (now - t.rise) / (t.set - t.rise) : (now - t.set) / (t.next - t.set), i = Math.min(3, Math.max(0, Math.floor(k * 4))) + (day ? 0 : 4); return { n: i + 1, name: PRAHAR[i] }; }

// By weekday, from Sunday: the direction not to set out in, and what is eaten first when the journey cannot wait.
const SHOOL = [["West", "ghee or a betel leaf"], ["East", "milk"], ["North", "jaggery"], ["North", "sesame or coriander seeds"], ["South", "curd"], ["West", "barley"], ["East", "black gram or ginger"]];
export const shoolOf = (wd) => ({ avoid: SHOOL[wd][0], food: SHOOL[wd][1] });
const WAYS = ["North", "East", "South", "West"], next = (d, n) => { const t = new Date(Date.UTC(d.y, d.m - 1, d.d + n)); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), wd: t.getUTCDay() }; }, say = (d) => dayText(new Date(Date.UTC(d.y, d.m - 1, d.d, 12)), "UTC");

export const DAY_PARTS = {
  "do-ghati-muhurat": { people: [], fields: [{ key: "on", label: "Date", type: "date", def: "today" }, { key: "at", label: "Place", type: "place" }], run: ({ f: { on, at }, now }) => {
    const t = dayTimes(on, at), l = muhurtas(t), tz = at.tz, cur = l.find((m) => now >= m.from && now < m.to), R = (m) => `${clock(m.from, tz)} to ${clock(m.to, tz)}`, good = l.filter((m) => m.good && m.day), first = cur || good[0];
    const table = (title, day) => ({ title, head: ["No.", "Muhurat", "From", "To", "Tradition"], rows: l.filter((m) => m.day === day).map((m, i) => [String(i + 1), m.name, clock(m.from, tz), clock(m.to, tz), m.good ? "Good" : "Avoid"]) });
    return { headline: { label: cur ? "Muhurat right now" : `First good muhurat on ${say(on)}`, value: first.name, note: `${R(first)}, ${first.good ? "good for new work" : "usually avoided for new work"}` },
      rows: [["Sunrise", clock(t.rise, tz)], ["Sunset", clock(t.set, tz)], ["Good muhurats by day", String(good.length)]], tables: [table("Day: sunrise to sunset", true), table("Night: sunset to sunrise", false)],
      notes: ["Do ghati means two ghati, about 48 minutes. The day and the night are each cut into fifteen equal parts, so their length changes with the season.", `Abhijit is left out on Wednesdays and Aryaman on Sundays. Names and order differ a little between texts. Times are in ${tz}. This is a tradition, so use it as a guide and not as a rule.`] };
  } },
  "disha-shool-finder": { people: [], fields: [{ key: "on", label: "Day of travel", type: "date", def: "today" }, { key: "to", label: "Direction of travel", type: "select", def: "North", options: WAYS.map((w) => [w, w]) }], run: ({ f: { on, to } }) => {
    const d = next(on, 0), x = shoolOf(d.wd), hit = x.avoid === to, week = Array.from({ length: 7 }, (_, i) => next(on, i));
    return { headline: { label: `${WEEKDAY[d.wd]}, ${say(d)}`, value: hit ? `Disha shool is in the ${to}` : `${to} is clear`, note: hit ? "Tradition says to pick another day or eat something first" : `The direction to avoid that day is ${x.avoid}` },
      rows: [["Direction to avoid", x.avoid], ["If you have to go", `Eat a little ${x.food} before you leave`], [`Clear days for ${to} this week`, week.filter((w) => shoolOf(w.wd).avoid !== to).map((w) => WEEKDAY[w.wd].slice(0, 3)).join(", ")]],
      tables: [{ title: "The next seven days", head: ["Date", "Day", "Avoid", "Eat first"], rows: week.map((w) => [say(w), `${WEEKDAY[w.wd]} (${VAAR[w.wd]})`, shoolOf(w.wd).avoid, shoolOf(w.wd).food]) }],
      notes: ["Disha shool is an old travel custom. The foods differ from region to region. It says nothing about road safety, so check the weather, the traffic and your tickets as well."] };
  } },
};
