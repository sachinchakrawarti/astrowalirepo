import Link from "next/link";
import Icon from "@/components/Icon";
import ToolCard from "@/components/site/ToolCard";
import { TarotFan } from "@/tools/tarot/TarotCard";
import { DECK } from "@/lib/qubit/tarot";
import Hand from "@/tools/palm/Hand";
import { BASE, MOUNT_AT } from "@/lib/qubit/palmistry-more";
import "@/tools/horoscope/horoscope.css";
import JsonLd from "@/components/site/JsonLd";
import { TOOL_CATEGORIES } from "@/lib/qubit-tools";
import { allToolsIn } from "@/lib/qubit-tools-all";
import { siteSettings } from "@/lib/admin/site";
import { PER_PAGE, headingsIn, headingsOnPage, pageAt, pageCount } from "@/lib/qubit-tools-subs";
import { CAT_SEO, categoryJsonLd } from "@/lib/qubit-seo";

// Every tool shows its icon. A tarot card's own page shows a little card, and a page about a number shows the number.
// A row of signs above the tools of these kinds.
const SIGNS = Object.fromEntries(Object.entries({
  hindu: "ॐ श्री राम सीता शिव दुर्गा गणेश", religions: "☸ ✝ ☬ ✡ ☯ ॐ",
  panchang: "🌑 🌒 🌓 🌔 🌕 🌖 🌗 🌘", horoscopes: "♈︎ ♉︎ ♊︎ ♋︎ ♌︎ ♍︎ ♎︎ ♏︎ ♐︎ ♑︎ ♒︎ ♓︎", astrology: "☉ ☽ ☿ ♀︎ ♂︎ ♃ ♄ ♅ ♆", "vedic-astrology": "सू चं मं बु गु शु श रा के",
  "chinese-astrology": "鼠 牛 虎 兔 龙 蛇 马 羊 猴 鸡 狗 猪", "mayan-astrology": "• •• ••• •••• ▬ ▬• ▬••", vastu: "N NE E SE S SW W NW", numerology: "1 2 3 4 5 6 7 8 9",
}).map(([k, v]) => [k, v.split(" ")]));
const Cards = ({ tools }) => <ul className="qt-cards">{tools.map((t) => <ToolCard key={t.id} t={t} look={/-tarot-card-meaning$/.test(t.id) ? "card" : t.id.match(/^(?:life-path|expression|soul-urge|personality|personal-year|mulank|bhagyank|karmic-debt|angel)-(?:number-)?(\d+)/)?.[1] || "icon"} />)}</ul>;

// One kind of tool (/panchang): a heading with a short intro, links to the groups on the page, then every group as a
// heading with its tools under it.
export default async function CategoryView({ cat, page = 1 }) {
  const { off } = await siteSettings();
  const tools = allToolsIn(cat.id).filter((t) => !off.includes(t.id));
  const all = headingsIn(cat.id, off);
  const pages = pageCount(tools.length), at = pageAt(page, pages);
  const from = (at - 1) * PER_PAGE, to = Math.min(from + PER_PAGE, tools.length);
  const groups = pages > 1 ? headingsOnPage(all, from, to) : all;
  const pageHref = (n) => (n === 1 ? `/${cat.id}` : `/${cat.id}?page=${n}`);
  const title = (CAT_SEO[cat.id]?.title || cat.label).split(":")[0];
  const about = CAT_SEO[cat.id]?.intro || `${cat.about}.`;

  return (
    <div className="container-bq py-6 sm:py-8">
      <JsonLd data={categoryJsonLd(cat, tools)} />
      <nav aria-label="Breadcrumb" className="text-muted flex items-center gap-1 text-sm">
        <Link href="/" prefetch={false} className="qt-link">AstroQubit</Link>
        <Icon name="chevronRight" size={14} aria-hidden />
        <span aria-current="page" className="text-[var(--fg)]">{cat.label}</span>
      </nav>
      <header className="mt-4">
        <h1 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">{title}</h1>
        <p className="text-muted mt-2 max-w-3xl leading-relaxed">{about} <span className="tabular-nums">{tools.length.toLocaleString("en-US")} {tools.length === 1 ? "tool" : "tools"}{pages > 1 ? `, ${(from + 1).toLocaleString("en-US")} to ${to.toLocaleString("en-US")} on this page` : ""}.</span></p>
      </header>
      {cat.id === "tarot" && <div className="tc-glow overflow-hidden"><TarotFan cards={[17, 1, 6, 19, 18].map((i) => DECK[i])} /></div>}
      {SIGNS[cat.id] && <div className="nm-hero" aria-hidden="true">{SIGNS[cat.id].map((n, i) => <span key={i} style={{ "--i": i, ...(n.length > 2 ? { fontSize: "1rem" } : {}) }}>{n}</span>)}</div>}
      {cat.id === "palmistry" && <div className="ph-hero"><Hand lines={BASE} mounts={Object.keys(MOUNT_AT)} label="A palm with its five main lines and six mounts" /></div>}
      {groups.length > 2 && (
        <nav className="qt-jump" aria-label="On this page">
          {groups.map((g) => <a key={g.id} href={`#${g.id}`} className="qt-chip">{g.label}</a>)}
        </nav>
      )}
      {groups.map((g) => g.label ? (
        <section key={g.id} aria-labelledby={g.id} className="mt-10">
          <h2 id={g.id} className="qt-group-title">{g.label}</h2>
          <Cards tools={g.tools} />
        </section>
      ) : <div key={g.id} className="mt-8"><Cards tools={g.tools} /></div>)}

      {pages > 1 && (
        <nav aria-label="More tools of this kind" className="qt-pager">
          {at > 1 ? <Link href={pageHref(at - 1)} prefetch={false} rel="prev" className="qt-chip">Back</Link> : <span />}
          <span className="text-muted text-sm tabular-nums">Page {at} of {pages}</span>
          {at < pages ? <Link href={pageHref(at + 1)} prefetch={false} rel="next" className="qt-chip">More tools</Link> : <span />}
        </nav>
      )}
      {pages > 1 && (
        <ol className="qt-pages" aria-label="Pages">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <li key={n}>
              {n === at
                ? <span aria-current="page" className="qt-chip" data-here>{n}</span>
                : <Link href={pageHref(n)} prefetch={false} className="qt-chip">{n}</Link>}
            </li>
          ))}
        </ol>
      )}

      <section className="mt-14 border-t border-[var(--line)] pt-8" aria-labelledby="other-cats">
          <h2 id="other-cats" className="text-lg font-bold">Other categories</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {TOOL_CATEGORIES.filter((c) => c.id !== cat.id).map((c) => (
              <li key={c.id}><Link href={`/${c.id}`} prefetch={false} className="qt-chip">{c.label}</Link></li>
            ))}
          </ul>
      </section>
    </div>
  );
}
