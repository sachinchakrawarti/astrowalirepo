// The games for two names: love and friendship percentages, FLAMES and the match of two name numbers. All of them are
// played on the letters alone, so the same two names always give the same answer. Pure functions.
import { lifePathMatches } from "./astro-build.js";
import { cleanName, nameNumbers, reduceNumber } from "./numerology.js";

/** The schoolyard percentage: count each letter of a word in both names, then add neighbours until two digits are left. */
export function letterGame(a, b, word) {
  const text = cleanName(a) + cleanName(b);
  if (!cleanName(a) || !cleanName(b)) return null;
  const counts = [...word].map((ch) => [...text].filter((x) => x === ch).length), rows = [counts.map((n) => reduceNumber(n, false))];
  // A sum over nine is added down to one digit, so each row is one shorter than the row above and the game always ends.
  while (rows.at(-1).length > 2) { const r = rows.at(-1); rows.push(r.slice(1).map((n, i) => reduceNumber(n + r[i], false))); }
  const [x, y] = rows.at(-1);
  return { word, counts, rows, score: x * 10 + y };
}

export const FLAMES = [["F", "Friends", "An easy, honest bond. Laughing at the same things counts for a lot."], ["L", "Love", "The game says love. Be kind, and let time tell the rest."], ["A", "Affection", "A soft spot for each other, warm and gentle."], ["M", "Marriage", "The one everybody hoped for at school. Real life needs a bit more than letters."], ["E", "Enemies", "Sparks fly. In this game that often means you simply have not talked enough."], ["S", "Siblings", "You look out for each other and bicker like family."]];
/** FLAMES: cross out the letters both names share, count what is left, and count round the word until one letter stands. */
export function flames(a, b) {
  const left = [...cleanName(a)], right = [...cleanName(b)];
  if (!left.length || !right.length) return null;
  const mark = (list, other) => { const pool = [...other]; return list.map((ch) => { const i = pool.indexOf(ch); if (i < 0) return { ch, out: false }; pool.splice(i, 1); return { ch, out: true }; }); };
  const names = [mark(left, right), mark(right, left)], count = names.flat().filter((x) => !x.out).length;
  if (!count) return { names, count, order: [], win: null };
  const ring = FLAMES.map((x) => x[0]), order = [];
  for (let at = 0; ring.length > 1;) { at = (at + count - 1) % ring.length; order.push(ring.splice(at, 1)[0]); }
  return { names, count, order, win: FLAMES.find((x) => x[0] === ring[0]) };
}

const one = (n) => reduceNumber(n, false);
const points = (x, y) => (x === y ? 85 : lifePathMatches(x).good.includes(y) ? 95 : lifePathMatches(x).hard.includes(y) ? 45 : 68);
const PARTS = [["expression", "Expression", "how you both act in the world", 0.5], ["soulUrge", "Soul urge", "what you both want deep down", 0.3], ["personality", "Personality", "how you come across to each other", 0.2]];
/** Two names compared by their three name numbers (Pythagorean chart). A name without vowels has no soul urge number. */
export function nameMatch(a, b) {
  const x = nameNumbers(a), y = nameNumbers(b);
  if (!x.expression.number || !y.expression.number) return null;
  const parts = PARTS.map(([k, label, what, weight]) => ({ label, what, weight, a: one(x[k].number), b: one(y[k].number) })).filter((p) => p.a && p.b).map((p) => ({ ...p, pts: points(p.a, p.b) }));
  const all = parts.reduce((s, p) => s + p.weight, 0);
  return { parts, score: Math.round(parts.reduce((s, p) => s + p.pts * p.weight, 0) / all) };
}
