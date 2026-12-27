import { describe, expect, it } from "vitest";
import { comingUp, moonAt, planetsAt, spread } from "@/lib/qubit/sky-now.js";
import { PLACES, gregToJdn, jdnToGreg } from "@/lib/qubit/calendars.js";
import { allFaithDays } from "@/lib/qubit/faith-dates.js";

const gapOf = (a, b) => { const d = Math.abs(a - b) % 360; return Math.min(d, 360 - d); };

describe("the sky on the home page", () => {
  it("knows the Sun's sign at the equinox and Mercury moving backwards", () => {
    const sun = (d) => planetsAt(new Date(d)).find((p) => p.name === "Sun");
    expect(sun("2026-03-20T12:00:00Z").sign).toBe("Pisces");
    expect(sun("2026-03-20T18:00:00Z").sign).toBe("Aries"); // the equinox is at 14:46 UTC
    expect(planetsAt(new Date("2026-03-10T00:00:00Z")).find((p) => p.name === "Mercury").back).toBe(true);
    expect(planetsAt(new Date("2026-05-10T00:00:00Z")).find((p) => p.name === "Mercury").back).toBe(false);
  });
  it("names the Moon at its known phases", () => {
    expect(moonAt(new Date("2026-08-12T17:37:00Z")).name).toBe("New Moon"); // the total solar eclipse
    expect(moonAt(new Date("2026-08-28T04:18:00Z")).name).toBe("Full Moon");
    const first = moonAt(new Date("2026-08-20T02:46:00Z"));
    expect(first.name).toBe("First quarter"); expect(first.lit).toBeCloseTo(0.5, 1);
  });
  it("keeps the glyphs apart, however the planets crowd", () => {
    for (const list of [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [359, 0, 1, 180, 181, 90, 91, 92, 270, 300], [10, 50, 90, 130, 170, 210, 250, 290, 330, 350]]) {
      const at = spread(list);
      for (let i = 0; i < 10; i++) for (let j = i + 1; j < 10; j++) expect(gapOf(at[i], at[j])).toBeGreaterThan(12);
    }
    expect(spread([10, 100, 200])).toEqual([10, 100, 200]);
  });
  it("lists the festivals ahead in order, each once", () => {
    const list = [...comingUp({ y: 2026, m: 10, d: 25 }, PLACES[0], 40)].flat(), on = (name) => { const f = list.find((x) => x.name.includes(name)), d = f && jdnToGreg(f.j); return d && `${d.y}-${d.m}-${d.d}`; };
    expect(on("Diwali")).toBe("2026-11-8");
    expect(list.map((f) => f.j)).toEqual(list.map((f) => f.j).sort((a, b) => a - b));
    expect(new Set(list.map((f) => f.name)).size).toBe(list.length);
  });
  it("misses no day that the calendar of all faiths has", () => {
    const from = gregToJdn(2027, 1, 1), all = allFaithDays(2027, PLACES[0]).filter((f) => f.j < from + 120 && f.faith !== "Jain");
    const mine = new Set([...comingUp({ y: 2027, m: 1, d: 1 }, PLACES[0], 120)].flat().map((f) => f.j));
    expect(all.filter((f) => !mine.has(f.j)).map((f) => f.name)).toEqual([]);
  }, 20000);
  it("carries on into the next year", () => { expect([...comingUp({ y: 2026, m: 12, d: 27 }, PLACES[0], 30)].flat().map((f) => f.name)).toContain("Makar Sankranti and Pongal"); });
});
