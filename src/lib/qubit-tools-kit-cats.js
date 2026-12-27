// The kinds of tools made from lists by lib/qubit-tools-kits.js.
import { rows } from "./qubit-kits/make.js";

// id | label | what is in it | icon | colour
export const KIT_CATEGORIES = rows(`
gem-astrology|Gemstone astrology|Navratna stones by planet, sign, nakshatra and birth month|star|#c2410c
festival-dates|Festival dates|When each festival falls in any year, worked out rather than looked up|calendar|#c2410c
faith-calendars|Festival calendars|Every festival of a faith in one year, in order, with what each one marks|bookOpen|#a16207
rudraksha|Rudraksha|What each mukhi stands for, its planet, and how beads are worn|bell|#92400e
panchang-cities|Panchang by city|Today's tithi, nakshatra, Rahu Kaal and good times for a city, from its own sunrise|calendar|#b45309
prayer-times-cities|Prayer times by city|Today's five prayer times for cities around the world, with the method to use|clock|#0f766e
`).map(([id, label, about, icon, tone]) => ({ id, label, about, icon, tone }));
