"use client";

import dynamic from "next/dynamic";
import { ToolWait } from "@/components/AstroSkeleton";

// The screen of a tool made from a list (lib/qubit-tools-kits.js). Each kind loads only when opened.
const pick = (load, name) => dynamic(() => load().then((m) => m[name]), { ssr: false, loading: ToolWait });
const faith = () => import("./faith.jsx");

const SCREENS = {
  festivalDate: pick(faith, "FestivalDate"), faithYear: pick(faith, "FaithYear"), rudraksha: pick(faith, "Rudraksha"), prayerCity: pick(faith, "PrayerCity"),
  panchangCity: pick(() => import("./panchang.jsx"), "PanchangCity"),
  gemRatti: pick(() => import("./gem.jsx"), "GemRatti"), gemGuide: pick(() => import("./Formula.jsx"), "Formula"),
};
export const KIT_KINDS = Object.keys(SCREENS);

export default function KitScreen({ id, kit, p }) {
  const Screen = SCREENS[kit];
  return Screen ? <Screen key={id} id={id} p={p} /> : null;
}
