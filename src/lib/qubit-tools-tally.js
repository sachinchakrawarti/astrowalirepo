import { QUBIT_TOOLS } from "./qubit-tools.js";
import { KIT_COUNTS } from "./qubit-tools-count.js";

// How many tools each kind holds. Nothing is built to answer, so a page that only wants the numbers costs nothing.
export const countIn = (id) => QUBIT_TOOLS.filter((t) => t.cat === id).length + (KIT_COUNTS[id] || 0);

/** The same, less the tools the owner has switched off. `off` is a list of tool ids; `catOf` says where one lives. */
export function tally(cats, off = [], catOf = () => "") {
  const n = {};
  for (const c of cats) n[c.id] = countIn(c.id);
  for (const id of off) { const cat = catOf(id); if (cat in n) n[cat] -= 1; }
  return n;
}
