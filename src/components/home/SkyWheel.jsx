"use client";

// The sky at this minute: the twelve signs as a ring and every planet at its true longitude, with the Moon as it looks
// tonight in the middle. Aries starts at the left and the signs run anticlockwise, as on a printed chart.
import { useEffect, useMemo, useState } from "react";
import { moonAt, planetsAt, spread } from "@/lib/qubit/sky-now.js";

const SIGNS = [..."♈♉♊♋♌♍♎♏♐♑♒♓"], TEXT = "\uFE0E";
const xy = (deg, r) => { const a = ((180 - deg) * Math.PI) / 180; return [200 + r * Math.cos(a), 200 - r * Math.sin(-a)].map((v) => Math.round(v * 100) / 100); };

/** The lit part of the Moon, for an angle of 0 (new) to 360. */
function litPath(angle, r) {
  const right = angle < 180, k = Math.cos((angle * Math.PI) / 180), rx = Math.abs(k) * r;
  const outer = `M200 ${200 - r}A${r} ${r} 0 0 ${right ? 1 : 0} 200 ${200 + r}`;
  return `${outer}A${rx} ${r} 0 0 ${(k > 0) === right ? 0 : 1} 200 ${200 - r}Z`;
}

export default function SkyWheel() {
  const [now, setNow] = useState(() => new Date()), [on, setOn] = useState("Moon");
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 60000); return () => clearInterval(t); }, []);
  const planets = useMemo(() => planetsAt(now), [now]), moon = useMemo(() => moonAt(now), [now]);
  const at = useMemo(() => spread(planets.map((p) => p.lon)), [planets]);
  const p = planets.find((x) => x.name === on) || planets[1];
  const daily = Math.abs(p.speed);
  return (
    <figure className="aq-wheel">
      <svg viewBox="0 0 400 400" role="group" aria-label={`The sky now: ${planets.map((x) => `${x.name} in ${x.sign}`).join(", ")}`}>
        <circle cx="200" cy="200" r="190" className="aq-ring" /><circle cx="200" cy="200" r="152" className="aq-ring" /><circle cx="200" cy="200" r="96" className="aq-ring aq-ring-soft" />
        {Array.from({ length: 72 }, (_, i) => { const [x1, y1] = xy(i * 5, 152), [x2, y2] = xy(i * 5, i % 6 ? 147 : 190); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={i % 6 ? "aq-tick" : "aq-ring"} />; })}
        {SIGNS.map((g, i) => { const [x, y] = xy(i * 30 + 15, 171); return <text key={g} x={x} y={y} className="aq-sign" data-on={SIGNS.indexOf(g) === Math.floor(p.lon / 30)} aria-hidden="true">{g}{TEXT}</text>; })}
        <circle cx="200" cy="200" r="46" className="aq-moon-dark" /><path d={litPath(moon.angle, 46)} className="aq-moon-lit" />
        {planets.map((x, i) => {
          const [tx, ty] = xy(x.lon, 152), [lx, ly] = xy(x.lon, 141), [gx, gy] = xy(at[i], 121), [ex, ey] = xy(at[i], 133);
          return (
            <g key={x.name} role="button" tabIndex={0} aria-pressed={x.name === p.name} aria-label={`${x.name}, ${x.at} ${x.sign}`} className="aq-planet" data-on={x.name === p.name} style={{ "--i": i }}
              onClick={() => setOn(x.name)} onMouseEnter={() => setOn(x.name)} onFocus={() => setOn(x.name)}>
              <path d={`M${tx} ${ty}L${lx} ${ly}L${ex} ${ey}`} /><circle cx={gx} cy={gy} r="14" /><text x={gx} y={gy} aria-hidden="true">{x.glyph}{TEXT}</text>
            </g>
          );
        })}
      </svg>
      <figcaption aria-live="polite">
        <b>{p.name} in {p.sign}</b>
        <span>{p.at}, {p.back ? "moving backwards" : "moving"} {daily < 0.1 ? "less than 0.1" : daily.toFixed(1)}° a day{p.name === "Moon" ? `. ${moon.name}, ${Math.round(moon.lit * 100)}% lit` : ""}</span>
      </figcaption>
    </figure>
  );
}
