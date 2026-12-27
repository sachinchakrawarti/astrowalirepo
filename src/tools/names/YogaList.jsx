"use client";

import { useState } from "react";
import Link from "next/link";
import { Segmented } from "../kit.jsx";
import { YOGA_KINDS, YOGA_LIST } from "@/lib/qubit/signs-and-yogas.js";

// The yogas of a kundli, to look through. The calculator that finds them in a chart is /kundli-yoga-calculator.
export default function YogaList() {
  const [q, setQ] = useState(""), [kind, setKind] = useState("all"), words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = YOGA_LIST.filter((y) => (kind === "all" || y.kind === kind) && words.every((w) => `${y.name} ${y.how} ${y.gives}`.toLowerCase().includes(w)));
  return (
    <div className="grid gap-5">
      <input type="search" className="input w-full" placeholder="Search, for example: Jupiter" aria-label="Search yogas" value={q} onChange={(e) => setQ(e.target.value)} />
      <Segmented value={kind} onChange={setKind} label="Kind of yoga" options={[["all", "All"], ...Object.entries(YOGA_KINDS)].map(([value, label]) => ({ value, label }))} />
      <p className="text-muted text-sm" role="status">{list.length} {list.length === 1 ? "yoga" : "yogas"}</p>
      <ul className="grid gap-3 md:grid-cols-2">{list.map((y) => <li key={y.name} className="card p-4 text-sm"><h3 className="text-base font-bold">{y.name}</h3><p className="mt-1"><b>Forms when:</b> {y.how}</p><p className="mt-1"><b>Said to give:</b> {y.gives}</p></li>)}</ul>
      <p className="text-sm">Want to know which ones are in your own chart? <Link href="/kundli-yoga-calculator" prefetch={false} className="qt-link">Open the kundli yoga calculator</Link>.</p>
      <p className="text-muted text-xs">A yoga is one line in a whole chart. How strong its planets are, and when their dashas run, matters as much. This is tradition and not a forecast.</p>
    </div>
  );
}
