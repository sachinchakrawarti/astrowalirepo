import { describe, expect, it } from "vitest";
import { QUBIT_TOOLS, TOOL_CATEGORIES } from "@/lib/qubit-tools.js";
import { allTools, allToolsIn, anyTool } from "@/lib/qubit-tools-all.js";
import { kitTools } from "@/lib/qubit-tools-kits.js";
import { KIT_COUNTS, TOOL_TOTAL } from "@/lib/qubit-tools-count.js";
import { CAT_GROUPS, MORE_GROUPS, NAV_KINDS, groupOf } from "@/lib/qubit-tools-groups.js";
import { countIn } from "@/lib/qubit-tools-tally.js";
import { PER_PAGE, headingsIn, headingsOnPage, pageCount } from "@/lib/qubit-tools-subs.js";
import { MOVED } from "@/lib/qubit-tools-moved.js";
import { movedPath } from "@/lib/routing.js";
import { TOOL_IDS } from "@/tools/ToolRunner.jsx";
import { KIT_KINDS } from "@/tools/lists/KitScreen.jsx";
import { BROWSE } from "@/components/home/browse-cards.js";
import { POPULAR } from "@/components/site/popular.js";

const PAGES = ["about", "account", "history", "login", "admin", "astro"];

describe("the tools", () => {
  it("holds every tool", () => {
    expect(allTools()).toHaveLength(TOOL_TOTAL);
    expect(TOOL_TOTAL).toBe(1883);
    const counts = {};
    for (const t of kitTools()) counts[t.cat] = (counts[t.cat] || 0) + 1;
    expect(counts).toEqual(KIT_COUNTS);
  });
  it("gives each one an address of its own that no page or old address takes", () => {
    const ids = allTools().map((t) => t.id), taken = new Set([...PAGES, ...TOOL_CATEGORIES.map((c) => c.id), ...Object.keys(MOVED)]);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.filter((id) => taken.has(id) || !/^[a-z0-9-]+$/.test(id))).toEqual([]);
  });
  it("has a screen for every tool, and no screen without a tool", () => {
    const plain = QUBIT_TOOLS.map((t) => t.id);
    expect(plain.filter((id) => !TOOL_IDS.includes(id))).toEqual([]);
    expect(TOOL_IDS.filter((id) => !plain.includes(id))).toEqual([]);
    expect([...new Set(kitTools().map((t) => t.kit))].sort()).toEqual([...KIT_KINDS].sort());
  });
  it("puts every kind in one group and counts it right", () => {
    expect(CAT_GROUPS.flatMap((g) => g.cats.map((c) => c.id)).sort()).toEqual(TOOL_CATEGORIES.map((c) => c.id).sort());
    for (const c of TOOL_CATEGORIES) { expect(groupOf(c.id)).toBeTruthy(); expect(countIn(c.id), c.id).toBe(allToolsIn(c.id).length); }
  });
  it("puts every kind in the second row of the header or under More, once", () => {
    const row = NAV_KINDS.map(([id]) => id), more = MORE_GROUPS.flatMap((g) => g.cats.map((c) => c.id));
    expect([...row, ...more].sort()).toEqual(TOOL_CATEGORIES.map((c) => c.id).sort());
  });
  it("shows every tool of a kind under a heading, once, over all its pages", () => {
    for (const c of TOOL_CATEGORIES) {
      const all = headingsIn(c.id), n = countIn(c.id), seen = [];
      for (let p = 0; p < pageCount(n); p++) seen.push(...headingsOnPage(all, p * PER_PAGE, Math.min(n, (p + 1) * PER_PAGE)).flatMap((g) => g.tools.map((t) => t.id)));
      expect(seen.length, c.id).toBe(n);
      expect(new Set(seen).size, c.id).toBe(n);
    }
  });
  it("opens a real page from every card on the home page", () => {
    expect(BROWSE).toHaveLength(15);
    expect(new Set(BROWSE.map((b) => b.page)).size).toBe(15);
    expect(BROWSE.filter((b) => !anyTool(b.page) && !groupOf(b.page))).toEqual([]);
  });
  it("names real tools as the popular ones", () => { expect(POPULAR.filter((id) => !anyTool(id))).toEqual([]); });
});

describe("old addresses", () => {
  it("moves the long and the old ones, and leaves a page where it is", () => {
    expect(movedPath("/")).toBeNull();
    expect(movedPath("/daily-horoscope")).toBeNull();
    expect(movedPath("/astro")).toBe("/");
    expect(movedPath("/en/qubittools")).toBe("/");
    expect(movedPath("/en/qubittools/daily-horoscope")).toBe("/daily-horoscope");
    expect(movedPath("/daily-horoscope/")).toBe("/daily-horoscope");
    expect(movedPath("/ruby-for-sun")).toBe("/gemstone-finder");
    expect(movedPath("/constructor")).toBeNull();
  });
  it("never leads to another moved address or to nothing", () => { expect(Object.values(MOVED).filter((id) => MOVED[id] || !anyTool(id))).toEqual([]); });
});
