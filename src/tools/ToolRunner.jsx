"use client";

import dynamic from "next/dynamic";
import { ToolWait } from "@/components/AstroSkeleton";
import { ASTRO_PAGES } from "@/lib/qubit/astro-index.js";
import { CHART_IDS } from "@/lib/qubit-tools-charts.js";
import { TAROT_READINGS } from "@/lib/qubit-tools-tarot.js";
import { PALM_LINE_IDS } from "@/lib/qubit-tools-palm.js";
import { CHECK_PAGES, HORO_PAGES, YEAR_PAGES } from "@/lib/qubit-tools-horoscope.js";
import { PANCHANG_PAGES } from "@/lib/qubit-tools-faith.js";
import { worldIds } from "@/lib/qubit-tools-world.js";
import { MORE_CHART_IDS } from "@/lib/qubit-tools-more.js";

// Which screen each tool opens. The code of a screen is fetched only when its page is opened.
// ToolWait stands in while a tool's code loads: the rough shape of a tool, with a turning sky.
const pick = (loader, name) =>
  dynamic(() => loader().then((m) => m[name]), {
    ssr: false,
    loading: ToolWait,
  });
const ast = () => import("./astrology/astro-tools.jsx"), pages = () => import("./astrology/astro-pages.jsx"), charts = () => import("./astrology/chart-tools.jsx");
const clt = () => import("./calendar/calendar-tools.jsx"), pan = () => import("./panchang/panchang-tools.jsx"), isl = () => import("./islamic/islamic-tools.jsx"), fth = () => import("./faith/faith-tools.jsx");
const mys = () => import("./mystic/mystic-tools.jsx"), trt = () => import("./tarot/tarot-tools.jsx"), plm = () => import("./palm/palm-tools.jsx"), vas = () => import("./vastu/vastu-tools.jsx");
const hor = () => import("./horoscope/horoscope-tools.jsx"), num = () => import("./numerology/num-tools.jsx"), qzt = () => import("./quiz/quiz-tools.jsx"), nms = () => import("./names/name-tools.jsx");

const same = (ids, Tool) => Object.fromEntries(ids.map((id) => [id, Tool]));
const Astro = pick(pages, "AstroPage"), Card = pick(trt, "TarotPage"), Chart = pick(charts, "ChartScreen");
const Beads = pick(fth, "BeadCounter"), Verse = pick(fth, "VerseOfDay"), Bell = pick(fth, "BellTimer");

// First the screens that many tools share, then the tools with a screen of their own.
const TOOLS = {
  ...Object.fromEntries(ASTRO_PAGES.map((p) => [p.id, p.kind.startsWith("t-") ? Card : Astro])),
  ...same([...CHART_IDS, ...YEAR_PAGES, ...MORE_CHART_IDS], Chart),
  ...same(["love-calculator", "friendship-calculator"], pick(nms, "NamePercent")), "flames-calculator": pick(nms, "Flames"), "name-compatibility-calculator": pick(nms, "NameMatch"),
  "mole-meaning-map": pick(() => import("./names/MoleMap.jsx"), "default"), "kundli-yogas-list": pick(() => import("./names/YogaList.jsx"), "default"), "vedic-clock": pick(() => import("./panchang/VedicClock.jsx"), "default"),
  ...same(TAROT_READINGS, pick(trt, "SubjectReading")),
  ...same(HORO_PAGES, pick(hor, "Horoscope")),
  ...same(CHECK_PAGES, pick(num, "NumberCheck")),
  ...same(PALM_LINE_IDS, pick(plm, "LineReading")),
  ...same(PANCHANG_PAGES, pick(pan, "PanchangToday")),
  ...same([...worldIds("hindu"), ...worldIds("religions"), "islamic-holidays-calendar"], pick(fth, "default")),
  ...same("hindu-mantras-with-meaning hindu-gods-guide bhagavad-gita-chapters-summary solah-sanskar-list hindu-pilgrimage-guide 99-names-of-allah daily-duas salah-rakat-guide sikh-gurus-guide mool-mantar-meaning eightfold-path-guide 24-tirthankaras-list religious-greetings-guide place-of-worship-etiquette".split(" "), pick(fth, "Browse")),
  ...same(["mantra-jaap-counter", "navkar-mantra-counter", "waheguru-simran-counter", "buddhist-mala-counter"], Beads), "bhagavad-gita-verse-of-the-day": Verse, "bible-verse-of-the-day": Verse, "om-chanting-timer": Bell, "meditation-bell-timer": Bell,
  "hanuman-chalisa": pick(fth, "ChalisaReader"), "rosary-guide": pick(fth, "RosaryGuide"), "puja-samagri-list": pick(fth, "PujaList"), "prayer-journal": pick(fth, "PrayerJournal"),
  ...same(["ramayana-quiz", "mahabharata-quiz", "bible-quiz", "world-religions-quiz"], pick(qzt, "KnowledgeQuiz")),
  "vastu-room-direction-checker": pick(vas, "RoomChecker"),
  "vastu-score-calculator": pick(vas, "HomeScore"),
  "vastu-sleeping-direction": pick(vas, "SleepDirection"),
  "feng-shui-bagua-map": pick(vas, "BaguaMap"),
  "lucky-name-numerology-calculator": pick(num, "LuckyName"),
  "prayer-times": pick(isl, "PrayerTimes"),
  "ramadan-timetable": pick(isl, "RamadanTimetable"),
  "qibla-direction": pick(isl, "QiblaDirection"),
  "zakat-calculator": pick(isl, "ZakatCalculator"),
  "tasbih-counter": pick(isl, "TasbihCounter"),
  "tarot-reading": pick(mys, "TarotReading"),
  "daily-tarot": pick(mys, "DailyTarot"),
  "tarot-card-meanings": pick(mys, "TarotMeanings"),
  "palm-reader": pick(plm, "PalmReader"),
  "palmistry-guide": pick(plm, "PalmistryGuide"),
  "hijri-calendar": pick(clt, "HijriCalendar"),
  "vedic-panchang": pick(clt, "VedicPanchang"),
  "hindu-calendar": pick(clt, "HinduCalendar"),
  "calendar-converter": pick(clt, "CalendarConverter"),
  "pick-a-card-tarot": pick(trt, "PickACard"),
  "tarot-card-combinations": pick(trt, "Combinations"),
  "zodiac-tarot-cards": pick(trt, "ZodiacCards"),
  "tarot-quiz": pick(trt, "TarotQuiz"),
  "tarot-memory-game": pick(trt, "MemoryGame"),
  "sun-sign-calculator": pick(hor, "SunSign"),
  "lo-shu-grid-calculator": pick(num, "LoShuGrid"),
  "lucky-numbers-by-date-of-birth": pick(num, "LuckyNumbers"),
  "personal-day-calculator": pick(num, "PersonalDay"),
  "numerology-compatibility-calculator": pick(num, "NumberMatch"),
  "left-and-right-hand-reading": pick(plm, "TwoHands"),
  "palmistry-compatibility": pick(plm, "HandMatch"),
  "palm-line-tracer": pick(plm, "PalmTracer"),
  "rare-palm-lines": pick(plm, "RareLines"),
  "hand-shape-calculator": pick(plm, "HandShape"),
  "finger-length-palmistry": pick(plm, "FingerReading"),
  "thumb-reading": pick(plm, "ThumbReading"),
  "palm-mounts-reading": pick(plm, "MountReading"),
  "palm-markings-meaning": pick(plm, "PalmMarks"),
  "fingerprint-palmistry": pick(plm, "Fingerprints"),
  "palmistry-quiz": pick(plm, "PalmQuiz"),
  "numerology-calculator": pick(ast, "NumerologyCalculator"),
  "name-number": pick(ast, "NameNumber"),
  "mulank-bhagyank": pick(ast, "MulankBhagyank"),
  "zodiac-sign": pick(ast, "ZodiacSign"),
  "moon-sign": pick(ast, "MoonSign"),
  "moon-phase": pick(ast, "MoonPhase"),
  "zodiac-compatibility": pick(ast, "ZodiacCompatibility"),
  "gemstone-finder": pick(() => import("./gem/gemstone-finder.jsx"), "default"),
};
export const TOOL_IDS = Object.keys(TOOLS);

// Tools made from a list (lib/qubit-tools-kits.js): `kit` picks the screen and `p` says what it works on.
const Kit = dynamic(() => import("./lists/KitScreen.jsx"), { ssr: false, loading: ToolWait });

export default function ToolRunner({ id, tone, kit, p }) {
  const Tool = TOOLS[id];
  return <div style={{ "--tool": tone }}>{kit ? <Kit id={id} kit={kit} p={p} /> : Tool ? <Tool id={id} /> : null}</div>;
}
