// The pieces every loading placeholder of AstroQubit is made of (styles: astro-skeleton.css). They have no state, so the
// server can draw them too. PageSkeletons.jsx puts them together into whole pages.
import { useId } from "react";
import "./astro-skeleton.css";

const TEXT = "\uFE0E"; // draw the sign as text, not as an emoji
const SIGNS = [..."♈♉♊♋♌♍♎♏♐♑♒♓"].map((g) => g + TEXT);
// Rounded, so the server and the browser write the same numbers.
const xy = (deg, r) => { const a = (deg * Math.PI) / 180; return [200 - r * Math.cos(a), 200 + r * Math.sin(a)].map((v) => Math.round(v * 100) / 100); };
const DIVIDERS = SIGNS.map((_, i) => [...xy(i * 30, 152), ...xy(i * 30, 190)]);
const PLANETS = [[108, 6, "#b9b4c7", 5], [117, 8, "#f2c879", 8], [126, 7, "#e2643d", 11], [135, 11, "#d9a066", 17], [144, 9, "#8fa8e0", 23]]; // distance, size, colour, seconds for one round

/** A grey bar or box with a band of light passing over it. */
export const S = ({ className = "", style, children }) => <div className={`skeleton rounded-lg ${className}`} style={style}>{children}</div>;

/** The home page's wheel while it waits: the signs light up in turn, planets go round, and the Moon passes its phases. */
export function SkyWait({ className = "" }) {
  const clip = `moon${useId().replace(/[^\w-]/g, "")}`;
  return (
    <svg viewBox="0 0 400 400" className={`sky ${className}`} aria-hidden="true">
      <clipPath id={clip}><circle cx="200" cy="200" r="46" /></clipPath>
      {[190, 152, 96].map((r) => <circle key={r} cx="200" cy="200" r={r} className="sky-line" />)}
      {DIVIDERS.map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className="sky-line" />)}
      {SIGNS.map((g, i) => { const [x, y] = xy(i * 30 + 15, 171); return <text key={g} x={x} y={y} className="sky-sign" style={{ "--i": i }}>{g}</text>; })}
      {PLANETS.map(([r, size, color, secs], i) => { const [cx, cy] = xy(i * 72 + 20, r); return <circle key={r} cx={cx} cy={cy} r={size} fill={color} className="sky-planet" style={{ "--s": `${secs}s` }} />; })}
      <g clipPath={`url(#${clip})`}><circle cx="200" cy="200" r="46" className="sky-lit" /><circle cx="200" cy="200" r="46" className="sky-dark" /></g>
    </svg>
  );
}

/** A small round place with a sign in it, where an icon will be. */
export const SignDot = ({ i = 0 }) => <span className="skeleton sky-dot" aria-hidden="true">{SIGNS[i % 12]}</span>;

/** A tool: a few things to fill in and a button, with the wheel where the answer comes. */
export function ToolWait() {
  return (
    <div role="status" className="sky-tool">
      <span className="sr-only">Loading the tool...</span>
      <div className="grid content-center gap-5" aria-hidden="true">
        {["w-28", "w-36"].map((w) => <div key={w}><S className={`h-4 ${w}`} /><S className="mt-2 h-11 !rounded-xl" /></div>)}
        <S className="h-11 w-40 !rounded-full" />
      </div>
      <SkyWait />
    </div>
  );
}

/** The visitor's place, the reading for their sign, and the twelve signs to pick from. */
export const MyDayWait = () => (
  <div className="aq-my" aria-hidden="true">
    <div className="aq-where"><S className="h-9 w-72 max-w-full !rounded-full" /></div>
    <div className="aq-read">
      <div className="flex items-center gap-4"><S className="h-14 w-14 shrink-0 !rounded-full" /><div className="flex-1"><S className="h-6 w-40" /><S className="mt-2 h-4 w-3/5" /></div></div>
      <div><S className="h-5 w-11/12" />{["w-3/4", "w-4/5", "w-2/3"].map((w) => <S key={w} className={`mt-3 h-4 ${w}`} />)}</div>
      <div className="aq-marks">{[1, 2, 3, 4].map((i) => <S key={i} className="h-3" />)}</div>
      <S className="h-5 w-56" />
    </div>
    <div className="aq-picks">{SIGNS.map((g) => <S key={g} className="grid h-11 place-items-center !rounded-xl text-xl">{g}</S>)}</div>
  </div>
);

/** Today's panchang: the Sun on its way from sunrise to sunset, and the five facts under it. */
export function DayWait() {
  return (
    <div aria-hidden="true">
      <div className="aq-day"><div className="skeleton sky-day"><i /></div><div className="aq-day-ends"><S className="h-4 w-24" /><S className="h-4 w-24" /></div></div>
      <div className="aq-facts">{[1, 2, 3, 4, 5].map((i) => <div key={i}><S className="h-3.5 w-20" /><S className="mt-2 h-5 w-4/5" /><S className="mt-2 h-3.5 w-3/5" /></div>)}</div>
    </div>
  );
}

/** One festival: its date and its name. */
export const FestivalWait = () => <li aria-hidden="true"><S className="h-12 w-[3.25rem] shrink-0" /><span className="min-w-0 flex-1"><S className="h-4 w-3/5" /><S className="mt-2 h-3.5 w-2/5" /></span></li>;

/** Saved calculations, one under another. */
export const RowsWait = ({ rows = 4 }) => (
  <div role="status" aria-label="Loading" className="sky-rows">
    {Array.from({ length: rows }, (_, i) => <div key={i}><SignDot i={i} /><div className="min-w-0 flex-1"><S className="h-4 w-2/5" /><S className="mt-2 h-3.5 w-3/5" /></div><S className="h-5 w-16" /></div>)}
  </div>
);
