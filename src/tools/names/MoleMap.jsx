"use client";

import { useState } from "react";
import { Panel, Segmented } from "../kit.jsx";
import { MOLES } from "@/lib/qubit/signs-and-yogas.js";

// A drawing to tap: where the mole is, and what the old books say about that place. "Right" is the person's own right,
// which is on the left of the drawing, as in a photo.
const LINE = { fill: "color-mix(in srgb, var(--tool) 8%, var(--surface))", stroke: "var(--line-strong)", strokeWidth: 2, strokeLinejoin: "round" }, THIN = { ...LINE, fill: "none", strokeLinecap: "round" };
const Face = () => <><path {...LINE} d="M30 108c-9-4-13 4-11 16 2 11 7 17 14 15M170 108c9-4 13 4 11 16-2 11-7 17-14 15" /><path {...LINE} d="M100 24c46 0 70 34 70 84 0 60-34 126-70 126S30 168 30 108C30 58 54 24 100 24Z" /><path {...THIN} d="M54 96q14-9 28 0M118 96q14-9 28 0M56 114q12-9 24 0-12 8-24 0M120 114q12-9 24 0-12 8-24 0M100 108l-9 38q9 7 18 0M80 182q20-10 40 0-20 14-40 0" /></>;
const Body = () => <><circle {...LINE} cx="100" cy="40" r="28" /><path {...LINE} d="M88 66v16c-22 4-36 8-40 24L22 206c-2 9 12 13 16 4l28-72v66l6 148h22l6-116 6 116h22l6-148v-66l28 72c4 9 18 5 16-4l-26-100c-4-16-18-20-40-24V66" /></>;

export default function MoleMap() {
  const [view, setView] = useState("face"), [id, setId] = useState("forehead-centre"), list = MOLES.filter((m) => m.view === view), on = list.find((m) => m.id === id) || list[0];
  return (
    <div className="grid gap-5">
      <div className="grid gap-5 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
        <Panel title="Where is the mole?">
          <Segmented value={view} onChange={setView} label="Part of the body" options={[{ value: "face", label: "Face" }, { value: "body", label: "Body" }]} />
          <svg viewBox={view === "face" ? "0 10 200 240" : "0 0 200 370"} className="mx-auto mt-4 block w-full max-w-60" role="group" aria-label={`Places on the ${view}`}>
            {view === "face" ? <Face /> : <Body />}
            {list.map((m) => <g key={m.id} role="button" tabIndex={0} aria-pressed={m === on} aria-label={m.place} className="cursor-pointer" onClick={() => setId(m.id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setId(m.id); } }}><circle cx={m.x} cy={m.y} r="12" fill="transparent" /><circle cx={m.x} cy={m.y} r={m === on ? 7 : 4} fill={m === on ? "var(--tool)" : "var(--muted)"} stroke="var(--surface)" strokeWidth="1.5" /></g>)}
          </svg>
          <p className="text-muted mt-3 text-xs">Right means your own right, which is on the left of the drawing.</p>
        </Panel>
        <div className="grid content-start gap-5">
          <Panel title="What tradition says" out><h3 className="text-2xl font-extrabold">{on.place}</h3><p className="mt-2">{on.text}</p></Panel>
          <Panel title={`All places on the ${view}`}><div className="flex flex-wrap gap-2">{list.map((m) => <button key={m.id} type="button" className="pill" data-active={m === on} onClick={() => setId(m.id)}>{m.place}</button>)}</div></Panel>
        </div>
      </div>
      <p className="card p-4 text-sm"><b>Look after your skin.</b> A mole that is new, grows, changes colour or shape, itches or bleeds should be seen by a doctor soon. That matters more than any reading.</p>
      <p className="text-muted text-xs">Mole reading, or til shastra, is folklore. Books disagree with each other, and a mole does not shape a life.</p>
    </div>
  );
}
