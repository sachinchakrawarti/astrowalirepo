import Link from "next/link";
import { TOOL_TOTAL } from "@/lib/qubit-tools-count";
import { CAT_GROUPS } from "@/lib/qubit-tools-groups";
import { countIn } from "@/lib/qubit-tools-tally";
import { qtUrl, shareMeta } from "@/lib/qubit-seo";
import { ABOUT_META } from "@/lib/qubit-seo/titles.js";
import "@/components/about/about.css";

export const metadata = { title: { absolute: ABOUT_META.title }, description: ABOUT_META.description, alternates: { canonical: qtUrl("/about") }, ...shareMeta(ABOUT_META.title, ABOUT_META.description, qtUrl("/about")) };

// The About page says how the numbers are worked out, then lists what there is, group by group.
export default function About() {
  return (
    <div className="ab" style={{ "--ab": "var(--qt-accent)" }}>
      <h1>About AstroQubit</h1>
      <p className="mt-3 text-lg">{TOOL_TOTAL.toLocaleString("en-US")} tools for reading the sky, the calendar and the old traditions built on them. No account needed.</p>

      <h2 className="mt-10 text-xl font-bold tracking-tight">How the charts and dates are worked out</h2>
      <p className="mt-2 leading-relaxed">The positions of the Sun, the Moon and the planets come from an astronomy library that runs in your own browser. Tithis, nakshatras, transits, eclipses and prayer times are all worked out from those positions for the place you choose. Vedic tools use the Lahiri ayanamsa unless a page says otherwise.</p>
      <p className="mt-3 leading-relaxed">A printed panchang can differ by a minute or two, and festivals can be kept a day apart from one community to the next. When it matters, ask your own temple, mosque or church.</p>

      <h2 className="mt-10 text-xl font-bold tracking-tight">What the readings are, and are not</h2>
      <p className="mt-2 leading-relaxed">The positions are astronomy. What they are said to mean is tradition, offered here for reflection and fun. Please do not base health, money or legal decisions on a chart, a card or a number.</p>

      <h2 className="mt-10 text-xl font-bold tracking-tight">Your birth details</h2>
      <p className="mt-2 leading-relaxed">Dates, times and places you type are used on your own device. If you sign in, calculations you make are saved to your <Link href="/history" prefetch={false} className="qt-link">history</Link>, where you can delete them.</p>

      {CAT_GROUPS.map((g) => (
        <section key={g.id}>
          <h2 className="mt-10 text-xl font-bold tracking-tight">{g.label}</h2>
          <p className="mt-1 text-[var(--muted)]">{g.about}.</p>
          <div className="overflow-x-auto">
            <table className="ab-sheet">
              <thead><tr><th scope="col">Kind</th><th scope="col">Tools</th><th scope="col">What it is for</th></tr></thead>
              <tbody>
                {g.cats.map(({ id, label, about }) => (
                  <tr key={id}><th scope="row"><Link href={`/${id}`} prefetch={false} className="underline">{label}</Link></th><td className="n">{countIn(id)}</td><td>{about}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
      <Link href="/" prefetch={false} className="ab-go">Back to the sky today</Link>
    </div>
  );
}
