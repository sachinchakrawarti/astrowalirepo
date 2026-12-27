import { QUBIT_TOOLS, TOOL_CATEGORIES } from "@/lib/qubit-tools.js";

// Each kind of tool has its own icon and colour, or borrows those of its first tool, so a category and its tools look related.
export const catLook = (catId) => {
  const l = TOOL_CATEGORIES.find((c) => c.id === catId && c.icon) || QUBIT_TOOLS.find((t) => t.cat === catId) || { icon: "grid", tone: "#64748b" };
  return { icon: l.icon, tone: l.tone };
};
