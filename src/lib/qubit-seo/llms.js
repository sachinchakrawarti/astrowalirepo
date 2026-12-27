// The site described in plain Markdown for AI assistants (llmstxt.org): /llms.txt is the short map with every kind of
// tool, /llms-full.txt also lists every tool with its address and what it does.
import { TOOL_CATEGORIES } from "@/lib/qubit-tools";
import { CAT_GROUPS } from "@/lib/qubit-tools-groups";
import { allTools } from "@/lib/qubit-tools-all";
import { CAT_SEO, CONTENT_UPDATED, qtUrl } from "@/lib/qubit-seo";

const line = (s) => String(s).replace(/\s+/g, " ").trim();
const n = (x) => x.toLocaleString("en-US");

function head(tools) {
  return [
    "# AstroQubit", "",
    `> AstroQubit is a free astrology website with ${n(tools.length)} tools in ${TOOL_CATEGORIES.length} categories: panchang, kundli and birth charts, horoscopes, numerology, tarot, palmistry, vastu and festival dates. It works in any current web browser, with no account and nothing to install.`, "",
    "- Each tool has its own page with the tool, how to use it, and common questions.",
    "- Planet positions, tithis and festival dates are worked out in the visitor's browser from an astronomy library. Birth details stay in the browser unless the visitor signs in, when their calculations are saved to their own history.",
    `- Every page has a short address, such as ${qtUrl("/daily-horoscope")}. All pages are in English.`,
    "- Readings are tradition and entertainment, not medical, legal or financial advice.",
    `- Last updated: ${CONTENT_UPDATED}`, "",
  ];
}

export function llmsText(off = []) {
  const tools = allTools().filter((t) => !off.includes(t.id)), by = group(tools);
  const out = head(tools);
  for (const g of CAT_GROUPS) {
    out.push(`## ${g.label}`, "");
    for (const c of g.cats) out.push(`- [${c.label}](${qtUrl(`/${c.id}`)}): ${line(CAT_SEO[c.id]?.intro || c.about)} ${n(by.get(c.id)?.length || 0)} tools.`);
    out.push("");
  }
  out.push("## Optional", "", `- [Every tool, one a line](${qtUrl("/llms-full.txt")}): the name, address and purpose of all ${n(tools.length)} tools`, `- [About AstroQubit](${qtUrl("/about")}): what the site is`, `- [Sitemap](${qtUrl("/sitemap.xml")}): every page address`, "");
  return out.join("\n");
}

export function llmsFullText(off = []) {
  const tools = allTools().filter((t) => !off.includes(t.id)), by = group(tools);
  const out = head(tools);
  for (const c of CAT_GROUPS.flatMap((g) => g.cats)) {
    out.push(`## ${c.label}`, "", ...(by.get(c.id) || []).map((t) => `- [${line(t.name)}](${qtUrl(`/${t.id}`)}): ${line(t.about)}`), "");
  }
  return out.join("\n");
}

function group(tools) {
  const m = new Map();
  for (const t of tools) m.has(t.cat) ? m.get(t.cat).push(t) : m.set(t.cat, [t]);
  return m;
}
