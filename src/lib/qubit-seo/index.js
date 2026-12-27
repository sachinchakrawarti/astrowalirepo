// Search and sharing details for AstroQubit: the live address, page titles, category intros, each tool's steps and
// questions, and the structured data (schema.org JSON-LD) that tells search engines what a page is.
// Everything here is also shown on the page. The titles and lines made for search results are in titles.js.
import { isCalculator } from "../qubit/loader-scene.js";
import { verbOf } from "../qubit/verb.js";
import { TOOL_CATEGORIES, toolById } from "@/lib/qubit-tools";
import { TOOL_TOTAL } from "@/lib/qubit-tools-count";
import { QT_ORIGIN } from "./origin";
import { BQ_ORIGIN } from "../bookqubit.js";
import { CORE_SEO } from "./tools-core.js";
import { ASTRO_SEO } from "./tools-astro";
import { CHART_SEO } from "./tools-charts";
import { TAROT_SEO } from "./tools-tarot";
import { PALM_SEO } from "./tools-palm";
import { HORO_SEO } from "./tools-horoscope";
import { FAITH_SEO } from "./tools-faith";
import { WORLD_SEO } from "./tools-world";
import { MORE_SEO } from "./tools-more.js";
import { homeMeta } from "./titles.js";
import { KIT_CAT_SEO, kitSeo } from "./kits.js";

export { QT_ORIGIN };
export const QT_NAME = "AstroQubit";
// The icons and the sharing image load from the same address as the page: Google picks a site's favicon from its own domain.
export const QT_ICONS = "/icons/astroqubit";
export const QT_OG_IMAGE = `${QT_ORIGIN}${QT_ICONS}/og.png`;
// When the tools or this copy last changed: the sitemap's lastmod. Move it forward when either changes.
export const CONTENT_UPDATED = "2026-12-27";

const TOOL_SEO = { ...CORE_SEO, ...ASTRO_SEO, ...CHART_SEO, ...TAROT_SEO, ...PALM_SEO, ...HORO_SEO, ...FAITH_SEO, ...WORLD_SEO, ...MORE_SEO };

export const qtUrl = (path = "") => `${QT_ORIGIN}${path || "/"}`;

// Category pages: the heading (up to the colon) and the short intro shown under it. Search titles are in titles.js.
export const CAT_SEO = {
  ...KIT_CAT_SEO,
  numerology: { title: "Numerology calculators: life path, name number, Lo Shu grid and lucky numbers", intro: "What do your birthday, name, phone or house number add up to? Work it out here, then read what every life path, mulank, bhagyank, personal year and angel number is said to mean." },
  panchang: { title: "Panchang today: tithi, nakshatra, Rahu Kaal and more", intro: "The five parts of the day, sunrise and moonrise, good times and times to avoid, all worked out for your own place. Look at today, tomorrow or a whole month, and find the dates of Ekadashi, Purnima, Pradosh, Sankashti and Sankranti." },
  horoscopes: { title: "Horoscopes: today, this week, this month and the year ahead", intro: "Pick your sign and a date. The readings come from where the Moon and planets really are, by Western or Vedic sign. The pages for the coming year move on by themselves every December." },
  astrology: { title: "Astrology: birth charts, transits and sun signs", intro: "Draw your birth chart, lay two charts over each other, and look up transits, returns, retrogrades, eclipses and Moon phases. Then read about every sun sign and every pair of signs. Vedic, Chinese and Mayan astrology have their own sections." },
  "vedic-astrology": { title: "Vedic astrology: kundli, matching, dashas and nakshatras", intro: "Make a kundli, match two charts, and find your nakshatra, dasha, Sade Sati or Ishta Devata. Then read a page for every rashi, nakshatra, graha and mahadasha. The sidereal zodiac with the Lahiri ayanamsa is used throughout." },
  "chinese-astrology": { title: "Chinese astrology: BaZi, the 12 animals and lucky days", intro: "Work out your Four Pillars and five elements, compare two people, and look up the almanac, lucky days and solar terms. Then read about the twelve animals and all sixty animal and element years." },
  "mayan-astrology": { title: "Mayan astrology: day signs, tones and calendars", intro: "Turn any date into a Tzolkin day, a Haab' date or a Long Count, and write numbers the Mayan way. Then read about the 20 day signs, the 13 tones and the months of the Haab' year." },
  vastu: { title: "Vastu and feng shui: rooms, directions and the bagua map", intro: "See which direction tradition gives to each room, score your home, turn the bed, lay the bagua over a room and find your Kua number. Old customs of home design, with light, air and safety first." },
  tarot: { title: "Tarot online: card readings, card of the day and all 78 meanings", intro: "Shuffle the deck, turn over your cards and read them: love, career, yes or no, the week or the year ahead. Then meet all 78 cards one by one, or learn them with a quiz and a memory game." },
  palmistry: { title: "Palmistry: palm reader and guide to the lines of the hand", intro: "Look at your own hand and pick what you see: the drawn palm follows along and your reading builds as you go. Take it line by line, check your hand shape, fingers and mounts, trace a photo or try the quiz." },
  "love-and-birthdays": { title: "Love, names and birthdays: games for two and age tools", intro: "Put two names in and see what the old letter games say, with the counting written out. Then work out your exact age, the day you were born on and how long it is until your birthday." },
  calendars: { title: "Calendars: Hijri, Hindu calendar and date converters", intro: "Today's Hijri date, a Hindu calendar with festivals, conversions between calendars. The daily panchang has a section of its own." },
  islamic: { title: "Islamic tools: prayer times, Ramadan timetable, Qibla and zakat", intro: "Prayer times for any place and method, a printable Ramadan timetable, the Qibla direction, a zakat calculator, a tasbih counter, the 99 names, daily duas and the holidays of any year." },
  hindu: { title: "Hindu tools: Hanuman Chalisa, mantras, Gita and puja lists", intro: "Read the Hanuman Chalisa with its meaning, count your japa, take a verse of the Gita each day, and find tithi birthdays, puja lists, fasting food and names. The panchang and calendars have sections of their own." },
  religions: { title: "Religion tools: Christian, Sikh, Jain, Buddhist and Jewish", intro: "Holy days of nine faiths in one calendar, prayer beads and bells, reading plans, converters for the Hebrew and Nanakshahi calendars, and how to be a good guest in any place of worship." },
};

export const categoryById = (id) => TOOL_CATEGORIES.find((c) => c.id === id) || null;

// The tab and search-result title. Google shows about 60 characters, so a long title goes without the site name.
export const pageTitle = (title) => (title.length + 13 <= 65 ? `${title} | ${QT_NAME}` : title);

// A tool's title, three steps and questions. Calculators work the answer out when their button is pressed, so their steps say so.
const LIVE = /, which (updates|changes) as you type(, and copy it)?/;
const pressed = (t, seo) => (isCalculator(t) && seo.steps.some((s) => LIVE.test(s)) ? { ...seo, steps: seo.steps.map((s) => (LIVE.test(s) ? `Press ${verbOf(t)}, or Enter in the last box. ${s.replace(LIVE, " and copy it")}` : s)) } : seo);

export const toolSeo = (t) => (t.kit ? kitSeo(t) : pressed(t, TOOL_SEO[t.id]));

const crumb = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
});


// The site and who runs it are described in full on the home page. Every other page points back to them by @id.
const SITE_REF = { "@type": "WebSite", "@id": `${QT_ORIGIN}/#website`, name: QT_NAME, url: QT_ORIGIN };
const ORG_REF = { "@type": "Organization", "@id": `${QT_ORIGIN}/#organization`, name: QT_NAME, url: QT_ORIGIN };

// Structured data for one tool page: what the tool is, the steps, the questions shown on the page and where it sits.
export function toolJsonLd(t, faq) {
  const cat = categoryById(t.cat);
  const seo = toolSeo(t);
  const url = qtUrl(`/${t.id}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: t.name,
        alternativeHeadline: seo.title,
        url,
        description: t.about,
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires a current web browser",
        inLanguage: "en",
        dateModified: CONTENT_UPDATED,
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        isPartOf: SITE_REF,
        publisher: ORG_REF,
      },
      {
        "@type": "HowTo",
        name: `How to use ${t.name}`,
        step: seo.steps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text })),
      },
      faq.length > 0 && {
        "@type": "FAQPage",
        mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
      crumb([["All tools", qtUrl()], [cat?.label || "Tools", qtUrl(`/${t.cat}`)], [t.name, url]]),
    ].filter(Boolean),
  };
}

// Structured data for a category page: a list of its tools and where it sits.
export function categoryJsonLd(cat, tools) {
  const seo = CAT_SEO[cat.id];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: seo?.title || cat.label,
        url: qtUrl(`/${cat.id}`),
        description: seo?.intro || cat.about,
        inLanguage: "en",
        dateModified: CONTENT_UPDATED,
        isPartOf: SITE_REF,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: tools.length,
          itemListElement: tools.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: qtUrl(`/${t.id}`) })),
        },
      },
      crumb([["All tools", qtUrl()], [cat.label, qtUrl(`/${cat.id}`)]]),
    ],
  };
}

// Structured data for the home page: the site, who runs it, and the search box.
export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...SITE_REF,
        alternateName: ["Astro Qubit", "astroqubit.bookqubit.com"],
        inLanguage: "en",
        description: homeMeta(TOOL_TOTAL).description,
        publisher: ORG_REF,
      },
      {
        ...ORG_REF,
        logo: `${QT_ORIGIN}${QT_ICONS}/icon-512.png`,
        parentOrganization: { "@type": "Organization", name: "BookQubit", url: BQ_ORIGIN },
      },
      {
        "@type": "ItemList",
        name: "Tool categories",
        itemListElement: TOOL_CATEGORIES.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, url: qtUrl(`/${c.id}`) })),
      },
    ],
  };
}

// Open Graph and Twitter details for a page, with the AstroQubit sharing image.
export function shareMeta(title, description, url) {
  return {
    openGraph: { title, description, url, siteName: QT_NAME, type: "website", images: [{ url: QT_OG_IMAGE, width: 1200, height: 630, alt: QT_NAME }] },
    twitter: { card: "summary_large_image", title, description, images: [QT_OG_IMAGE] },
  };
}

export { toolById };
