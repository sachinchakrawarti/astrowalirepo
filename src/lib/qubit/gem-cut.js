// The facets of a round brilliant, worked out rather than drawn by hand, so the picture of a stone is the real pattern
// and not a decoration.
//
// The numbers come from the published description of the cut: 58 facets, 33 of them on the crown and 25 on the pavilion,
// with the table 53% of the girdle diameter, the crown 16.2% of it deep and the pavilion 43.1%, a crown angle of 34.5°
// and a pavilion angle of 40.75°. The crown's 33 are the only ones a stone shows from above, and they divide the way
// every brilliant does, in eight-fold symmetry:
//
//     1 table  +  8 star  +  8 kite  +  16 upper girdle  =  33
//
// and the pavilion, seen from below, divides as 8 mains + 16 lower girdle + 1 culet = 25. Those two sums are the check
// that the arrangement below is the right one: nothing else fits 33 and 25 at once.
//
// A kite is called a kite because its four corners are a table vertex, a point on the girdle, and the outer tips of the
// two star facets on either side of it.

export const BRILLIANT = { facets: 58, crown: 33, pavilion: 25, table: 0.53, crownHeight: 0.162, pavilionDepth: 0.431, crownAngle: 34.5, pavilionAngle: 40.75 };

const TAU = Math.PI * 2;
const at = (r, turn) => [r * Math.cos(turn * TAU - TAU / 4), r * Math.sin(turn * TAU - TAU / 4)];

/**
 * The crown of a round brilliant inside a circle of radius 1, as 33 facets.
 * `table` is the table's width as a share of the girdle diameter, `star` how far the star facets reach from the middle
 * towards the girdle. Each facet carries `kind`, its points, and `lift`: how square-on it is to someone looking down,
 * which is what decides how brightly it reads.
 */
export function brilliantCrown({ table = BRILLIANT.table, star = 0.78 } = {}) {
  const rt = table, rs = star;
  // Eight table vertices, eight girdle points on the same axes, eight star tips between them.
  const V = Array.from({ length: 8 }, (_, k) => at(rt, k / 8));
  const G = Array.from({ length: 8 }, (_, k) => at(1, k / 8));
  const S = Array.from({ length: 8 }, (_, k) => at(rs, (k + 0.5) / 8));
  const M = Array.from({ length: 8 }, (_, k) => at(1, (k + 0.5) / 8));
  const next = (k) => (k + 1) % 8;
  const prev = (k) => (k + 7) % 8;

  const facets = [{ kind: "table", points: V, lift: 1 }];
  // A star sits on each table edge and points outwards.
  for (let k = 0; k < 8; k += 1) facets.push({ kind: "star", at: k, points: [V[k], V[next(k)], S[k]], lift: 0.62 });
  // A kite hangs from each table vertex to the girdle, between the two stars beside it.
  for (let k = 0; k < 8; k += 1) facets.push({ kind: "kite", at: k, points: [V[k], S[k], G[k], S[prev(k)]], lift: 0.78 });
  // Two upper girdle facets fill the rim between each kite tip and the star tip beside it.
  for (let k = 0; k < 8; k += 1) {
    facets.push({ kind: "girdle", at: k, points: [S[k], G[k], M[k]], lift: 0.34 });
    facets.push({ kind: "girdle", at: k, points: [S[k], M[k], G[next(k)]], lift: 0.41 });
  }
  return facets;
}

/** The pavilion seen from below: 8 mains, 16 lower girdle facets and the culet. */
export function brilliantPavilion({ culet = 0.04 } = {}) {
  const G = Array.from({ length: 8 }, (_, k) => at(1, k / 8));
  const M = Array.from({ length: 8 }, (_, k) => at(1, (k + 0.5) / 8));
  const C = Array.from({ length: 8 }, (_, k) => at(culet, k / 8));
  const next = (k) => (k + 1) % 8;
  const facets = [];
  for (let k = 0; k < 8; k += 1) facets.push({ kind: "main", at: k, points: [C[k], G[k], M[k], G[next(k)]], lift: 0.8 });
  for (let k = 0; k < 8; k += 1) {
    facets.push({ kind: "lower", at: k, points: [G[k], M[k], C[k]], lift: 0.45 });
    facets.push({ kind: "lower", at: k, points: [M[k], G[next(k)], C[next(k)]], lift: 0.55 });
  }
  facets.push({ kind: "culet", points: C, lift: 0.95 });
  return facets;
}

/** How bright a facet reads as the light sweeps round: 0 to 1, brightest when the sweep is on its own angle. */
export function sparkle(facet, turn) {
  if (facet.at === undefined) return facet.lift;
  const own = (facet.at + (facet.kind === "star" || facet.kind === "lower" ? 0.5 : 0)) / 8;
  const away = Math.abs(((own - turn + 1.5) % 1) - 0.5) * 2; // 0 on the sweep, 1 opposite it
  return facet.lift * (0.72 + 0.28 * (1 - away) ** 3);
}

/** A facet's points as an SVG polygon, scaled to a radius and centred. */
export const polygon = (facet, r, cx = 0, cy = 0) => facet.points.map(([x, y]) => `${(cx + x * r).toFixed(2)},${(cy + y * r).toFixed(2)}`).join(" ");

// A round brilliant of one carat measures about 6.5mm across. Weight goes with volume, so the width goes with the cube
// root of the weight: this is the rule cutters use, and it holds while the proportions above are kept.
export const MM_PER_CARAT = 6.5;
export const widthOfCarat = (ct) => MM_PER_CARAT * Math.cbrt(Math.max(0, ct));
export const caratOfWidth = (mm) => (Math.max(0, mm) / MM_PER_CARAT) ** 3;
