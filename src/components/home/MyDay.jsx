"use client";

// The top of the home page: where the visitor is, and today's horoscope for their sign. The sign is kept where the
// horoscope pages look for it, so they open on the same one.
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import { AREAS, SIGN_LABEL, horoscope } from "@/lib/qubit/horoscope.js";
import { SIGN_NAMES, localParts, lon, signOf } from "@/lib/qubit/ephem.js";
import { WEEKDAY } from "@/lib/qubit/panchang-day.js";
import { locate, usePlace } from "./use-place.js";

const KEY = "qt-sign", GLYPH = [..."♈♉♊♋♌♍♎♏♐♑♒♓"].map((g) => `${g}\uFE0E`), MONTHS = "January February March April May June July August September October November December".split(" ");
const saved = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); return s && s.sign >= 0 && s.sign < 12 ? { sign: s.sign, z: s.z === "v" ? "v" : "w" } : null; } catch { return null; } };
const HOW = { network: "Estimated from your connection", zone: "Estimated from your time zone", device: "From your device", picked: "" };

export default function MyDay({ guess }) {
  const { at, how, busy, error } = usePlace(guess), [now, setNow] = useState(() => new Date()), [mine, setMine] = useState(saved);
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 60000); return () => clearInterval(t); }, []);
  const p = localParts(now, at.tz), day = `${p.y}-${p.m}-${p.d}`;
  const { sign, z } = mine || { sign: signOf(lon("Sun", now)), z: "w" }; // nobody's sign yet: the sign the Sun is in
  const r = useMemo(() => { const [y, m, d] = day.split("-").map(Number); return horoscope({ sign, z, d: { y, m, d }, tz: at.tz }); }, [day, sign, z, at.tz]);
  const pick = (s) => { const v = { sign: s, z }; setMine(v); try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* not kept */ } };
  const part = (head) => r.parts.find((x) => x.head === head)?.text;
  return (
    <div className="aq-my">
      <div className="aq-where">
        <p><Icon name="compass" size={18} aria-hidden /><span><b>{at.name.split(",")[0].replace(/^your location$/, "Your location")}</b>, {WEEKDAY[new Date(Date.UTC(p.y, p.m - 1, p.d)).getUTCDay()]} {p.d} {MONTHS[p.m - 1]}</span></p>
        {how !== "device" && <button type="button" onClick={() => locate()} disabled={busy}><Icon name="target" size={16} aria-hidden />{busy ? "Finding you…" : "Use my location"}</button>}
        <small role="status">{error || HOW[how]}</small>
      </div>

      <section aria-labelledby="my-sign" className="aq-read">
        <div className="flex items-center gap-4"><span className="aq-read-sign" aria-hidden="true">{GLYPH[sign]}</span><div><h2 id="my-sign">{SIGN_LABEL(sign, z)} today</h2><p>{r.extras.map(([k, v]) => `${k} ${v}`).join(", ")}</p></div></div>
        <div aria-live="polite"><p className="aq-read-main">{r.parts[0].text}</p>
          <dl>{[["Focus", part("Focus")], ["Love", part("Love")], ["Energy", part("Energy")]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
        <ul className="aq-marks">{Object.entries(AREAS).map(([k, label]) => { const v = Math.round(r.scores[k] * 10) / 10; return <li key={k}><span>{label}</span><i aria-hidden="true"><b style={{ width: `${v * 20}%` }} /></i><span className="tabular-nums">{v}<span className="sr-only"> out of 5</span></span></li>; })}</ul>
        <p className="aq-read-links"><Link href="/daily-horoscope" prefetch={false}>Full reading</Link><Link href="/tomorrow-horoscope" prefetch={false}>Tomorrow</Link><Link href="/weekly-horoscope" prefetch={false}>This week</Link></p>
      </section>

      <div>
        <p className="aq-pick" id="pick-sign">{mine ? "Change your sign" : "Pick your sign, and it will be here next time."} {!mine && <Link href="/sun-sign-calculator" prefetch={false}>Not sure which it is?</Link>}</p>
        <div role="radiogroup" aria-labelledby="pick-sign" className="aq-picks">{SIGN_NAMES.map((n, i) => <button key={n} type="button" role="radio" aria-checked={i === sign} aria-label={SIGN_LABEL(i, z)} title={SIGN_LABEL(i, z)} onClick={() => pick(i)}>{GLYPH[i]}</button>)}</div>
      </div>
    </div>
  );
}
