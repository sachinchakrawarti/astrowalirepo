// Every tool, the ones made from lists included. Nothing is built when this file is imported: a Worker has only a few
// hundred milliseconds to start. The lists are built once, the first time a page needs them, and then kept.
// Pages use these on the server; in the browser the lists are fetched only when needed (use-all-tools.js).
import { QUBIT_TOOLS, toolById } from "./qubit-tools.js";
import { kitTools } from "./qubit-tools-kits.js";
import { KIT_COUNTS } from "./qubit-tools-count.js";

let all = null, kitById = null;
/** Every tool there is. */
export const allTools = () => (all ??= [...QUBIT_TOOLS, ...kitTools()]);

/** One tool by its address, or null. */
export function anyTool(id) {
  const plain = toolById(id);
  if (plain) return plain;
  kitById ??= new Map(kitTools().map((t) => [t.id, t]));
  return kitById.get(id) || null;
}

/** The tools of one kind. The lists are built only for a kind that has tools in them. */
export const allToolsIn = (cat) => [...QUBIT_TOOLS, ...(KIT_COUNTS[cat] ? kitTools() : [])].filter((t) => t.cat === cat);
