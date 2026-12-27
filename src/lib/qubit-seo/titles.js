// What people see in a search result: a title and a line of text for every page, each with the word "free" in it.
// The home page and the kinds of tools have their own words. Every tool gets a line that fits its subject.
// The headings and text on the pages themselves come from index.js and the tool lists.
import { KIT_CAT_META } from "./kits.js";

export const homeMeta = (count) => ({
  title: "AstroQubit: free kundli, panchang, horoscopes and tarot",
  description: `Today's panchang for your city, a full birth chart, daily horoscopes, tarot and numerology. ${count.toLocaleString("en-US")} free tools worked out from the real sky. No sign-up.`,
});
export const ABOUT_META = { title: "About AstroQubit: how the charts and dates are worked out", description: "Where AstroQubit's planet positions, panchang times and festival dates come from, every kind of tool on the site, and what happens to your birth details." };

// Category: title | description
const CATS = `
numerology | Free numerology: life path, lucky and mobile numbers | What do your name, birthday and phone add up to? Free life path, Lo Shu grid, lucky number and Mulank calculators.
panchang | Free panchang today: tithi, Rahu Kaal and choghadiya | Which tithi is it, and when is Rahu Kaal? Free panchang for your own city, today, tomorrow or all month, with every Ekadashi.
horoscopes | Free horoscopes: daily, weekly, monthly and yearly | What is the sky up to for your sign? Free daily, weekly, monthly, love and money horoscopes from the real positions of the planets.
astrology | Free birth chart and astrology tools: transits and signs | Free birth chart, synastry, transits, retrogrades and Moon phases, worked out from the real sky, plus every pair of sun signs.
vedic-astrology | Free kundli and Vedic astrology: matching, dasha, nakshatra | Free janam kundli, guna milan, dashas, Sade Sati and Manglik check, plus a page for every rashi and nakshatra.
chinese-astrology | Free Chinese astrology: BaZi, zodiac animals, lucky days | Which animal and element are you? Free BaZi chart, compatibility, almanac and a page for all 60 years.
mayan-astrology | Free Mayan astrology: day sign, tone and Long Count | What is your Mayan day sign? Free Tzolkin, Haab' and Long Count calculators, with a page for every sign and tone.
vastu | Free vastu and feng shui tools: rooms, bed and bagua | Is the kitchen in the right corner? Free vastu room checker, home score, sleeping direction and bagua map.
tarot | Free tarot readings: draw your cards and see what they say | Ask a question, shuffle and turn your cards. Free love, career and yes or no tarot, all 78 card meanings, a quiz and a memory game.
palmistry | Free palm reading: what do the lines on your hand say? | Heart, head, life, fate and marriage lines. Free palm reading with a hand that follows your answers, a photo tracer and a quiz.
love-and-birthdays | Free love calculator, FLAMES and age calculator | What do your two names say? Free love and friendship percentages, FLAMES and name match, plus your exact age and a birthday countdown.
calendars | Free calendars: Hijri, Hindu and date converters | What is today in another calendar? Free Hijri dates, Hindu festivals and date converters.
islamic | Free Islamic tools: prayer times, Qibla, Ramadan and zakat | Prayer times for any place, the Qibla direction, a Ramadan timetable, a zakat calculator and a tasbih counter, all free.
hindu | Free Hindu tools: Hanuman Chalisa, mantras, Gita, japa | Chalisa with meaning, a japa mala of 108, a Gita verse each day, puja lists and tithi birthdays. Free, and made with care.
religions | Free religion tools: Christian, Sikh, Jain, Buddhist, Jewish | Nine faiths, one calendar. Free holy days, prayer beads, reading plans, Hebrew dates and a guide to visiting any place of worship.`;
export const CAT_META = Object.fromEntries(`${CATS.trim()}\n${KIT_CAT_META.trim()}`.split("\n").map((l) => { const [id, title, description] = l.split(" | "); return [id, { title, description }]; }));

// Subjects where a joke would be out of place.
const CALM = /pregnan|miscarr|due date|ovulat|fertil|ivf|birth|bab(y|ies)|child|infant|preterm|cancer|tumou?r|death|dying|mortal|surviv|funeral|suicid|depress|anxiety|alcohol|drink|bac\b|drug|dose|dosage|medic|stroke|cardiac|heart|kidney|renal|liver|blood|sepsis|diabet|insulin|hiv|covid|disease|risk|score|scale|index|alimony|divorce|bankrupt|debt|foreclos|payday|disab|benefit|prayer|zakat|qibla|ramadan|islam|hijri|tasbih|quran|inherit|weapon|rifle|bullet|recoil|smok|weight|bmi|fat\b/i;
const CALM_LINES = ["free, clear and quick", "a free and clear answer", "free, with plain answers", "free and simple to use", "free answer in seconds", "free and easy to read"];
const LINES = {
  tarot: ["free, what will you draw?"], astrology: ["free, written in the stars"], horoscopes: ["free, for your sign"], "vedic-astrology": ["free, the Jyotish way"], "chinese-astrology": ["free, year by year"], "mayan-astrology": ["free, day by day"], panchang: ["free, for your city"], vastu: ["free, room by room"], numerology: ["free, what's your number?"], palmistry: ["free, take a closer look"], calendars: ["free, for any date"],
  "": ["free and easy to use", "free, quick and clear", "free and fuss-free"],
};
const SHORT = ["free and quick", "free and easy", "free, in a tap"];

const hash = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const turn = (list, n) => list.map((_, i) => list[(i + n) % list.length]);
const calm = (t) => CALM.test(`${t.id} ${t.name} ${t.about}`) || t.cat === "islamic";
const FITS = 60;

export function toolTitle(t) {
  const n = hash(t.id), lines = [...turn(calm(t) ? CALM_LINES : LINES[t.cat] || LINES[""], n), ...turn(SHORT, n)];
  const line = lines.find((x) => t.name.length + 2 + x.length <= FITS);
  return line ? `${t.name}: ${line}` : `${t.name}, free`;
}

const NOUN = /\b(calculator|converter|generator|checker|finder|counter|maker|planner|roller|extractor|formatter|editor|viewer|solver|timer|tracker|analyzer|translator|picker|builder|cleaner|tester)\b(?!')/gi;
const CLOSE = [
  (x) => `Free ${x}, no sign-up, no fuss.`,
  (x) => `Give this free ${x} a go, it does the hard part.`,
  (x) => `A free ${x} that gets straight to the point.`,
  (x) => `Free ${x}, ready when you are. Your brain can take five.`,
  (x) => `Try the free ${x} now and get on with your day.`,
  (x) => `One free ${x}, zero sign-ups, one less thing to do.`,
];
const CALM_CLOSE = [(x) => `Free ${x} with clear steps. No sign-up.`, (x) => `A free ${x} that is simple to use. No sign-up.`, (x) => `Use this free ${x} and get a clear answer. No sign-up.`];
const upTo = 160;

export function toolDescription(t, steps = []) {
  const n = hash(`${t.id}.`), noun = ([...t.name.matchAll(NOUN)].at(-1)?.[1] || "tool").toLowerCase(), close = calm(t) ? CALM_CLOSE : CLOSE, end = close[n % close.length](noun);
  const about = /[.!?]$/.test(t.about) ? t.about : `${t.about}.`, step = steps[0] && `${about} ${steps[0]} ${end}`;
  if (step && step.length <= upTo) return step;
  return about.length + 1 + end.length <= upTo + 5 ? `${about} ${end}` : `${about} Free to use.`;
}
