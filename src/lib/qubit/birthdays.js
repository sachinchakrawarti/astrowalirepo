// Ages and birthdays. Each entry says what it asks for and works out the answer; tools/astrology/chart-tools.jsx draws it.
import { daysInMonth } from "./calendars.js";
import { dayText, elong, lon, signOf, utc, DAY, SIGN_NAMES } from "./ephem.js";
import { VAAR, WEEKDAY } from "./panchang-day.js";
import { VARA } from "./astro-text.js";

const num = (n) => n.toLocaleString("en-US"), at = (d) => utc(d.y, d.m, d.d), wd = (d) => at(d).getUTCDay(), text = (d) => dayText(at(d), "UTC"), s = (n, w) => `${num(n)} ${w}${n === 1 ? "" : "s"}`;
const days = (a, b) => Math.round((at(b) - at(a)) / DAY);
/** The same day `n` months on. A day that month does not have becomes its last day. */
const months = (d, n) => { const t = d.y * 12 + d.m - 1 + n, y = Math.floor(t / 12), m = (t % 12) + 1; return { y, m, d: Math.min(d.d, daysInMonth(y, m)) }; };
/** The time from one date to a later one, in whole years, months and days. */
export function between(a, b) {
  let n = (b.y - a.y) * 12 + b.m - a.m;
  if (days(months(a, n), b) < 0) n -= 1;
  return { years: Math.floor(n / 12), months: n % 12, days: days(months(a, n), b), total: days(a, b) };
}
/** The birthday in a year. Someone born on 29 February has it on the 28th in a common year. */
export const birthdayIn = (dob, y) => ({ y, m: dob.m, d: Math.min(dob.d, daysInMonth(y, dob.m)) });
export function nextBirthday(dob, on) { const d = birthdayIn(dob, on.y); return days(on, d) >= 0 ? d : birthdayIn(dob, on.y + 1); }
const say = (x) => [x.years && s(x.years, "year"), x.months && s(x.months, "month"), x.days && s(x.days, "day")].filter(Boolean).join(", ") || "0 days";
const order = (a, b) => { if (days(a, b) < 0) throw new Error("The date of birth must come before the other date."); };
const LEAP = "Born on 29 February? In a year without one, the birthday is counted on 28 February here. Some people keep it on 1 March.";

// Days for one trip round the Sun (NASA planetary fact sheets).
export const ORBIT = [["Mercury", 87.969], ["Venus", 224.701], ["Mars", 686.98], ["Jupiter", 4332.589], ["Saturn", 10759.22], ["Uranus", 30685.4], ["Neptune", 60189]];
const PHASE = ["New Moon", "Waxing crescent", "First quarter", "Waxing gibbous", "Full Moon", "Waning gibbous", "Last quarter", "Waning crescent"];

const DOB = { key: "dob", label: "Date of birth", type: "date", def: "1990-03-14" };
export const BIRTHDAYS = {
  "age-calculator": { people: [], fields: [DOB, { key: "on", label: "Age on", type: "date", def: "today" }], run: ({ f: { dob, on } }) => {
    order(dob, on); const x = between(dob, on), n = nextBirthday(dob, on), left = days(on, n);
    return { headline: { label: `Age on ${text(on)}`, value: say(x), note: left ? `Next birthday in ${s(left, "day")}, on a ${WEEKDAY[wd(n)]}` : "Happy birthday!" },
      rows: [["In months", num(x.years * 12 + x.months)], ["In weeks", `${num(Math.floor(x.total / 7))} and ${s(x.total % 7, "day")}`], ["In days", num(x.total)], ["In hours, about", num(x.total * 24)], ["Day of birth", WEEKDAY[wd(dob)]], ["Next birthday", `${text(n)}, turning ${n.y - dob.y}`]], notes: [LEAP] };
  } },
  "age-difference-calculator": { people: [], fields: [{ ...DOB, key: "a", label: "First date of birth" }, { ...DOB, key: "b", label: "Second date of birth", def: "1992-07-28" }], run: ({ f }) => {
    const first = days(f.a, f.b) >= 0, [a, b] = first ? [f.a, f.b] : [f.b, f.a], x = between(a, b), same = x.total === 0;
    return { headline: { label: "Age difference", value: same ? "The same day" : say(x), note: same ? "Both were born on the same date" : `The ${first ? "first" : "second"} person is older` },
      rows: [["In days", num(x.total)], ["In weeks", `${num(Math.floor(x.total / 7))} and ${s(x.total % 7, "day")}`], ["Older one born on a", WEEKDAY[wd(a)]], ["Younger one born on a", WEEKDAY[wd(b)]], ...(same ? [] : [["Twice as old on", text(later(b, x.total))]])],
      notes: same ? [] : ["On the \"twice as old\" date the older person has lived exactly twice as many days as the younger one."] };
  } },
  "birthday-countdown": { people: [], fields: [DOB], run: ({ f: { dob }, today }) => {
    order(dob, today); const n = nextBirthday(dob, today), left = days(today, n);
    return { headline: { label: "Until your next birthday", value: left ? s(left, "day") : "It is today!", note: `${WEEKDAY[wd(n)]}, ${text(n)}, turning ${n.y - dob.y}` },
      tables: [{ title: "Your next ten birthdays", head: ["Date", "Day", "Turning"], rows: Array.from({ length: 10 }, (_, i) => { const d = birthdayIn(dob, n.y + i); return [text(d), WEEKDAY[wd(d)], String(d.y - dob.y)]; }) }], notes: [LEAP] };
  } },
  "what-day-was-i-born": { people: [], fields: [DOB], run: ({ f: { dob } }) => {
    const w = wd(dob), noon = utc(dob.y, dob.m, dob.d, 12), again = Array.from({ length: 100 }, (_, i) => birthdayIn(dob, dob.y + i + 1)).filter((d) => d.y < 2200 && d.d === dob.d && wd(d) === w).slice(0, 12);
    return { headline: { label: `${text(dob)} was a`, value: WEEKDAY[w], note: `${VAAR[w]} in the Hindu week, the day of ${VARA[w][1]}` },
      rows: [["Day of the year", String(days({ y: dob.y, m: 1, d: 1 }, dob) + 1)], ["Moon that day", PHASE[Math.round(elong(noon) / 45) % 8]], ["Sun sign at noon", SIGN_NAMES[signOf(lon("Sun", noon))]], ["Tradition says", `Good for ${VARA[w][3]}`]],
      tables: [{ title: `Birthdays that fall on a ${WEEKDAY[w]} again`, head: ["Date", "Turning"], rows: again.map((d) => [text(d), String(d.y - dob.y)]) }],
      notes: ["The Hindu day starts at sunrise, so someone born before sunrise belongs to the day before. The Moon and the Sun sign are for noon in Greenwich."] };
  } },
  "planet-age-calculator": { people: [], fields: [DOB], run: ({ f: { dob }, today }) => {
    order(dob, today); const n = days(dob, today);
    return { headline: { label: "Your age on Mars", value: `${(n / 686.98).toFixed(1)} years`, note: `and ${(n / 87.969).toFixed(1)} on Mercury, where a year is only 88 days` },
      tables: [{ title: "Your age on every planet", head: ["Planet", "One year there", "Your age", "Next birthday there"], rows: [["Earth", "365.26 days", (n / 365.256).toFixed(2), text(nextBirthday(dob, today))], ...ORBIT.map(([name, o]) => [name, o < 1000 ? `${Math.round(o)} days` : `${(o / 365.256).toFixed(1)} Earth years`, (n / o).toFixed(2), dayText(new Date(+at(dob) + Math.ceil((n + 0.001) / o) * o * DAY), "UTC")])] }],
      notes: ["A year is one trip round the Sun, so the further out a planet is, the younger you are on it."] };
  } },
};
function later(d, n) { const t = new Date(+at(d) + n * DAY); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }; }
