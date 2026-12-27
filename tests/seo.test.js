import { describe, expect, it } from "vitest";
import { TOOL_CATEGORIES } from "@/lib/qubit-tools.js";
import { allTools } from "@/lib/qubit-tools-all.js";
import { CAT_SEO, QT_ORIGIN, categoryJsonLd, homeJsonLd, qtUrl, toolJsonLd, toolSeo } from "@/lib/qubit-seo";
import { CAT_META, homeMeta, toolDescription, toolTitle } from "@/lib/qubit-seo/titles.js";
import { llmsFullText, llmsText } from "@/lib/qubit-seo/llms.js";
import robots from "@/app/robots.js";
import sitemap from "@/app/sitemap.js";

describe("search copy", () => {
  it("gives every tool steps, questions, a title and a description", () => {
    const bad = allTools().filter((t) => { const s = toolSeo(t); return !(s?.steps?.length === 3 && s.steps.every(Boolean) && s.faq.length && s.faq.every(([q, a]) => q && a) && toolTitle(t) && toolDescription(t, s.steps).length <= 200); });
    expect(bad.map((t) => t.id)).toEqual([]);
  });
  it("gives every kind a heading, an intro and a search title", () => { for (const c of TOOL_CATEGORIES) { expect(CAT_SEO[c.id]?.intro, c.id).toBeTruthy(); expect(CAT_META[c.id]?.description, c.id).toBeTruthy(); } });
  it("keeps the home page's line short enough to show", () => { const m = homeMeta(1842); expect(m.title.length).toBeLessThanOrEqual(65); expect(m.description.length).toBeLessThanOrEqual(200); });
  it("never sends anyone to QubitTools or names it", () => {
    const text = JSON.stringify([homeJsonLd(), ...TOOL_CATEGORIES.map((c) => [CAT_SEO[c.id], CAT_META[c.id], categoryJsonLd(c, [])]), ...allTools().map((t) => [toolSeo(t), toolJsonLd(t, [])])]) + llmsText() + llmsFullText();
    expect(text).not.toMatch(/qubittools/i);
    expect(text).not.toMatch(/undefined|\[object/);
  });
  it("lists every page once in the sitemap, on our own address", async () => {
    const urls = (await sitemap()).map((x) => x.url);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.length).toBe(allTools().length + TOOL_CATEGORIES.length + 2);
    expect(urls.every((x) => x.startsWith(QT_ORIGIN))).toBe(true);
    expect(robots().sitemap).toBe(qtUrl("/sitemap.xml"));
  });
});
