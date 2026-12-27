"use client";

import { useState } from "react";
import { rattiFor } from "@/lib/qubit-kits/gems.js";
import { trim } from "@/lib/qubit-kits/make.js";
import { Panel } from "../kit.jsx";
import { Facts, Num } from "./facts.jsx";

/** How many ratti of a stone are usually advised for a body weight. */
export function GemRatti({ p }) {
  const [kg, setKg] = useState("60");
  const ratti = rattiFor(Number(kg) || 0);
  return (
    <div className="grid gap-5">
      <div className="max-w-xs"><Num label="Your body weight (kg)" value={kg} onChange={setKg} /></div>
      <Panel title={`${p.stone} weight`} out>
        <Facts rows={[["Body weight", `${trim(Number(kg) || 0, 1)} kg, ${trim((Number(kg) || 0) * 2.20462, 1)} lb`], ["Suggested weight", `${trim(ratti, 2)} ratti`], ["In carats", `${trim(ratti * 0.90625, 2)} ct`], ["In grams", `${trim(ratti * 0.18125, 3)} g`], ["Round up to", `${Math.ceil(ratti)} ratti, as stones are sold in whole ratti`]]} />
      </Panel>
      <Facts rows={[["The rule used", "one ratti for every twelve pounds of body weight"], ["One ratti", "0.18125 g, or about 0.906 carat"], ["Lighter stones", "a smaller stone is often advised for a first trial"]]} />
      <p className="text-muted text-sm">Astrologers differ on weight, and some go by the chart rather than by the body. This is the most commonly quoted rule, not a settled one.</p>
    </div>
  );
}
