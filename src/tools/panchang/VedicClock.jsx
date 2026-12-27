"use client";

import { useEffect, useMemo, useState } from "react";
import { Panel } from "../kit.jsx";
import { PlacePicker } from "../calendar/calendar-tools.jsx";
import { PLACES, defaultPlaceFor } from "@/lib/qubit/calendars.js";
import { clock, localParts } from "@/lib/qubit/ephem.js";
import { dayTimes } from "@/lib/qubit/panchang-day.js";
import { ghatiAt, muhurtas, praharAt } from "@/lib/qubit/day-parts.js";

// The day counted from sunrise in ghati, pal and vipal, running live. The place is shared with the panchang pages.
const KEY = "qt-place", two = (n) => String(n).padStart(2, "0");
const saved = () => {
  try { const p = JSON.parse(localStorage.getItem(KEY)); if (p && Number.isFinite(p.lat) && Number.isFinite(p.lon) && p.tz) return p; } catch { /* nothing kept */ }
  try { return defaultPlaceFor(Intl.DateTimeFormat().resolvedOptions().timeZone); } catch { return PLACES[0]; }
};
/** The day from sunrise to sunrise that holds this moment: before sunrise it is still yesterday's. */
function dayOf(now, at) {
  const p = localParts(now, at.tz), t = dayTimes({ y: p.y, m: p.m, d: p.d }, at);
  if (now >= t.rise) return t;
  const b = new Date(Date.UTC(p.y, p.m - 1, p.d - 1));
  return dayTimes({ y: b.getUTCFullYear(), m: b.getUTCMonth() + 1, d: b.getUTCDate() }, at);
}
const spot = (g, r) => { const a = (g / 60) * 2 * Math.PI; return [120 + r * Math.sin(a), 120 - r * Math.cos(a)].map((v) => Math.round(v * 100) / 100); };

export default function VedicClock() {
  const [at, setAt] = useState(PLACES[0]), [now, setNow] = useState(() => new Date());
  useEffect(() => { setAt(saved()); const t = setInterval(() => setNow(new Date()), 400); return () => clearInterval(t); }, []);
  const place = (p) => { setAt(p); try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* not kept */ } };
  const minute = Math.floor(now / 60000);
  const day = useMemo(() => { try { const t = dayOf(new Date(minute * 60000 + 59999), at); return { t, list: muhurtas(t) }; } catch (e) { return { error: String(e.message || e) }; } }, [minute, at]);
  const { t, list } = day, g = t && ghatiAt(now, t.rise), cur = t && (list.find((m) => now >= m.from && now < m.to) || list[0]), prahar = t && praharAt(now, t), hand = g && spot(g.ghati + g.pal / 60, 74), dusk = t && ((t.set - t.rise) / 1440000);
  return (
    <div className="grid gap-5">
      {!t ? <p className="card p-5 text-sm">{day.error} Pick another place.</p> : (
        <Panel title="Vedic time now" out>
          <div className="grid items-center gap-6 md:grid-cols-[15rem_minmax(0,1fr)]">
            <svg viewBox="0 0 240 240" className="mx-auto w-full max-w-60" role="img" aria-label={`${g.ghati} ghati and ${g.pal} pal after sunrise`}>
              <circle cx="120" cy="120" r="108" fill="color-mix(in srgb, var(--tool) 8%, var(--surface))" stroke="var(--line-strong)" strokeWidth="2" />
              <circle cx="120" cy="120" r="98" fill="none" stroke="#f0b429" strokeWidth="7" pathLength="60" strokeDasharray={`${dusk} ${60 - dusk}`} transform="rotate(-90 120 120)" />
              {Array.from({ length: 60 }, (_, i) => { const [x1, y1] = spot(i, 92), [x2, y2] = spot(i, i % 5 ? 88 : 83); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--muted)" strokeWidth={i % 5 ? 1 : 2} />; })}
              {Array.from({ length: 12 }, (_, i) => { const [x, y] = spot(i * 5, 71); return <text key={i} x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize="12" fill="var(--fg)">{i * 5}</text>; })}
              <line x1="120" y1="120" x2={hand[0]} y2={hand[1]} stroke="var(--tool)" strokeWidth="5" strokeLinecap="round" /><circle cx="120" cy="120" r="7" fill="var(--tool)" />
            </svg>
            <div>
              <p className="text-4xl font-extrabold tabular-nums" aria-hidden="true">{two(g.ghati)} : {two(g.pal)} : {two(g.vipal)}</p>
              <p className="text-muted mt-1 text-sm">ghati : pal : vipal since sunrise</p>
              <dl className="mt-4 grid gap-y-1.5 text-sm">{[["Clock time", clock(now, at.tz)], ["Sunrise", clock(t.rise, at.tz)], ["Sunset", clock(t.set, at.tz)], ["Muhurat", `${cur.name}, until ${clock(cur.to, at.tz)}`], ["Prahar", `${prahar.n} of 8: ${prahar.name}`]].map(([k, v]) => <div key={k} className="flex flex-wrap justify-between gap-x-4 border-b border-[var(--line)] pb-1.5 last:border-0"><dt className="text-muted">{k}</dt><dd className="font-semibold tabular-nums">{v}</dd></div>)}</dl>
            </div>
          </div>
        </Panel>
      )}
      <Panel title="Place"><PlacePicker place={at} onChange={place} /></Panel>
      <p className="text-muted text-xs leading-relaxed">One ghati is 24 minutes, one pal 24 seconds and one vipal 0.4 seconds. The gold arc is daylight. The count starts again at each sunrise, so it depends on your place.</p>
    </div>
  );
}
