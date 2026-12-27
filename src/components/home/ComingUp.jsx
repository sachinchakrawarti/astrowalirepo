"use client";

// The next festivals of every faith, for the visitor's place. A few days are worked out at a time, so the page stays smooth.
import { useEffect, useState } from "react";
import { PLACES, defaultPlaceFor, jdnToGreg, gregToJdn, weekdayOfJdn, WEEKDAYS, GREG_MONTHS } from "@/lib/qubit/calendars.js";
import { localParts } from "@/lib/qubit/ephem.js";
import { comingUp } from "@/lib/qubit/sky-now.js";
import { FestivalWait } from "@/components/AstroSkeleton";

const SHOW = 6;

export default function ComingUp() {
  const [list, setList] = useState([]), [done, setDone] = useState(false), [today, setToday] = useState(0);
  useEffect(() => {
    let at = PLACES[0], timer = 0;
    try { at = defaultPlaceFor(Intl.DateTimeFormat().resolvedOptions().timeZone); } catch { /* New Delhi */ }
    const { y, m, d } = localParts(new Date(), at.tz), days = comingUp({ y, m, d }, at), found = [];
    setToday(gregToJdn(y, m, d));
    const work = () => {
      const stop = performance.now() + 12;
      let step = null;
      do { step = days.next(); if (step.value) found.push(...step.value); } while (!step.done && found.length < SHOW && performance.now() < stop);
      const end = step.done || found.length >= SHOW;
      if (end) { setList(found.slice(0, SHOW)); setDone(true); } else timer = setTimeout(work, 30);
    };
    timer = setTimeout(work, 300);
    return () => clearTimeout(timer);
  }, []);
  if (done && !list.length) return <p className="text-muted mt-3">No festival in the next six weeks.</p>;
  return (
    <ol className="aq-coming" aria-busy={!done}>
      {(done ? list : Array.from({ length: SHOW }, () => null)).map((f, i) => {
        if (!f) return <FestivalWait key={i} />;
        const d = jdnToGreg(f.j), left = f.j - today;
        return (
          <li key={`${f.j}${f.name}`}>
            <span className="aq-date"><b>{d.d}</b>{GREG_MONTHS[d.m - 1].slice(0, 3)}</span>
            <span className="min-w-0"><b className="block leading-snug">{f.name}</b><span className="text-muted text-sm">{f.faith}, {WEEKDAYS[weekdayOfJdn(f.j)]}, {left === 0 ? "today" : left === 1 ? "tomorrow" : `in ${left} days`}</span></span>
          </li>
        );
      })}
    </ol>
  );
}
