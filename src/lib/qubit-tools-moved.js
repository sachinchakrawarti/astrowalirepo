// Pages that have been folded into a tool that replaced them. The old address keeps working: it moves, for good, to
// the new tool, so a link or a search result from before does not land on "not found".
//
// gem-astrology held sixty-eight pages that only looked a gem up and printed a paragraph or a fixed table: one for each
// sign, each nakshatra, each month and each of the nine planetary gems, plus eight guides. They repeated the same few
// facts and there was nothing on them to use, so they are now one tool that draws the stone and answers all four
// questions at once. The eleven that work something out stayed where they were: the nine ratti weight calculators, the
// gemstone price calculator and the ring metal weight calculator.
const GEM_PAGES = `
ruby-for-sun natural-pearl-for-moon red-coral-for-mars emerald-for-mercury yellow-sapphire-for-jupiter
diamond-for-venus blue-sapphire-for-saturn hessonite-gomed-for-rahu cats-eye-for-ketu lucky-gemstone-for-aries
lucky-gemstone-for-taurus lucky-gemstone-for-gemini lucky-gemstone-for-cancer lucky-gemstone-for-leo
lucky-gemstone-for-virgo lucky-gemstone-for-libra lucky-gemstone-for-scorpio lucky-gemstone-for-sagittarius
lucky-gemstone-for-capricorn lucky-gemstone-for-aquarius lucky-gemstone-for-pisces gemstone-for-ashwini-nakshatra
gemstone-for-bharani-nakshatra gemstone-for-krittika-nakshatra gemstone-for-rohini-nakshatra
gemstone-for-mrigashira-nakshatra gemstone-for-ardra-nakshatra gemstone-for-punarvasu-nakshatra
gemstone-for-pushya-nakshatra gemstone-for-ashlesha-nakshatra gemstone-for-magha-nakshatra
gemstone-for-purva-phalguni-nakshatra gemstone-for-uttara-phalguni-nakshatra gemstone-for-hasta-nakshatra
gemstone-for-chitra-nakshatra gemstone-for-swati-nakshatra gemstone-for-vishakha-nakshatra
gemstone-for-anuradha-nakshatra gemstone-for-jyeshtha-nakshatra gemstone-for-mula-nakshatra
gemstone-for-purva-ashadha-nakshatra gemstone-for-uttara-ashadha-nakshatra gemstone-for-shravana-nakshatra
gemstone-for-dhanishta-nakshatra gemstone-for-shatabhisha-nakshatra gemstone-for-purva-bhadrapada-nakshatra
gemstone-for-uttara-bhadrapada-nakshatra gemstone-for-revati-nakshatra january-birthstone february-birthstone
march-birthstone april-birthstone may-birthstone june-birthstone july-birthstone august-birthstone
september-birthstone october-birthstone november-birthstone december-birthstone gem-finger gem-day gem-metal
gem-substitute gem-combination gem-cleanse gem-test gem-certificate
`;

export const MOVED = {
  ...Object.fromEntries(GEM_PAGES.trim().split(/\s+/).map((id) => [id, "gemstone-finder"])),
};

/** The tool an old address now leads to, or null. */
export const movedTo = (id) => (Object.hasOwn(MOVED, id) ? MOVED[id] : null);
