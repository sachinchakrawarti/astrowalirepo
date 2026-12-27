"use client";

import dynamic from "next/dynamic";
import { DayWait, FestivalWait, MyDayWait, SkyWait } from "@/components/AstroSkeleton";

// The parts of the home page that need the astronomy library and the visitor's clock. They load after the page itself, into
// a space already kept for them, so nothing jumps.
export const MyDay = dynamic(() => import("./MyDay.jsx"), { ssr: false, loading: MyDayWait });
export const SkyWheel = dynamic(() => import("./SkyWheel.jsx"), { ssr: false, loading: () => <div className="aq-wheel aq-wheel-wait" aria-hidden="true"><SkyWait /></div> });
export const TodayStrip = dynamic(() => import("./TodayStrip.jsx"), { ssr: false, loading: () => <div className="aq-today-wait"><h2 className="aq-h2">Today&apos;s panchang</h2><DayWait /></div> });
export const ComingUp = dynamic(() => import("./ComingUp.jsx"), { ssr: false, loading: () => <ol className="aq-coming" aria-busy="true">{[1, 2, 3, 4, 5, 6].map((i) => <FestivalWait key={i} />)}</ol> });
