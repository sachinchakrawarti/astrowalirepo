import Link from "next/link";
import Icon from "@/components/Icon";
import JsonLd from "@/components/site/JsonLd";
import Workbench from "@/components/site/Workbench";
import ReadingCards from "@/components/home/ReadingCards";
import { ComingUp, MyDay, SkyWheel, TodayStrip } from "@/components/home/Live";
import { catLook } from "@/components/site/look";
import { CAT_GROUPS } from "@/lib/qubit-tools-groups";
import { TOOL_CATEGORIES } from "@/lib/qubit-tools";
import { TOOL_TOTAL } from "@/lib/qubit-tools-count";
import { tally } from "@/lib/qubit-tools-tally";
import { anyTool } from "@/lib/qubit-tools-all";
import { siteSettings } from "@/lib/admin/site";
import { visitorPlace } from "@/lib/visitor-place";
import { homeJsonLd, qtUrl, shareMeta } from "@/lib/qubit-seo";
import { homeMeta } from "@/lib/qubit-seo/titles.js";
import "@/app/home.css";

const { title, description } = homeMeta(TOOL_TOTAL);
export const metadata = { title: { absolute: title }, description, alternates: { canonical: qtUrl() }, ...shareMeta(title, description, qtUrl()) };

// The home page answers before it asks: where the visitor is, today's horoscope for their sign, the sky as it is now and
// today's panchang for their place. Under that, what people come for as cards, then every kind of tool. The search is in the header.
export default async function Home() {
  const [{ off }, guess] = await Promise.all([siteSettings(), visitorPlace()]);
  const count = tally(TOOL_CATEGORIES, off, (id) => anyTool(id)?.cat || "");
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <section className="aq-night">
        <div className="container-bq aq-hero">
          <div className="min-w-0">
            <h1>Your horoscope and panchang today</h1>
            <MyDay guess={guess} />
          </div>
          <SkyWheel />
        </div>
      </section>

      <div className="container-bq pb-12 pt-10 sm:pb-14 sm:pt-12">
        <section aria-label="Today's panchang"><TodayStrip guess={guess} /></section>
      </div>

      <ReadingCards off={off} />

      <div className="container-bq pb-20">
        <Workbench />

        <div id="all-tools" className="aq-index">
          {CAT_GROUPS.map((g) => (
            <section key={g.id} aria-labelledby={`g-${g.id}`}>
              <h2 id={`g-${g.id}`} className="aq-h2">{g.label}</h2>
              <p className="text-muted mt-1 text-sm">{g.about}</p>
              <ul className="mt-3">
                {g.cats.map((c) => {
                  const l = catLook(c.id), n = count[c.id] || 0;
                  return (
                    <li key={c.id}>
                      <Link href={`/${c.id}`} prefetch={false} className="qt-row">
                        <span aria-hidden className="qt-cat-icon" style={{ "--tone": l.tone }}><Icon name={l.icon} size={18} /></span>
                        <span className="min-w-0 flex-1">{c.label}</span>
                        <span className="text-sm tabular-nums text-[var(--muted)]">{n}<span className="sr-only"> {n === 1 ? "tool" : "tools"}</span></span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        <section aria-labelledby="coming-h" className="pt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6"><h2 id="coming-h" className="aq-h2">Festivals coming up</h2><Link href="/festival-dates" prefetch={false} className="qt-link inline-flex min-h-10 items-center">Every festival, year by year</Link></div>
          <ComingUp />
        </section>
      </div>
    </>
  );
}
