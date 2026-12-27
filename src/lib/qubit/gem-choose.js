// Which stone a planet, a sign, a birth star or a month calls for. Kept apart from the screen that shows it so it can
// be read and tested on its own, the way the rest of the tool logic in this folder is.
import { MONTH_GEMS, NAKSHATRA_NAMES, NAVRATNA, SIGN_GEMS, lordOfNakshatra } from "../qubit-kits/gems.js";

export const WAYS = [
  { value: "planet", label: "Planet" },
  { value: "sign", label: "Sign" },
  { value: "nakshatra", label: "Birth star" },
  { value: "month", label: "Birth month" },
];

export const OPTIONS = {
  planet: NAVRATNA.map((x) => x.planet),
  sign: SIGN_GEMS.map((x) => x.sign),
  nakshatra: NAKSHATRA_NAMES,
  month: MONTH_GEMS.map((x) => x.month),
};

/** The chosen value, or the first of the list when a change of question has left the old value behind. */
export const pick = (by, value) => (OPTIONS[by]?.includes(value) ? value : OPTIONS[by]?.[0]);

const ordinal = (n) => `${n}${n % 10 === 1 && n % 100 !== 11 ? "st" : n % 10 === 2 && n % 100 !== 12 ? "nd" : n % 10 === 3 && n % 100 !== 13 ? "rd" : "th"}`;
const planetOf = (name) => NAVRATNA.find((x) => x.planet === name);

/** The stone for one answer, with how it was arrived at and, where there is one, how it is worn. */
export function answer(by, value) {
  const v = pick(by, value);
  if (by === "sign") {
    const s = SIGN_GEMS.find((x) => x.sign === v), n = planetOf(s.planet);
    return { stone: s.vedic, n, western: s.western, why: `${v} is ruled by ${s.planet}, so the Vedic stone is ${s.vedic.toLowerCase()}. The western birthstone for ${v} is ${s.western.toLowerCase()}.` };
  }
  if (by === "nakshatra") {
    const i = NAKSHATRA_NAMES.indexOf(v), lord = lordOfNakshatra(i), n = planetOf(lord);
    return { stone: n.stone, n, why: `${v} is the ${ordinal(i + 1)} of the 27 birth stars and its lord is ${lord}, so its stone is ${n.stone.toLowerCase()}.` };
  }
  if (by === "month") {
    const m = MONTH_GEMS.find((x) => x.month === v);
    return { stone: m.stone, n: null, why: `The birthstone for ${v} is ${m.stone.toLowerCase()}, kept for ${m.means.toLowerCase()}.` };
  }
  const n = planetOf(v);
  return { stone: n.stone, n, why: `${n.stone} is the stone of ${n.planet}. ${n.why}.` };
}
