// The tools on AstroQubit (astroqubit.bookqubit.com). Every tool runs in the visitor's browser.
// `icon` is a name from components/Icon, `tone` the card colour. This file holds the tools with a screen of their own;
// the sets made from lists (sign pages, charts, cards, festival dates) come from the qubit-tools-*.js files beside it.
import { ASTRO_TOOLS, ASTRO_SUBS } from "./qubit-tools-astro.js";
import { CHART_TOOLS, CHART_SUBS } from "./qubit-tools-charts.js";
import { TAROT_TOOLS, TAROT_SUBS } from "./qubit-tools-tarot.js";
import { PALM_TOOLS, PALM_SUBS } from "./qubit-tools-palm.js";
import { HORO_TOOLS, HORO_SUBS, NUM_SUBS } from "./qubit-tools-horoscope.js";
import { FAITH_TOOLS, FAITH_SUBS } from "./qubit-tools-faith.js";
import { WORLD_TOOLS, WORLD_SUBS } from "./qubit-tools-world.js";
import { MORE_TOOLS, MORE_SUBS } from "./qubit-tools-more.js";
import { KIT_CATEGORIES } from "./qubit-tools-kit-cats.js";

export const TOOL_CATEGORIES = [
  { id: "numerology", label: "Numerology", about: "Life path, name, mobile and lucky numbers, the Lo Shu grid and a page for every number" },
  { id: "panchang", label: "Panchang", about: "Today's tithi, nakshatra, Rahu Kaal, hora and choghadiya, with fasts and good days all year", icon: "calendar", tone: "#c2410c" },
  { id: "horoscopes", label: "Horoscopes", about: "Daily, weekly, monthly and yearly readings for every sign, and the year ahead", icon: "star", tone: "#d97706" },
  { id: "astrology", label: "Astrology", about: "Birth charts, transits, Moon calendars, sun signs and every pair of signs", icon: "compass", tone: "#7c3aed" },
  { id: "vedic-astrology", label: "Vedic astrology", about: "Kundli, matching, dashas and doshas, plus every rashi, nakshatra and graha", icon: "grid", tone: "#ea580c" },
  { id: "chinese-astrology", label: "Chinese astrology", about: "BaZi, lucky days and the almanac, plus the 12 animals and all 60 years", icon: "flame", tone: "#dc2626" },
  { id: "mayan-astrology", label: "Mayan astrology", about: "Tzolkin, Haab' and Long Count calculators, day signs, tones and months", icon: "layers", tone: "#0d9488" },
  { id: "vastu", label: "Vastu and feng shui", about: "Room directions, a home score, sleeping direction, the bagua map and your Kua number", icon: "home", tone: "#0f766e" },
  { id: "tarot", label: "Tarot", about: "Tarot readings with cards you turn over, a page for all 78 cards, a quiz and a memory game" },
  { id: "palmistry", label: "Palmistry", about: "Read your palm line by line, with a drawn hand that follows your answers, a photo tracer and a quiz" },
  { id: "love-and-birthdays", label: "Love, names and birthdays", about: "Love and friendship percentages, FLAMES, your exact age and a birthday countdown", icon: "heart", tone: "#e11d48" },
  { id: "calendars", label: "Calendars", about: "Hijri and Hindu calendars, date converters and countdowns" },
  { id: "islamic", label: "Islamic tools", about: "Prayer times, Qibla, zakat, tasbih, the 99 names, duas and holidays" },
  { id: "hindu", label: "Hindu tools", about: "Hanuman Chalisa, mantras, japa mala, the Gita, puja lists and tithi dates", icon: "bell", tone: "#c2410c" },
  { id: "religions", label: "Other religions", about: "Christian, Sikh, Jain, Buddhist and Jewish calendars, prayers and guides", icon: "globe", tone: "#0f766e" },
  ...KIT_CATEGORIES,
];

// A group inside one kind of tool. Its tools carry `sub: "<id>"`, and the kind's page shows each group under its own heading.
export const SUB_CATEGORIES = [...FAITH_SUBS, ...WORLD_SUBS, ...HORO_SUBS, ...CHART_SUBS, ...ASTRO_SUBS, ...NUM_SUBS, ...TAROT_SUBS, ...PALM_SUBS, ...MORE_SUBS];
export const subsIn = (cat) => SUB_CATEGORIES.filter((x) => x.cat === cat);

export const QUBIT_TOOLS = [
  { id: "numerology-calculator", cat: "numerology", sub: "num-tools", name: "Numerology calculator", about: "Life path, expression, soul urge and personal year from your name and birthday.", icon: "hash", tone: "#7c3aed", keywords: "numerology life path destiny number birth date numerologist ank jyotish" },
  { id: "name-number", cat: "numerology", sub: "num-tools", name: "Name number calculator", about: "Find the number of any name, with the Pythagorean or Chaldean chart.", icon: "user", tone: "#c026d3", keywords: "name numerology expression soul urge personality chaldean pythagorean baby name" },
  { id: "mulank-bhagyank", cat: "numerology", sub: "num-tools", name: "Mulank and Bhagyank", about: "Your birth number and destiny number, the Indian way.", icon: "calendar", tone: "#ea580c", keywords: "mulank bhagyank moolank ank jyotish birth number destiny number indian numerology" },
  { id: "zodiac-sign", cat: "astrology", sub: "astro-western", name: "Zodiac sign finder", about: "Your sun sign and Chinese zodiac animal from your birthday.", icon: "star", tone: "#f59e0b", keywords: "zodiac sun sign horoscope aries leo chinese animal year dragon rashi" },
  { id: "moon-sign", cat: "vedic-astrology", sub: "astro-vedic", name: "Moon sign and nakshatra", about: "Find your Vedic moon sign (Rashi) and nakshatra from your birth time.", icon: "moon", tone: "#4f46e5", keywords: "rashi nakshatra vedic moon sign janma rashi lahiri sidereal jyotish kundli moon sign calculator rashi calculator" },
  { id: "moon-phase", cat: "panchang", sub: "pn-today", name: "Moon phase and tithi", about: "The moon phase, tithi and the next new and full moon for any date.", icon: "moon", tone: "#0ea5e9", keywords: "moon phase full moon new moon purnima amavasya tithi paksha lunar calendar" },
  { id: "zodiac-compatibility", cat: "astrology", sub: "astro-western", name: "Zodiac compatibility", about: "How well two sun signs get along, in a light-hearted guide.", icon: "heart", tone: "#e11d48", keywords: "love match compatibility zodiac signs relationship horoscope gun milan" },
  { id: "tarot-reading", cat: "tarot", sub: "tarot-read", name: "Tarot card reading", about: "Draw one, three, five or ten cards for your question and read what each one means.", icon: "layers", tone: "#6d28d9", keywords: "tarot reading cards spread celtic cross three card past present future love relationship free online draw" },
  { id: "daily-tarot", cat: "tarot", sub: "tarot-read", name: "Tarot card of the day", about: "A tarot card for today, the same all day, with the meaning upright or reversed.", icon: "sparkles", tone: "#7c3aed", keywords: "daily tarot card of the day today horoscope free reading one card" },
  { id: "tarot-card-meanings", cat: "tarot", sub: "tarot-learn", name: "Tarot card meanings", about: "All 78 tarot cards with upright and reversed meanings, searchable by name or theme.", icon: "bookOpen", tone: "#4338ca", keywords: "tarot card meanings major arcana minor arcana wands cups swords pentacles upright reversed list guide" },
  { id: "palm-reader", cat: "palmistry", sub: "palm-read", name: "Palm reader", about: "Look at your own palm, answer a few questions and get a palmistry reading.", icon: "eye", tone: "#be185d", keywords: "palm reading palmistry hand reader heart line head line life line fate line hast rekha free" },
  { id: "palmistry-guide", cat: "palmistry", sub: "palm-learn", name: "Palmistry guide", about: "A picture of the main lines and mounts of the palm, and what each one traditionally means.", icon: "feather", tone: "#a21caf", keywords: "palmistry guide palm lines chart mounts jupiter saturn apollo mercury venus moon hand types hast rekha shastra" },
  { id: "hijri-calendar", cat: "calendars", name: "Hijri (Islamic) calendar", about: "Today's Hijri date, a month view, converter and Islamic dates like Ramadan and Eid.", icon: "calendar", tone: "#0d9488", keywords: "hijri islamic calendar ramadan eid muharram umm al-qura date converter urdu arabic" },
  { id: "vedic-panchang", cat: "panchang", sub: "pn-today", name: "Vedic panchang", about: "Tithi, nakshatra, yoga, karana, Rahu Kalam and sunrise for any date and place.", icon: "star", tone: "#ea580c", keywords: "panchang panchangam tithi nakshatra yoga karana rahu kalam muhurat sunrise vedic hindu daily" },
  { id: "hindu-calendar", cat: "calendars", name: "Hindu calendar and festivals", about: "A month calendar with tithi, ekadashi, purnima, amavasya and major Hindu festivals.", icon: "calendar", tone: "#dc2626", keywords: "hindu calendar festivals diwali holi navratri ekadashi purnima amavasya vikram samvat shaka" },
  { id: "calendar-converter", cat: "calendars", name: "Calendar converter", about: "One date in Hijri, Hindu, Persian, Hebrew, Chinese, Japanese, Buddhist and more.", icon: "switch", tone: "#7c3aed", keywords: "calendar converter hijri hindu hebrew persian chinese japanese buddhist coptic ethiopian shaka date" },
  { id: "prayer-times", cat: "islamic", name: "Prayer times", about: "Fajr, Dhuhr, Asr, Maghrib and Isha for any date and place, with your choice of method.", icon: "clock", tone: "#0f766e", keywords: "prayer times namaz salah salat azan adhan fajr dhuhr zuhr asr maghrib isha timetable islamic hanafi shafi" },
  { id: "ramadan-timetable", cat: "islamic", name: "Ramadan timetable", about: "Sehri and Iftar times for every day of Ramadan, ready to print.", icon: "moon", tone: "#7c3aed", keywords: "ramadan timetable calendar sehri suhoor iftar sehr fasting roza timing schedule print" },
  { id: "qibla-direction", cat: "islamic", name: "Qibla direction", about: "The direction and distance to the Kaaba from any place, on a compass dial.", icon: "compass", tone: "#15803d", keywords: "qibla direction finder kaaba makkah mecca compass kiblah namaz bearing" },
  { id: "zakat-calculator", cat: "islamic", name: "Zakat calculator", about: "Work out zakat on cash, gold, silver, investments and business stock against the nisab.", icon: "gift", tone: "#b45309", keywords: "zakat calculator nisab gold silver wealth charity 2.5 percent islamic zakah" },
  { id: "tasbih-counter", cat: "islamic", name: "Tasbih counter", about: "A digital tasbih with 33, 99 and 100 counts, rounds and vibration.", icon: "hash", tone: "#0369a1", keywords: "tasbih counter dhikr zikr tally subhanallah alhamdulillah allahu akbar istighfar digital rosary misbaha" },
  { id: "gemstone-finder", cat: "gem-astrology", name: "Gemstone Finder", about: "Which stone your planet, sign, birth star or month calls for, drawn as a real cut stone.", icon: "sparkles", tone: "#b35a16", keywords: "navratna ratna gemstone astrology birthstone rashi nakshatra planet which stone wear" },
  ...HORO_TOOLS,
  ...FAITH_TOOLS,
  ...WORLD_TOOLS,
  ...CHART_TOOLS,
  ...TAROT_TOOLS,
  ...PALM_TOOLS,
  ...ASTRO_TOOLS,
  ...MORE_TOOLS,
];

const BY_ID = new Map(QUBIT_TOOLS.map((t) => [t.id, t]));
export const toolById = (id) => BY_ID.get(id) || null;
export const toolsIn = (cat) => (cat ? QUBIT_TOOLS.filter((t) => t.cat === cat) : QUBIT_TOOLS);
