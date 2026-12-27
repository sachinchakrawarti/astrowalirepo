"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import Icon from "@/components/Icon";
import AppMenu from "@/components/AppMenu";
import AccountButton from "@/components/account/AccountButton";
import PrefsMenu from "@/components/layout/PrefsMenu";
import ToolSearch from "@/components/site/ToolSearch";
import { catLook } from "@/components/site/look";
import { useSite } from "@/components/site/site-context";
import { BrandMark } from "@/components/Logo";
import { countIn } from "@/lib/qubit-tools-tally.js";
import { CAT_GROUPS as groups, MORE_GROUPS, NAV_KINDS } from "@/lib/qubit-tools-groups.js";
import { useHere } from "@/components/site/use-section";

// The site's header: two rows. The first has the logo with the app menu, the search, the look and the account. The second
// has the main kinds as plain links, on every screen, and the rest under More.
// --qt-nav-h in astroqubit.css is the height of both. On narrow screens a Menu button opens every kind in a drawer. Search opens over the
// page.
// The background is solid on purpose: a backdrop filter would trap the fixed preferences drawer.

/** A native modal dialog: the browser keeps the focus inside, closes it on Escape and gives the focus back. */
function Sheet({ open, onClose, label, className, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) { d.showModal(); document.documentElement.style.overflow = "hidden"; }
    if (!open && d.open) d.close();
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);
  return (
    <dialog ref={ref} aria-label={label} onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose(); }} className={className}>
      {open && children}
    </dialog>
  );
}

export default function SiteHeader({ mainHref, prefs }) {
  const pathname = usePathname() || "";
  const query = useSearchParams()?.toString() || "";
  const { cat: hereCat, group: hereGroup, atHome } = useHere();
  const [apps, setApps] = useState(false);
  const [more, setMore] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [finding, setFinding] = useState(false);
  const headerRef = useRef(null);
  const appBox = useRef(null);
  const row = useRef(null); // the links of the second row, which slide sideways on a phone
  useEffect(() => { setMore(false); setDrawer(false); setFinding(false); setApps(false); }, [pathname, query]);

  // Scrolling down slides the header out of the way; any scroll back up brings it back. It stays put near the top,
  // while a menu is open, and while something in it has the focus.
  const [hidden, setHidden] = useState(false);
  const holdOpen = apps || more || drawer || finding;
  useEffect(() => {
    let last = window.scrollY, travel = 0, frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY, d = y - last;
      last = y;
      if (y < 120 || holdOpen || headerRef.current?.contains(document.activeElement)) { travel = 0; setHidden(false); return; }
      travel = Math.sign(d) === Math.sign(travel) ? travel + d : d; // distance moved in one direction
      if (travel > 24) setHidden(true);
      else if (travel < -12) setHidden(false);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); if (frame) cancelAnimationFrame(frame); };
  }, [holdOpen]);
  useEffect(() => { if (holdOpen) setHidden(false); }, [holdOpen]);
  // Sticky asides read this to move up into the space the header leaves.
  useEffect(() => {
    document.documentElement.classList.toggle("qt-nav-hidden", hidden);
    return () => document.documentElement.classList.remove("qt-nav-hidden");
  }, [hidden]);

  // A panel closes on a click elsewhere, on Escape (the focus goes back to its button) and when the focus moves on.
  useEffect(() => {
    if (!apps && !more) return undefined;
    const away = (e) => {
      if (apps && !appBox.current?.contains(e.target)) setApps(false);
      if (more && !e.target.closest?.("[data-qt-menu]")) setMore(false);
    };
    const esc = (e) => {
      if (e.key !== "Escape") return;
      if (more) document.getElementById("qt-more")?.focus();
      setApps(false); setMore(false);
    };
    document.addEventListener("mousedown", away);
    document.addEventListener("touchstart", away);
    document.addEventListener("focusin", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", away); document.removeEventListener("touchstart", away); document.removeEventListener("focusin", away); document.removeEventListener("keydown", esc); };
  }, [apps, more]);
  // "/" opens the search anywhere.
  useEffect(() => {
    const keys = (e) => {
      const typing = /^(input|textarea|select)$/i.test(e.target.tagName) || e.target.isContentEditable;
      if (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey) { e.preventDefault(); setFinding(true); }
    };
    document.addEventListener("keydown", keys);
    return () => document.removeEventListener("keydown", keys);
  }, []);

  const { offIn } = useSite();
  const total = (id) => countIn(id) - (offIn[id] || 0);
  const last = pathname.split("/").filter(Boolean).at(-1);
  const inMore = MORE_GROUPS.some((g) => g.cats.some((c) => c.id === hereCat));
  // On a phone, bring the link of this page into sight. Only the row itself moves, never the page.
  useEffect(() => {
    const box = row.current, here = box?.querySelector("[aria-current]");
    if (here) box.scrollLeft = here.offsetLeft - (box.clientWidth - here.offsetWidth) / 2;
  }, [hereCat, atHome]);
  const round = "grid h-11 w-11 shrink-0 place-items-center rounded-full text-[var(--fg)] hover:bg-[var(--surface-2)]";

  return (
    <header ref={headerRef} onFocusCapture={() => setHidden(false)}
      className={`qt-nav sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--bg)] ${hidden ? "qt-nav-off" : ""}`}>
      <div className="container-bq flex h-16 items-center gap-1 sm:gap-2">
        <button type="button" onClick={() => setDrawer(true)} aria-haspopup="dialog" aria-label="Menu" className={`${round} -ms-2.5 lg:hidden`}><Icon name="menu" size={22} /></button>
        <div ref={appBox} className="relative flex shrink-0 items-center">
          <Link href="/" prefetch={false} aria-label="AstroQubit home" className="flex h-11 items-center gap-1.5 text-base font-bold tracking-tight text-[var(--fg)] min-[380px]:gap-2.5 min-[380px]:text-lg">
            <BrandMark app="astroqubit" size={32} />
            <span className="whitespace-nowrap max-[345px]:hidden">AstroQubit</span>
          </Link>
          <button type="button" onClick={() => setApps((o) => !o)} aria-expanded={apps} aria-label="Switch between BookQubit and its other apps"
            className="grid h-11 w-8 place-items-center rounded-full text-[var(--muted)] hover:text-[var(--fg)]">
            <Icon name="chevronDown" size={14} className={`transition-transform ${apps ? "rotate-180" : ""}`} />
          </button>
          {apps && <AppMenu current="astroqubit" onClose={() => setApps(false)} className="animate-pop top-[calc(100%+10px)]" hrefs={{ books: mainHref, astroqubit: "/" }} />}
        </div>

        <div className="ms-auto flex shrink-0 items-center gap-1">
          <button type="button" onClick={() => setFinding(true)} aria-haspopup="dialog" aria-label="Search tools" title="Search ( / )" className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--surface-2)]`}><Icon name="search" size={18} /></button>
          {prefs && <PrefsMenu lang="en" theme={prefs.theme} themes={prefs.themes} appPath="/astroqubit" />}
          <AccountButton />
        </div>
      </div>

      <div className="border-t border-[var(--line)]">
        <div className="container-bq flex h-11 items-stretch gap-3 sm:gap-6">
          <nav ref={row} aria-label="Main sections" className="qt-row2">
            <Link href="/" prefetch={false} aria-current={atHome ? "page" : undefined} className="qt-tab"><Icon name="home" size={16} />Home</Link>
            {NAV_KINDS.map(([id, label]) => <Link key={id} href={`/${id}`} prefetch={false} aria-current={hereCat === id ? (last === id ? "page" : "true") : undefined} className="qt-tab">{label}</Link>)}
          </nav>
          <button id="qt-more" data-qt-menu type="button" onClick={() => { setApps(false); setMore(!more); }}
            aria-expanded={more} aria-controls={more ? "qt-more-panel" : undefined} data-here={(!more && inMore) || undefined} className="qt-tab shrink-0">
            More<Icon name="chevronDown" size={14} className={`transition-transform ${more ? "rotate-180" : ""}`} />
          </button>
        </div>
      </div>

      {more && (
        <div id="qt-more-panel" data-qt-menu role="region" aria-label="More kinds of tool" className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--qt-nav-h)-1rem)] overflow-y-auto overscroll-contain border-b border-[var(--line)] bg-[var(--bg)] shadow-2xl">
          <div className="container-bq grid gap-x-6 gap-y-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
            {MORE_GROUPS.map((g) => (
              <section key={g.id} aria-labelledby={`more-${g.id}`} className="min-w-0">
                <p id={`more-${g.id}`} className="px-2 text-sm font-bold text-[var(--muted)]">{g.label}</p>
                <ul className="mt-1">
                  {g.cats.map((c) => {
                    const l = catLook(c.id);
                    return (
                      <li key={c.id}>
                        <Link href={`/${c.id}`} prefetch={false} aria-current={hereCat === c.id ? "page" : undefined} className="qt-row">
                          <span aria-hidden className="qt-cat-icon" style={{ "--tone": l.tone }}><Icon name={l.icon} size={18} /></span>
                          <span className="min-w-0 flex-1">{c.label}</span><span className="text-sm tabular-nums text-[var(--muted)]">{total(c.id)}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </div>
      )}

      <Sheet open={drawer} onClose={() => setDrawer(false)} label="Menu" className="qt-drawer">
        <div className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-[var(--line)] bg-[var(--bg)] ps-5 pe-3">
          <p className="text-lg font-bold">AstroQubit</p>
          <button type="button" onClick={() => setDrawer(false)} aria-label="Close menu" className={round}><Icon name="x" size={20} /></button>
        </div>
        <nav aria-label="Kinds of tool" className="px-3 pb-10 pt-2">
          {groups.map((g) => (
            <details key={g.id} name="qt-drawer" open={g.id === (hereGroup || groups[0]?.id)} className="qt-fold">
              <summary>{g.label}<Icon name="chevronDown" size={18} /></summary>
              <ul className="pb-3">
                {g.cats.map((c) => {
                  const l = catLook(c.id);
                  return (
                    <li key={c.id}>
                      <Link href={`/${c.id}`} prefetch={false} aria-current={hereCat === c.id ? "page" : undefined} onClick={() => setDrawer(false)} className="qt-row">
                        <span aria-hidden className="qt-cat-icon" style={{ "--tone": l.tone }}><Icon name={l.icon} size={18} /></span>
                        <span className="min-w-0 flex-1">{c.label}</span><span className="text-sm tabular-nums text-[var(--muted)]">{total(c.id)}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </details>
          ))}
          <ul className="pt-4">{[["/history", "clock", "History"], ["/about", "info", "About"]].map(([href, icon, label]) => <li key={href}><Link href={href} prefetch={false} onClick={() => setDrawer(false)} className="qt-row"><Icon name={icon} size={18} className="mx-2" />{label}</Link></li>)}</ul>
        </nav>
      </Sheet>

      <Sheet open={finding} onClose={() => setFinding(false)} label="Search tools" className="qt-finder">
        <ToolSearch size="hero" onPick={() => setFinding(false)} focus />
      </Sheet>
    </header>
  );
}
