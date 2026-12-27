// Games for two names, ages and birthdays, and a few more things to look up. The sums are in lib/qubit/name-games.js,
// birthdays.js, day-parts.js and signs-and-yogas.js.
export const MORE_SUBS = [
  { id: "lb-two", cat: "love-and-birthdays", label: "Two names", about: "Love, friendship, FLAMES and a match by name number", icon: "heart" },
  { id: "lb-day", cat: "love-and-birthdays", label: "Age and birthdays", about: "Your exact age, the day you were born and the next birthday", icon: "gift" },
  { id: "palm-body", cat: "palmistry", label: "Signs on the body", about: "What moles are said to mean, place by place", icon: "user" },
];
// category | sub | id | name | about | icon | tone | keywords
const LIST = `
love-and-birthdays | lb-two | love-calculator | Love calculator | Two names, one percentage, and the counting behind it written out. | heart | #e11d48 | love percentage test couple crush name pyar love meter
love-and-birthdays | lb-two | friendship-calculator | Friendship calculator | How well do two names get on as friends? The old letter game, step by step. | users | #0369a1 | friendship test best friend bff percentage dosti
love-and-birthdays | lb-two | flames-calculator | FLAMES calculator | Friends, Love, Affection, Marriage, Enemies or Siblings: the school game, letter by letter. | flame | #ea580c | flames game names love marriage test school
love-and-birthdays | lb-two | name-compatibility-calculator | Name compatibility calculator | Compare two names by their expression, soul urge and personality numbers. | gitCompare | #7c3aed | name match numerology couple naam se milan compatibility
love-and-birthdays | lb-day | age-calculator | Age calculator | Your exact age in years, months and days, on today's or any other date. | clock | #0f766e | age by date of birth umar how old am i dob
love-and-birthdays | lb-day | age-difference-calculator | Age difference calculator | The time between two birthdays, to the day. | scale | #b45309 | age gap couple siblings difference dob
love-and-birthdays | lb-day | birthday-countdown | Birthday countdown | Days until your next birthday, and the weekday of the next ten. | gift | #be185d | days until my birthday countdown janamdin
love-and-birthdays | lb-day | what-day-was-i-born | What day was I born on? | The weekday of your birth, its Hindu name, and the Moon that day. | calendar | #4f46e5 | day of birth weekday finder born on which day vaar
love-and-birthdays | lb-day | planet-age-calculator | Age on other planets calculator | How old you are on Mars, Venus and the rest, and your next birthday there. | globe | #9333ea | age on mars jupiter planets solar system kids
palmistry | palm-body | mole-meaning-map | Mole meaning map | Tap a place on the face or body and read what tradition says about a mole there. | user | #9a3412 | mole astrology til shastra moles face body meaning til ka matlab
vedic-astrology | astro-vedic | kundli-yogas-list | Kundli yogas list | 31 yogas: how each one forms and what it is said to give. | list | #b45309 | raj yoga dhan yoga gajakesari budhaditya mahapurusha astrology yoga list
panchang | pn-today | vedic-clock | Vedic clock | Live time since sunrise in ghati, pal and vipal, with the muhurat and the prahar. | clock | #7c3aed | ghati pal vipal time ishtkaal vedic ghadi prahar
panchang | pn-today | do-ghati-muhurat | Do Ghati muhurat table | All 30 muhurats of a day and night, with the good ones marked. | list | #0f766e | 30 muhurta names shubh muhurat today table rudra abhijit brahma
panchang | pn-today | disha-shool-finder | Disha shool finder | Which direction tradition says not to set out in on each weekday. | compass | #b91c1c | disha shool today travel direction yatra
`;
export const MORE_TOOLS = LIST.trim().split("\n").map((l) => { const [cat, sub, id, name, about, icon, tone, keywords] = l.split(" | "); return { id, cat, sub, name, about, icon, tone, keywords }; });
/** The ones drawn by the shared chart screen (tools/astrology/chart-tools.jsx). */
export const MORE_CHART_IDS = [...MORE_TOOLS.filter((t) => t.sub === "lb-day").map((t) => t.id), "do-ghati-muhurat", "disha-shool-finder"];
