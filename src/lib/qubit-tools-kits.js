// Tools made from lists: gemstone weights, festival dates, festival calendars, rudraksha and prayer times by city.
// The dates are worked out in the visitor's browser by lib/qubit/faith-dates.js. After changing a list, put the new
// totals in qubit-tools-count.js (tests/registry.test.js says what they should be).
import { rows, slug } from "./qubit-kits/make.js";
import { NAVRATNA } from "./qubit-kits/gems.js";
import { FAITHS, FAITH_YEARS, FESTIVAL_LIST, RUDRAKSHA } from "./qubit-kits/faith.js";
import { PLACES } from "./qubit/calendars.js";
import { KIT_CATEGORIES } from "./qubit-tools-kit-cats.js";

const FESTIVAL_PAGES = 812;
// The cities with a panchang page of their own.
const PANCHANG_CITIES = new Set("delhi mumbai kolkata chennai bengaluru hyderabad ahmedabad pune jaipur lucknow bhopal jabalpur varanasi patna kathmandu dhaka dubai singapore london newyork toronto sydney kualalumpur".split(" "));

// Nothing is built when this file is imported; see qubit-tools-all.js.
let made = null;
function build() {
  const tools = [], subs = new Map(), LOOK = Object.fromEntries(KIT_CATEGORIES.map((c) => [c.id, c]));
  function add(cat, sub, subLabel, kit, name, about, p, keywords = "", id = slug(name)) {
    const key = `${cat}-${sub}`, c = LOOK[cat];
    if (sub && !subs.has(key)) subs.set(key, { id: key, cat, label: subLabel, about: c.about, icon: c.icon });
    tools.push({ id, cat, ...(sub ? { sub: key } : {}), name, about, icon: c.icon, tone: c.tone, keywords, kit, p });
  }

  // What to work out about a stone: the weight to wear, the price, and the metal for the ring. Which stone to wear is a
  // tool of its own (gemstone-finder).
  for (const n of NAVRATNA) add("gem-astrology", "weight", "How heavy a stone to wear", "gemRatti", `${n.stone} weight in ratti for your body weight`, `How many ratti of ${n.stone.toLowerCase()} are usually advised for your body weight, and the same in carats and grams.`, { stone: n.stone }, "ratti weight body weight carat gemstone");
  for (const [id, name, about] of rows(`
    gem-price|Gemstone price calculator|Price a stone by carat, quality and the rate you were quoted.
    gem-ring-size|Gemstone ring metal weight|Metal and seat size for mounting your stone in a ring.
  `)) add("gem-astrology", "guides", "Working a stone out", "gemGuide", name, about, { tool: id }, "gemstone astrology calculator", id);

  // Every festival of one faith in one year, in the order they fall.
  for (const faith of FAITHS) for (const year of FAITH_YEARS) {
    const label = faith === "Parsi and Baha'i" ? "Parsi and Baha'i" : faith;
    add("faith-calendars", slug(faith), `${label} festivals`, "faithYear", `${label} festivals in ${year}`, `Every ${label} festival in ${year}, in the order they fall, with the date of each and what it marks.`, { faith, year }, `${label.toLowerCase()} festival calendar list dates`, `${slug(label)}-festivals-${year}`);
  }

  // What each rudraksha bead stands for.
  for (const r of RUDRAKSHA) add("rudraksha", "mukhi", "By the number of faces", "rudraksha", `${r.mukhi} mukhi rudraksha`, `What a ${r.mukhi} mukhi rudraksha stands for, the planet it answers to, who wears it and how it is worn.`, { mukhi: r.mukhi }, "rudraksha mukhi benefits wear mantra planet", `${r.mukhi}-mukhi-rudraksha`);

  // Today's panchang, city by city.
  for (const place of PLACES.filter((x) => PANCHANG_CITIES.has(x.id))) { const city = place.name.split(",")[0]; add("panchang-cities", "cities", "Cities", "panchangCity", `Today's panchang in ${city}`, `Tithi, nakshatra, Rahu Kaal, choghadiya, sunrise and sunset in ${place.name}, today or on any day.`, { place: place.id }, "aaj ka panchang city today tithi rahu kaal", `panchang-in-${place.id}`); }

  // Today's prayer times, city by city.
  for (const place of PLACES) add("prayer-times-cities", "cities", "Cities", "prayerCity", `Prayer times in ${place.name.split(",")[0]}`, `Today's five prayer times for ${place.name}, with the calculation method and the school for Asr.`, { place: place.id }, "namaz salah time fajr dhuhr asr maghrib isha today", `prayer-times-in-${place.id}`);

  // When each festival falls in a given year, the nearest years first, up to the number of pages we aim for.
  let festivals = 0;
  fill: for (const year of FAITH_YEARS) for (const f of FESTIVAL_LIST) {
    if (festivals++ >= FESTIVAL_PAGES) break fill;
    const short = f.name.replace(/\s*\(.*?\)\s*/g, " ").replace(/\s+/g, " ").trim();
    const name = `${short} ${year} date`;
    add("festival-dates", slug(f.faith), `${f.faith} festivals`, "festivalDate", name.length > 62 ? `${short.slice(0, 48).trim()} ${year}` : name, `When ${short} falls in ${year}, worked out for your own city, with the days either side and what the festival marks.`, { name: f.name, year }, `${short.toLowerCase()} ${year} date calendar when is`, `${slug(short)}-${year}`);
  }
  return { tools, subs: [...subs.values()] };
}
const once = () => (made ??= build());
export const kitTools = () => once().tools;
export const kitSubs = () => once().subs;
