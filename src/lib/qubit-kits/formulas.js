// The small gemstone calculators. Each one lists what to ask for and works out the answers, so one screen
// (shared/kit_tools/Formula.jsx) runs them all.
//   in:  k the letter, l the label, u the unit, d the starting value, t "pick" with o options
//   out: (v) => [[label, value, unit]]   note: a line shown under the answers
import { rows, trim } from "./make.js";
import { RATTI_GRAMS } from "./gems.js";

const n = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);
const money = (v) => trim(v, 2);
const num = (k, l, u, d) => ({ k, l, u, d: String(d) });
const pick = (k, l, o, d) => ({ k, l, t: "pick", o, d: String(d ?? o[0]) });
const g = (v) => trim(v, 3);
// US size | inside circumference in mm | UK letter | Japan and India number
const RING_TABLE = rows(`
3|44.2|F|4
3.5|45.5|F½|5
4|46.8|H|7
4.5|48.0|H½|8
5|49.3|J|9
5.5|50.6|J½|10
6|51.9|L|11
6.5|53.1|L½|12
7|54.4|N|13
7.5|55.7|N½|14
8|57.0|P|16
8.5|58.3|P½|17
9|59.5|R|18
9.5|60.8|R½|19
10|62.1|T|20
10.5|63.4|T½|22
11|64.6|V|23
11.5|65.9|V½|24
12|67.2|X|25
12.5|68.5|X½|26
13|69.7|Z|27
13.5|71.0|Z½|28
14|72.3|Z+1|29
14.5|73.6|Z+2|30
15|74.8|Z+3|31
15.5|76.1|Z+4|32
16|77.4|Z+5|33
`).map(([us, mm, uk, jp]) => ({ us: Number(us), mm: Number(mm), uk, jp, diameter: Number(mm) / Math.PI }));
/** The inside circumference in millimetres of a US ring size, interpolated between the sizes in the chart. */
function usToMm(size) {
  const s = Number(size);
  const exact = RING_TABLE.find((r) => r.us === s);
  if (exact) return exact.mm;
  const below = [...RING_TABLE].reverse().find((r) => r.us < s), above = RING_TABLE.find((r) => r.us > s);
  if (!below) return RING_TABLE[0].mm + (s - RING_TABLE[0].us) * 2.55;
  if (!above) return RING_TABLE.at(-1).mm + (s - RING_TABLE.at(-1).us) * 2.55;
  return below.mm + ((above.mm - below.mm) * (s - below.us)) / (above.us - below.us);
}

export const FORMULAS = {
  "gem-price": { in: [num("ct", "Weight", "carat", 1.5), num("rate", "Price for each carat", "", 25000), pick("quality", "Quality", ["Commercial", "Good", "Fine", "Exceptional"], "Good")], out: (v) => { const factor = { Commercial: 0.5, Good: 1, Fine: 2.2, Exceptional: 5 }[v.quality]; const total = n(v.ct) * n(v.rate) * factor; return [["Weight", `${trim(n(v.ct), 3)} ct`], ["In ratti", `${trim((n(v.ct) * 0.2) / RATTI_GRAMS, 2)} ratti`], ["Price for each carat", money(n(v.rate) * factor)], ["Price", money(total)]]; }, note: "Coloured stones jump in price with size, because large clean stones are rare. A two carat stone can cost far more than twice a one carat stone of the same quality." },
  "gem-ring-size": { in: [num("len", "Stone length", "mm", 8), num("wid", "Stone width", "mm", 6), num("size", "Ring size (US)", "", 7), pick("metal", "Metal", ["22K gold", "18K gold", "14K gold", "Sterling silver"], "18K gold")], out: (v) => { const density = { "22K gold": 17.7, "18K gold": 15.6, "14K gold": 13.1, "Sterling silver": 10.36 }[v.metal]; const seat = { l: n(v.len) + 0.2, w: n(v.wid) + 0.2 }; const band = usToMm(n(v.size)) * 3 * 1.5; const bezel = 2 * (seat.l + seat.w) * 1.2 * 0.8; return [["Seat size", `${g(seat.l)} × ${g(seat.w)} mm`], ["Bezel strip length", `${g(2 * (seat.l + seat.w) * 0.85)} mm`], ["Metal for the band", `${g((band * density) / 1000)} g`], ["Metal in all, about", `${g(((band + bezel) * density) / 1000)} g`]]; }, note: "A bezel is cut about 0.2 mm larger than the stone so it can be pushed over. Measure your own stone: cut stones are rarely exactly the size written on the packet." },
};
