// The headings on a kind's page: groups that tools name themselves (`sub`), or, for a kind listed in HEADINGS, a short
// list written here: id: ["Heading", "tool ids"], or id: "Heading" when the tools carry that id as their `sub`.
import { subsIn } from "./qubit-tools.js";
import { allToolsIn } from "./qubit-tools-all.js";
import { kitSubs } from "./qubit-tools-kits.js";
import { KIT_COUNTS } from "./qubit-tools-count.js";

const kitHeadings = (cat) => (KIT_COUNTS[cat] ? kitSubs().filter((x) => x.cat === cat) : []);

export const HEADINGS = {
  "gem-astrology": { find: ["Which stone", "gemstone-finder"], "gem-astrology-weight": "How heavy a stone to wear", "gem-astrology-guides": "Working a stone out" },
};

const short = (id) => id.replace(/-(calculator|converter)$/, "");

/** The headings of a category with their tools in A to Z order. A category without headings gives one list with no name. */
export function headingsIn(cat, off = []) {
  // Tools made by kits are already in order of size; the rest are listed by name.
  const tools = allToolsIn(cat).filter((t) => !off.includes(t.id)).sort((a, b) => (a.kit && b.kit ? 0 : a.name.localeCompare(b.name, "en")));
  const rows = HEADINGS[cat] ? Object.entries(HEADINGS[cat]).map(([id, v]) => ({ id, label: [v].flat()[0], ids: [v].flat()[1] || "" })) : [...subsIn(cat), ...kitHeadings(cat)].map((x) => ({ id: x.id, label: x.label, ids: "" }));
  // Which heading each tool belongs to is worked out once per tool. A tool goes under the first heading that claims it, so the lowest row wins.
  const byName = new Map(); // a tool a heading asks for by name -> the first heading that asks
  const bySub = new Map();  // a heading id, for the tools whose own `sub` names it
  let star = Infinity;      // the first heading that takes everything with no `sub` of its own
  rows.forEach(({ id, ids }, i) => {
    if (!bySub.has(id)) bySub.set(id, i);
    if (ids === "*") star = Math.min(star, i);
    else for (const name of ids.split(" ")) if (name && !byName.has(name)) byName.set(name, i);
  });
  const at = (t) => Math.min(
    byName.get(short(t.id)) ?? Infinity,
    byName.get(t.id) ?? Infinity,
    t.sub ? bySub.get(t.sub) ?? Infinity : star,
  );
  const mine = rows.map(({ id, label }) => ({ id, label, tools: [] })), left = [];
  for (const t of tools) { const i = at(t); if (i === Infinity) left.push(t); else mine[i].tools.push(t); }
  const groups = mine.filter((g) => g.tools.length);
  if (left.length) groups.push({ id: "more", label: groups.length ? "More" : "", tools: left });
  return groups;
}

// How many tools one page of a kind shows. Only the festival dates are over this line; the other kinds show no pager.
export const PER_PAGE = 600;

/** How many pages a kind of `n` tools needs. */
export const pageCount = (n) => Math.max(1, Math.ceil(n / PER_PAGE));

/** The page `at` of `pages`, as a number between 1 and `pages`, from whatever ?page= held. */
export const pageAt = (page, pages) => Math.min(Math.max(1, Math.floor(Number(page)) || 1), pages);

/**
 * The headings that fall inside one page, each cut down to the tools on it. Headings carry on across a page break, so
 * a heading can appear at the foot of one page and the head of the next.
 */
export function headingsOnPage(groups, from, to) {
  const out = [];
  let seen = 0;
  for (const g of groups) {
    const start = seen, end = seen + g.tools.length;
    seen = end;
    if (end <= from || start >= to) continue;
    out.push({ ...g, tools: g.tools.slice(Math.max(0, from - start), Math.min(g.tools.length, to - start)) });
  }
  return out;
}
