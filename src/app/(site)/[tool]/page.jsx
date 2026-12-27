import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import ToolRunner from "@/tools/ToolRunner";
import CopyLink from "@/components/site/CopyLink";
import ExampleButton from "@/components/site/ExampleButton";
import FavButtons from "@/components/fav/FavButtons";
import { RecordRecent } from "@/components/site/Workbench";
import RecordHistory from "@/components/account/RecordHistory";
import CalcGate from "@/components/site/CalcGate";
import AnswerLoader from "@/tools/shared/loader/AnswerLoader";
import { isCalculator, sceneOf, wordsOf } from "@/lib/qubit/loader-scene.js";
import { verbOf } from "@/lib/qubit/verb.js";
import ShareResult, { SharedNote } from "@/components/account/ShareResult";
import { allToolsIn, anyTool } from "@/lib/qubit-tools-all";
import ToolCard from "@/components/site/ToolCard";
import CategoryView from "@/components/site/CategoryView";
import JsonLd from "@/components/site/JsonLd";
import { siteSettings } from "@/lib/admin/site";
import { categoryById, pageTitle, qtUrl, shareMeta, toolJsonLd, toolSeo } from "@/lib/qubit-seo";
import { CAT_META, toolDescription, toolTitle } from "@/lib/qubit-seo/titles.js";

// /<tool> is one tool; /<kind>, such as /panchang, is every tool of that kind.
export async function generateMetadata({ params, searchParams }) {
  const { tool } = await params;
  const cat = categoryById(tool);
  if (cat) {
    // A kind with more tools than fit on one page shows the rest at ?page=2 and on. Each of those is its own address,
    // with its own number in the title, so no two pages of a kind look the same thing to a search engine.
    const n = pageNumber((await searchParams)?.page);
    const where = n > 1 ? `/${cat.id}?page=${n}` : `/${cat.id}`;
    const name = CAT_META[cat.id]?.title || `Free ${cat.label} tools`;
    const title = pageTitle(n > 1 ? `${name.split(":")[0]} (page ${n})` : name);
    const description = CAT_META[cat.id]?.description || `${cat.about}. Free to use.`;
    return { title: { absolute: title }, description, alternates: { canonical: qtUrl(where) }, ...shareMeta(title, description, qtUrl(where)) };
  }
  const t = anyTool(tool);
  if (!t) return {};
  if ((await siteSettings()).off.includes(t.id)) return { title: { absolute: pageTitle(t.name) }, robots: { index: false, follow: true } };
  const title = pageTitle(toolTitle(t));
  const description = toolDescription(t, toolSeo(t).steps);
  return { title: { absolute: title }, description, alternates: { canonical: qtUrl(`/${t.id}`) }, ...shareMeta(title, description, qtUrl(`/${t.id}`)) };
}

/** ?page=3 -> 3. Anything else, including a missing or silly value, is the first page. */
const pageNumber = (v) => Math.max(1, Math.floor(Number(Array.isArray(v) ? v[0] : v)) || 1);

// While the owner has paused the tools, the page stays as it is and only the tool itself is replaced by this.
const Paused = ({ text }) => (
  <div className="py-10 text-center">
    <Icon name="clock" size={30} className="text-[var(--qt-accent)]" />
    <p className="mt-3 text-xl font-bold">Back soon</p>
    <p className="text-muted mx-auto mt-1 max-w-md">{text || "We are doing some maintenance. Please try again in a little while."}</p>
  </div>
);

const TurnedOff = ({ t, cat }) => (
  <div className="container-bq py-20 text-center sm:py-28">
    <h1 className="text-3xl font-extrabold tracking-tight">{t.name} is switched off for now</h1>
    <p className="text-muted mt-2">{cat ? `The other ${cat.label} tools are still here.` : "The other tools are still here."}</p>
    <Link href={cat ? `/${cat.id}` : "/"} prefetch={false} className="qt-chip mt-6">{cat ? `See ${cat.label}` : "See all tools"}</Link>
  </div>
);

// One tool: where it sits, its name and what it does, the tool itself in a panel, then common questions and the other
// tools of the same kind.
export default async function ToolPage({ params, searchParams }) {
  const { tool } = await params;
  const kind = categoryById(tool);
  if (kind) return <CategoryView cat={kind} page={pageNumber((await searchParams)?.page)} />;
  const t = anyTool(tool);
  if (!t) notFound();
  const seo = toolSeo(t);
  const cat = categoryById(t.cat);
  const { off, maintenance } = await siteSettings(), isOn = (x) => !off.includes(x.id);
  if (!isOn(t)) return <TurnedOff t={t} cat={cat} />;
  const inKind = allToolsIn(t.cat).filter(isOn);
  // The tools listed next to this one: the ones that follow it in its own group first, so each page leads to different tools.
  const at = inKind.indexOf(t);
  const round = [...inKind.slice(at + 1), ...inKind.slice(0, at)];
  const sameKind = [...round.filter((x) => x.sub === t.sub), ...round.filter((x) => x.sub !== t.sub)];
  const faq = [
    ...seo.faq,
    ["Do I need an account?", "No. Open the page and start. There's nothing to install, and you can use it as often as you like."],
    ["Does it work on my phone?", "Yes. It runs in any up-to-date browser on a phone, tablet or computer."],
  ];
  return (
    <div className="container-bq max-w-6xl py-6 sm:py-8">
      {!maintenance.on && <RecordRecent id={t.id} />}
      {!maintenance.on && <RecordHistory key={t.id} id={t.id} name={t.name} cat={t.cat} />}
      {!maintenance.on && isCalculator(t) && <CalcGate key={`gate-${t.id}`} verb={verbOf(t)} />}
      {!maintenance.on && isCalculator(t) && <AnswerLoader key={`loader-${t.id}`} scene={sceneOf(t)} words={wordsOf(t.name)} />}
      <JsonLd data={toolJsonLd(t, faq)} />
      <nav aria-label="Breadcrumb" className="text-muted flex items-center gap-1 text-sm">
        <Link href="/" prefetch={false} className="qt-link">AstroQubit</Link>
        {cat && <><Icon name="chevronRight" size={14} /><Link href={`/${cat.id}`} prefetch={false} className="qt-link">{cat.label}</Link></>}
      </nav>

      <header className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <span aria-hidden className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white shadow-md" style={{ background: t.tone }}><Icon name={t.icon} size={28} /></span>
          <div className="min-w-0">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t.name}</h1>
            <p className="text-muted mt-1">{t.about}</p>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {!maintenance.on && !t.kit && <ExampleButton key={t.id} id={t.id} />}
          {/* Pins are shared with BookQubit and QubitTools, which know a tool by this address; QubitTools sends it on to here. */}
          <FavButtons item={{ kind: "tool", href: `/qubittools/${t.id}`, title: t.name }} only="save" labels={{ on: "Pinned", off: "Pin" }} />
          <CopyLink />
          {!maintenance.on && <ShareResult key={`share-${t.id}`} id={t.id} name={t.name} />}
        </div>
      </header>

      {!maintenance.on && <SharedNote key={`shared-${t.id}`} id={t.id} />}
      <div className="qt-panel mt-6 sm:p-6" data-tool-cat={t.cat}>{maintenance.on ? <Paused text={maintenance.text} /> : <ToolRunner id={t.id} tone={t.tone} kit={t.kit} p={t.p} />}</div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <section aria-labelledby="faq-h" className="max-w-2xl">
          {seo.answer && (
            <section aria-labelledby="answer-h" className="mb-12">
              <h2 id="answer-h" className="text-xl font-extrabold tracking-tight">Quick answer</h2>
              <p className="mt-3 leading-relaxed">{seo.answer}</p>
            </section>
          )}
          <section aria-labelledby="how-h" className="mb-12">
            <h2 id="how-h" className="text-xl font-extrabold tracking-tight">How to use {t.name}</h2>
            <ol className="mt-4 grid gap-3">
              {seo.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-3">
                  <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-bold text-white" style={{ background: t.tone }}>{i + 1}</span>
                  <span className="pt-0.5 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </section>
          <h2 id="faq-h" className="text-xl font-extrabold tracking-tight">Common questions</h2>
          <div className="mt-2">
            {faq.map(([q, a]) => (
              <details key={q} className="qt-faq">
                <summary>{q}<Icon name="plus" size={18} className="qt-faq-mark" /></summary>
                <p className="text-muted pb-4 leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </section>
        {sameKind.length > 0 && (
          <aside aria-labelledby="more-h" className="qt-under-nav lg:sticky lg:top-[calc(var(--qt-nav-h)+1rem)] lg:self-start">
            <div className="flex items-baseline justify-between gap-3">
              <h2 id="more-h" className="text-xl font-extrabold tracking-tight">{cat ? `More in ${cat.label}` : "More tools"}</h2>
              {sameKind.length > 6 && cat && <Link href={`/${cat.id}`} prefetch={false} className="qt-link shrink-0 text-sm">All {allToolsIn(t.cat).filter(isOn).length}</Link>}
            </div>
            <ul className="mt-3 grid gap-1.5">
              {sameKind.slice(0, 6).map((r) => (
                <li key={r.id}>
                  <Link href={`/${r.id}`} prefetch={false} className="qt-row">
                    <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white" style={{ background: r.tone }}><Icon name={r.icon} size={17} /></span>
                    <span className="min-w-0"><span className="block truncate text-sm font-semibold">{r.name}</span><span className="text-muted block truncate text-xs">{r.about}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </div>
  );
}
