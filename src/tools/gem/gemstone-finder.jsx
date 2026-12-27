"use client";

// One tool in place of the sixty-eight pages that each looked a stone up and printed a paragraph. It answers all four
// ways the question gets asked -- by planet, by sign, by birth star, by month of birth -- and draws the stone instead
// of only naming it.
//
// The drawing is the real cut, not an ornament: lib/qubit/gem-cut.js works out the 33 crown facets of a round brilliant
// from the published proportions, and the light sweeps round them so the stone scintillates the way a faceted stone
// does. The size shown is true: a one carat round brilliant is 6.5mm across, and width goes with the cube root of the
// weight, so the millimetre figure beside the slider is the one a jeweller would measure.
import { useEffect, useRef, useState } from "react";
import { Field, Panel, Segmented } from "../kit.jsx";
import { BRILLIANT, brilliantCrown, caratOfWidth, polygon, sparkle, widthOfCarat } from "@/lib/qubit/gem-cut.js";
import { lookOf } from "@/lib/qubit-kits/gems.js";
import { OPTIONS, WAYS, answer, pick } from "@/lib/qubit/gem-choose.js";

const CROWN = brilliantCrown();

/** Lighten or darken a hex colour towards white or black. */
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16);
  const to = k >= 0 ? 255 : 0, f = Math.abs(k);
  const mix = (c) => Math.round(c + (to - c) * f);
  return `#${[(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => mix(c).toString(16).padStart(2, "0")).join("")}`;
}

/** A round brilliant, drawn facet by facet, with the light sweeping round it. */
function Stone({ colour, clarity, size = 260, still = false }) {
  const [turn, setTurn] = useState(0);
  const frame = useRef(0);
  useEffect(() => {
    if (still) return undefined;
    let on = true;
    const tick = (t) => { if (!on) return; setTurn(((t / 4200) % 1)); frame.current = requestAnimationFrame(tick); };
    frame.current = requestAnimationFrame(tick);
    return () => { on = false; cancelAnimationFrame(frame.current); };
  }, [still]);
  const r = size / 2 - 4;
  return (
    <svg viewBox={`${-size / 2} ${-size / 2} ${size} ${size}`} width={size} height={size} role="img"
      aria-label={`A round brilliant stone with its ${BRILLIANT.crown} crown facets`} className="qt-gem">
      <defs>
        <radialGradient id="gem-deep" cx="35%" cy="30%">
          <stop offset="0%" stopColor={shade(colour, 0.45)} />
          <stop offset="70%" stopColor={colour} />
          <stop offset="100%" stopColor={shade(colour, -0.4)} />
        </radialGradient>
      </defs>
      <circle cx="0" cy="0" r={r} fill="url(#gem-deep)" />
      {CROWN.map((f, i) => {
        const lit = sparkle(f, turn);
        return (
          <polygon key={i} points={polygon(f, r)}
            fill={shade(colour, (lit - 0.5) * (0.5 + clarity * 0.7))}
            fillOpacity={0.55 + lit * 0.45}
            stroke={shade(colour, 0.65)} strokeWidth="0.5" strokeOpacity={0.35 + lit * 0.4} />
        );
      })}
      <circle cx="0" cy="0" r={r} fill="none" stroke={shade(colour, -0.35)} strokeWidth="1.5" />
    </svg>
  );
}



export default function GemstoneFinder() {
  const [by, setBy] = useState("planet");
  const [value, setValue] = useState("Sun");
  const [ct, setCt] = useState(2);
  const [still, setStill] = useState(false);
  useEffect(() => { setValue(OPTIONS[by][0]); }, [by]);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setStill(m.matches);
    set();
    m.addEventListener("change", set);
    return () => m.removeEventListener("change", set);
  }, []);
  const a = answer(by, pick(by, value));
  const [colour, clarity] = lookOf(a.stone);
  const mm = widthOfCarat(ct);

  return (
    <div className="grid gap-5">
      <Segmented options={WAYS} value={by} onChange={setBy} label="Ask by" />
      <Field label={WAYS.find((x) => x.value === by).label}>
        <select className="input" value={value} onChange={(e) => setValue(e.target.value)}>
          {OPTIONS[by].map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </Field>

      <div className="qt-gem-wrap">
        <div className="qt-gem-stage" style={{ "--gem": colour }}>
          <Stone colour={colour} clarity={clarity} size={260} still={still} />
          <p className="text-muted text-xs">{BRILLIANT.crown} crown facets · table {Math.round(BRILLIANT.table * 100)}% · crown angle {BRILLIANT.crownAngle}°</p>
        </div>
        <div className="grid content-start gap-3">
          <p className="text-2xl font-extrabold tracking-tight">{a.stone}</p>
          <p className="text-muted">{a.why}</p>
          {a.n && (
            <dl className="qt-gem-facts">
              <div><dt>Metal</dt><dd>{a.n.metal}</dd></div>
              <div><dt>Finger</dt><dd>{a.n.finger}</dd></div>
              <div><dt>Day to begin</dt><dd>{a.n.day}</dd></div>
              <div><dt>Instead of it</dt><dd>{a.n.also}</dd></div>
              <div><dt>Worn for</dt><dd>{a.n.why}</dd></div>
              <div><dt>Mantra</dt><dd>{a.n.mantra}</dd></div>
            </dl>
          )}
        </div>
      </div>

      <Panel title="How big is that?">
        <Field label={`Weight: ${ct} carat`}>
          <input type="range" min="0.25" max="10" step="0.25" value={ct} onChange={(e) => setCt(Number(e.target.value))} className="w-full" />
        </Field>
        <p>
          A {ct} carat round brilliant measures about <b>{mm.toFixed(1)} mm</b> across.
          {" "}A stone twice the weight is only {(Math.cbrt(2) * 100 - 100).toFixed(0)}% wider, because weight follows volume.
        </p>
        <div className="qt-gem-scale" aria-hidden>
          {[0.5, 1, 2, 3, 5].map((c) => (
            <span key={c} style={{ "--d": `${widthOfCarat(c) * 3.78}px`, "--gem": colour }}>
              <i />{c} ct
            </span>
          ))}
        </div>
        <p className="text-muted text-sm">The row above is drawn to scale against each other, not to the size of your screen. To measure a real stone, use a gauge.</p>
      </Panel>

      <p className="text-muted text-sm">
        Jyotish is a tradition for reflection, not a science. This is not a reason to accept or refuse a marriage, a job
        or treatment. Stones differ by school: where your family or an astrologer you trust says otherwise, that comes first.
      </p>
    </div>
  );
}
