import { Suspense } from "react";
import { cookies, headers } from "next/headers";
import SiteHeader from "@/components/section/SiteHeader";
import SiteFooter from "@/components/section/SiteFooter";
import SiteNotice from "@/components/section/SiteNotice";
import BackToTop from "@/customization/widgets/BackToTop";
import SiteProvider from "@/components/site/site-context";
import { getTheme, THEMES } from "@/lib/theme";
import { forBrowser, noteId, siteSettings } from "@/lib/admin/site";
import { BQ_HOME } from "@/lib/bookqubit";


// The frame of every page: the owner's announcement, the header, the page and the footer.
export default async function Shell({ children }) {
  const [site, theme, jar] = await Promise.all([siteSettings(), getTheme(), cookies(), headers()]);
  const note = site.announcement, seen = jar.get("qt_note")?.value;
  return (
    <SiteProvider value={forBrowser(site)}>
      <a href="#main-content" className="skip-link">Skip to content</a>
      {note.on && seen !== noteId(note) && <SiteNotice key={noteId(note)} note={note} id={noteId(note)} />}
      <Suspense fallback={<div className="h-[var(--qt-nav-h)] border-b border-[var(--line)]" />}>
        <SiteHeader mainHref={BQ_HOME} prefs={{ theme, themes: THEMES }} />
      </Suspense>
      <main id="main-content" className="min-w-0 flex-1">{children}</main>
      <SiteFooter mainHref={BQ_HOME} site={site} />
      <BackToTop app="astroqubit" />
    </SiteProvider>
  );
}
