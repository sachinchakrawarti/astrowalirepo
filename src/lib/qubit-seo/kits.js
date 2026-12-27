// Search titles and intros for the kinds of tools made from lists, and the steps and questions on their pages.

export const KIT_CAT_META = `
gem-astrology | Free navratna gemstone guide: planet, finger and weight | Free guides to the nine planetary stones: who wears which, in what metal, on which finger, and how many ratti.
festival-dates | Free festival date finder for any year, worked out | Free dates for every moving festival in any year from 2024 to 2040, worked out for your own city rather than copied from a list.
faith-calendars | Free festival calendars by faith and year | Free year-by-year calendars of Hindu, Muslim, Christian, Sikh, Jewish, Jain, Buddhist and Parsi festivals, in the order they fall.
rudraksha | Free rudraksha guide: every mukhi and its planet | Free guides to rudraksha beads from one mukhi to twenty-one, with the planet each answers to and how a bead is worn.
panchang-cities | Free panchang by city: tithi and Rahu Kaal today | Free panchang for cities in India and abroad, from each city's own sunrise: tithi, nakshatra, Rahu Kaal, choghadiya and good times.
prayer-times-cities | Free prayer times by city: fajr to isha today | Free prayer times for cities around the world, worked out from the Sun with the calculation method and Asr school you choose.
`;

export const KIT_CAT_SEO = Object.fromEntries(KIT_CAT_META.trim().split("\n").map((l) => {
  const [id, title, description] = l.split(" | ");
  return [id, { title: title.replace(/^Free (\w)/, (_, c) => c.toUpperCase()), intro: description.replace(/\bFree (\w)/g, (_, c) => c.toUpperCase()).replace(/,? free\b/gi, "") }];
}));

const gems = [["Read who the stone is for and how it is worn.", "Work out the weight for your own body weight.", "Buy only with a laboratory report."], [["Does a gemstone really work?", "That is a matter of belief and tradition, not of science. Nothing here is medical, legal or financial advice."], ["Which finger and metal?", "Each planet has its own, and the page states them along with the day and the mantra."]]];
const dates = [["Pick the year.", "Choose the city the date should be worked out for.", "Read the date, and what the festival marks."], [["Why does the date move?", "These festivals follow the Moon or a lunar calendar, which does not line up with the Gregorian one, so the date shifts each year."], ["Why does my calendar say a different day?", "Hindu and Jain dates depend on the tithi at a particular moment, which differs by city. Muslim dates can also move by a day with the sighting of the Moon, and some are set locally."]]];
const year = [["Pick the year.", "Choose the city the dates are worked out for.", "Read the festivals in the order they fall."], [["Are these dates official?", "They are worked out by the same methods panchangs use, but committees and local temples sometimes keep a different day. Check with your own community."], ["Which festivals are listed?", "The ones whose date can be worked out: the fixed ones, and the moving ones that follow the Moon."]]];
const bead = [["Read what the bead stands for.", "See the planet it answers to.", "Follow the notes on wearing and caring for it."], [["How do I know a bead is real?", "A real bead sinks in water, has uneven natural lines, and its faces run unbroken from end to end. Rare beads are widely faked."], ["Which mukhi should I wear?", "Five mukhi is the usual one to start with. For anything else, ask someone who reads your chart."]]];
const prayer = [["Check the date.", "Pick the calculation method and the Asr school you follow.", "Read the five prayer times."], [["Why do times differ from my mosque?", "Methods differ in the angle used for fajr and isha, and mosques round the times. Follow your local mosque where it differs."], ["Which method should I choose?", "The one your country or mosque uses. The page lists the common ones with a note on where each is used."]]];

const panchang = [["Check the date.", "Read the five parts, the good times and the times to avoid.", "Copy the panchang, or pick another city."], [["Why is the panchang different in each city?", "Sunrise and sunset differ, and Rahu Kaal, choghadiya and the vaar are counted from them. A tithi ends at the same moment everywhere, shown in local time."], ["Which calendar does it follow?", "The sidereal zodiac with the Lahiri ayanamsa, the one used by most panchangs in India."]]];

const KINDS = { panchangCity: panchang, festivalDate: dates, faithYear: year, rudraksha: bead, prayerCity: prayer, gemRatti: gems, gemGuide: gems };

/** The steps and questions for a tool made from a list. */
export function kitSeo(t) {
  const [steps, faq] = KINDS[t.kit];
  return { title: t.name, steps: [`Open ${t.name}. ${steps[0]}`, steps[1], steps[2]], faq };
}
