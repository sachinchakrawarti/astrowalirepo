import { TOOL_CATEGORIES } from "./qubit-tools.js";

// The kinds of tools, gathered into a few groups. The header, the home page, the about page and the docs all read this,
// so a kind sits in the same place everywhere. `about` is the line under a group's name on the home page.
const GROUPS = [
  { id: "astro-today", label: "Today", about: "What the sky is doing right now, where you are", cats: ["panchang", "panchang-cities", "horoscopes", "prayer-times-cities"] },
  { id: "astro-birth", label: "Birth chart", about: "Four old systems for reading the day you were born", cats: ["astrology", "vedic-astrology", "chinese-astrology", "mayan-astrology", "numerology"] },
  { id: "astro-readings", label: "Readings", about: "Cards, palms, names, rooms and stones", cats: ["love-and-birthdays", "tarot", "palmistry", "vastu", "gem-astrology", "rudraksha"] },
  { id: "astro-faith", label: "Faith and festivals", about: "Prayers, holy days and the calendars behind them", cats: ["hindu", "islamic", "religions", "calendars", "faith-calendars", "festival-dates"] },
];
export const CAT_GROUPS = GROUPS.map((g) => ({ ...g, cats: g.cats.map((id) => TOOL_CATEGORIES.find((c) => c.id === id)) }));
// The second row of the header: these kinds by name, and every other kind under "More", still in its group.
export const NAV_KINDS = [["vedic-astrology", "Vedic astrology"], ["astrology", "Western astrology"], ["chinese-astrology", "Chinese astrology"], ["palmistry", "Palmistry"], ["numerology", "Numerology"]];
const inRow = new Set(NAV_KINDS.map(([id]) => id));
export const MORE_GROUPS = CAT_GROUPS.map((g) => ({ ...g, cats: g.cats.filter((c) => !inRow.has(c.id)) })).filter((g) => g.cats.length);
export const groupOf = (catId) => CAT_GROUPS.find((g) => g.cats.some((c) => c.id === catId))?.id || "";
