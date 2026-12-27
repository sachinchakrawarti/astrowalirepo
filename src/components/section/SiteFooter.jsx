import Link from "next/link";
import { BrandMark } from "@/components/Logo";
import { CAT_GROUPS } from "@/lib/qubit-tools-groups";
import { anyTool } from "@/lib/qubit-tools-all";
import { TOOL_TOTAL } from "@/lib/qubit-tools-count";

// The footer: who we are, the tools people open most, every kind of tool under its group, and the pages about the site.
export default function SiteFooter({ mainHref, site }) {
  const popular = site.popular.filter((id) => !site.off.includes(id)).map(anyTool).filter(Boolean);
  const heading = "mb-3 text-sm font-bold text-[var(--fg)]", link = "text-sm text-[var(--muted)] hover:text-[var(--fg)]";
  const List = ({ id, label, items }) => (
    <nav aria-labelledby={id}>
      <h2 id={id} className={heading}>{label}</h2>
      <ul className="grid gap-2">{items.map(([href, name]) => <li key={href}>{href.startsWith("/") ? <Link href={href} prefetch={false} className={link}>{name}</Link> : <a href={href} className={link}>{name}</a>}</li>)}</ul>
    </nav>
  );
  return (
    <footer className="mt-auto border-t border-[var(--line)] bg-[var(--surface)]">
      <div className="container-bq py-12">
        <div className="flex flex-wrap items-start justify-between gap-x-12 gap-y-6">
          <div className="max-w-md">
            <Link href="/" prefetch={false} className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[var(--fg)]"><BrandMark app="astroqubit" size={34} />AstroQubit</Link>
            <p className="mt-3 text-sm text-[var(--muted)]">{(TOOL_TOTAL - site.off.length).toLocaleString("en-US")} tools for the sky, the calendar and the traditions built on them. Readings are for reflection and fun, not advice.</p>
          </div>
          <p className="hidden items-center gap-2 text-sm text-[var(--muted)] md:flex">Press <kbd className="rounded-md border border-[var(--line-strong)] bg-[var(--bg)] px-1.5 text-xs text-[var(--fg)]">/</kbd> on any page to search.</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
          <List id="ft-popular" label="Popular" items={popular.map((t) => [`/${t.id}`, t.name])} />
          {CAT_GROUPS.map((g) => <List key={g.id} id={`ft-${g.id}`} label={g.label} items={g.cats.map((c) => [`/${c.id}`, c.label])} />)}
          <List id="ft-about" label="AstroQubit" items={[["/about", "About"], ["/history", "Your history"], ["https://qubittools.bookqubit.com", "QubitTools"], [mainHref, "BookQubit"]]} />
        </div>
      </div>
      <div className="border-t border-[var(--line)]">
        {/* On a desktop the back-to-top button sits at the bottom left: keep the line clear of it. */}
        <p className="container-bq py-5 text-sm text-[var(--muted)] lg:!ps-24">© {new Date().getFullYear()} AstroQubit. Part of the BookQubit family.</p>
      </div>
    </footer>
  );
}
