// Loading placeholders shaped like the page that is about to appear, so a click feels answered at once (used by
// NavPending). They sit on the same layout classes as the real pages, so little moves when the page takes their place.
import { DayWait, RowsWait, S, SignDot, SkyWait, ToolWait } from "@/components/AstroSkeleton";
import { TOOL_CATEGORIES } from "@/lib/qubit-tools.js";
import "@/app/home.css"; // the home page may not have been open yet

const times = (n, draw) => Array.from({ length: n }, (_, i) => draw(i));

function HomeSkeleton() {
  return (
    <div data-bq-loading>
      <div className="aq-night">
        <div className="container-bq aq-hero">
          <div className="min-w-0">
            <S className="h-10 sm:h-14" /><S className="mt-3 h-10 w-3/5 sm:h-14" />
            <S className="mt-6 h-5 w-full max-w-lg" /><S className="mt-2 h-5 w-2/3 max-w-sm" />
            <S className="mt-7 h-14 !rounded-2xl sm:h-16" />
          </div>
          <div className="aq-wheel aq-wheel-wait"><SkyWait /></div>
        </div>
      </div>
      <div className="container-bq pt-10 sm:pt-12">
        <S className="my-1.5 h-7 w-72 max-w-full" />
        <DayWait />
        <S className="mt-14 h-7 w-64 max-w-full" />
        <div className="aq-signs">{times(12, (i) => <S key={i} className="grid h-24 place-items-center !rounded-[14px]"><SignDot i={i} /></S>)}</div>
      </div>
    </div>
  );
}

function KindSkeleton() {
  return (
    <div className="container-bq py-6 sm:py-8" data-bq-loading>
      <S className="my-1 h-4 w-44" />
      <S className="mt-5 h-9 w-80 max-w-full sm:h-10" />
      <S className="mt-4 h-4 max-w-3xl" /><S className="mt-2 h-4 w-2/3 max-w-xl" />
      <div className="mt-7 flex gap-2 overflow-hidden">{["w-24", "w-32", "w-28", "w-36", "w-24"].map((w, i) => <S key={i} className={`h-9 shrink-0 !rounded-full ${w}`} />)}</div>
      {[0, 8].map((from) => (
        <div key={from} className="mt-10">
          <S className="h-7 w-52" />
          <div className="qt-cards">{times(8, (i) => <div key={i} className="sky-card"><SignDot i={from + i} /><S className="h-4 flex-1" /></div>)}</div>
        </div>
      ))}
    </div>
  );
}

function ToolSkeleton() {
  return (
    <div className="container-bq max-w-6xl py-6 sm:py-8" data-bq-loading>
      <S className="my-1 h-4 w-48" />
      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <S className="h-14 w-14 shrink-0 !rounded-2xl" />
          <div className="min-w-0 flex-1"><S className="h-9 w-72 max-w-full" /><S className="mt-2 h-4 w-96 max-w-full" /></div>
        </div>
        <div className="flex gap-2">{[1, 2, 3].map((i) => <S key={i} className="h-10 w-20 !rounded-full" />)}</div>
      </div>
      <div className="qt-panel mt-6 sm:p-6"><ToolWait /></div>
      <S className="mt-14 h-6 w-56" />
      <div className="mt-4 max-w-2xl space-y-2.5">{["w-full", "w-11/12", "w-3/4"].map((w) => <S key={w} className={`h-4 ${w}`} />)}</div>
    </div>
  );
}

function AccountSkeleton() {
  return (
    <div className="container-bq qa-page" data-bq-loading>
      <S className="h-10 w-56" /><S className="mt-3 h-4 w-96 max-w-full" />
      <div className="mt-7"><RowsWait rows={7} /></div>
    </div>
  );
}

function LoginSkeleton() {
  return (
    <div className="container-bq qa-login" data-bq-loading>
      <div className="qa-form">
        <S className="h-11 w-11 !rounded-xl" /><S className="mt-5 h-9 w-56" />
        <div className="mt-6 grid gap-5">{times(4, (i) => <S key={i} className="h-12 !rounded-xl" />)}</div>
      </div>
      <div className="mx-auto hidden w-full max-w-md min-[960px]:block"><SkyWait /></div>
    </div>
  );
}

function TextSkeleton() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8" data-bq-loading>
      <S className="h-11 w-80 max-w-full" />
      {times(4, (i) => (
        <div key={i} className="mt-10"><S className="h-6 w-60 max-w-full" /><div className="mt-4 space-y-2.5">{["w-full", "w-11/12", "w-full", "w-2/3"].map((w, n) => <S key={n} className={`h-4 ${w}`} />)}</div></div>
      ))}
    </div>
  );
}

const PAGES = { home: HomeSkeleton, kind: KindSkeleton, tool: ToolSkeleton, account: AccountSkeleton, login: LoginSkeleton, text: TextSkeleton };
const OWN = { "": "home", history: "account", account: "account", login: "login", about: "text", admin: "text" };

/** Which skeleton fits a path: /panchang is a kind of tool, and any other single name is one tool. */
export function skeletonKind(path) {
  const [name, ...rest] = path.split("/").filter(Boolean);
  if (rest.length) return "text";
  return OWN[name || ""] || (TOOL_CATEGORIES.some((c) => c.id === name) ? "kind" : "tool");
}

export function SkeletonFor({ kind }) {
  const Page = PAGES[kind] || TextSkeleton;
  return <Page />;
}
