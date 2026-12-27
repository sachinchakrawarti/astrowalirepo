"use client";

// Today's panchang for the visitor's place, in one look: the day from sunrise to sunset as a line with the time to avoid
// and the good time marked on it, and the five facts people check first. The place is shared with the panchang pages.
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { PlacePicker } from "../../tools/calendar/calendar-tools.jsx";
import { PLACES, defaultPlaceFor } from "@/lib/qubit/calendars.js";
import { clock, localParts, when } from "@/lib/qubit/ephem.js";
import { WEEKDAY, panchangDay } from "@/lib/qubit/panchang-day.js";

const KEY = "qt-place", MONTHS = "January February March April May June July August September October November December".split(" ");
const saved = () => {
  try { const p = JSON.parse(localStorage.getItem(KEY)); if (p && Number.isFinite(p.lat) && Number.isFinite(p.lon) && p.tz) return p; } catch { /* nothing kept */ }
  try { return defaultPlaceFor(Intl.DateTimeFormat().resolvedOptions().timeZone); } catch { return PLACES[0]; }
};

export default function TodayStrip() {
  const [at, setAt] = useState(saved), [now, setNow] = useState(() => new Date()), [picking, setPicking] = useState(false);
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(t); }, []);
  const place = (p) => { setAt(p); try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* not kept */ } };
  const tz = at.tz, lp = localParts(now, tz), day = `${lp.y}-${lp.m}-${lp.d}`;
  const p = useMemo(() => { const [y, m, d] = day.split("-").map(Number); try { return panchangDay({ y, m, d }, at); } catch { return null; } }, [day, at]);
  const name = (at.name || "your place").split(",")[0];
  const cur = (list) => list.find((s) => now >= s.from && now < s.to) || list[0];
  const until = (s) => `until ${when(s.to, tz).replace(/^(\d+ \w+) \d{4}, /, (all, d) => (d === `${lp.d} ${MONTHS[lp.m - 1].slice(0, 3)}` ? "" : `${d}, `))}`;
  const pct = (t) => Math.min(100, Math.max(0, ((t - p.rise) / (p.set - p.rise)) * 100));
  const up = p && now >= p.rise && now <= p.set;
  // Near the poles there are days without a sunrise, so there is no such day to draw.
  if (!p || !p.rise || !p.set) return <div><p className="text-muted">The Sun does not rise and set in {name} today, so there is no panchang to show. Pick another place.</p><div className="mt-4 max-w-xl"><PlacePicker place={at} onChange={place} /></div></div>;
  const tithi = cur(p.tithi), nak = cur(p.nakshatra), chog = p.choghadiya.find((s) => now >= s.from && now < s.to);
  const marks = [["Rahu Kaal", p.rahu, "bad"], ...(p.wd === 3 ? [] : [["Abhijit", p.abhijit, "good"]])];
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 id="today-h" className="aq-h2">{WEEKDAY[p.wd]}, {lp.d} {MONTHS[lp.m - 1]} in {name}</h2>
        <button type="button" className="qt-link min-h-10" aria-expanded={picking} onClick={() => setPicking(!picking)}>{picking ? "Done" : "Change place"}</button>
      </div>
      {picking && <div className="mt-3 max-w-xl"><PlacePicker place={at} onChange={place} /></div>}
      <div className="aq-day" role="img" aria-label={`Sunrise ${clock(p.rise, tz)}, sunset ${clock(p.set, tz)}. ${marks.map(([l, r]) => `${l} ${clock(r.from, tz)} to ${clock(r.to, tz)}`).join(". ")}.`}>
        <div className="aq-day-line">
          {marks.map(([l, r, kind]) => <span key={l} data-kind={kind} data-last={pct(r.to) > 99.5 || undefined} style={{ left: `${pct(r.from)}%`, width: `${pct(r.to) - pct(r.from)}%` }} />)}
          {up && <i style={{ left: `${pct(now)}%` }} />}
        </div>
        <div className="aq-day-ends"><span>Sunrise {clock(p.rise, tz)}</span><span>Sunset {clock(p.set, tz)}</span></div>
      </div>
      <dl className="aq-facts">
        <div><dt>Tithi</dt><dd>{tithi.full}<small>{until(tithi)}</small></dd></div>
        <div><dt>Nakshatra</dt><dd>{nak.name}<small>{until(nak)}</small></dd></div>
        <div data-kind="bad"><dt>Rahu Kaal</dt><dd>{clock(p.rahu.from, tz)} to {clock(p.rahu.to, tz)}<small>{now < p.rahu.from ? "still to come" : now < p.rahu.to ? "on now" : "over for today"}</small></dd></div>
        <div data-kind="good"><dt>Abhijit Muhurat</dt><dd>{p.wd === 3 ? "Not used" : `${clock(p.abhijit.from, tz)} to ${clock(p.abhijit.to, tz)}`}<small>{p.wd === 3 ? "on Wednesdays" : "good for most work"}</small></dd></div>
        <div><dt>Choghadiya</dt><dd>{chog ? chog.name : "Before sunrise"}<small>{chog ? until(chog) : `starts at ${clock(p.rise, tz)}`}</small></dd></div>
      </dl>
      <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
        <Link href="/vedic-panchang" prefetch={false} className="qt-link inline-flex min-h-10 items-center">Full panchang</Link>
        <Link href="/choghadiya-calculator" prefetch={false} className="qt-link inline-flex min-h-10 items-center">Choghadiya for the day</Link>
        <Link href="/monthly-panchang" prefetch={false} className="qt-link inline-flex min-h-10 items-center">The whole month</Link>
      </p>
    </div>
  );
}
