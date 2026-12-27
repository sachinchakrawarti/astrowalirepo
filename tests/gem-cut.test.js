// The round brilliant drawn by the gemstone finder, and the pages that were folded into it.
import { describe, expect, it } from "vitest";
import { BRILLIANT, brilliantCrown, brilliantPavilion, caratOfWidth, polygon, sparkle, widthOfCarat } from "@/lib/qubit/gem-cut.js";
import { MOVED, movedTo } from "@/lib/qubit-tools-moved.js";
import { movedPath } from "@/lib/routing.js";
import { allToolsIn } from "@/lib/qubit-tools-all.js";
import { anyTool } from "@/lib/qubit-tools-all.js";

const count = (list) => list.reduce((m, f) => ({ ...m, [f.kind]: (m[f.kind] || 0) + 1 }), {});

describe("the round brilliant", () => {
  it("has the 58 facets the cut is defined by, split 33 on the crown and 25 below", () => {
    const crown = brilliantCrown(), pavilion = brilliantPavilion();
    expect(crown).toHaveLength(BRILLIANT.crown);
    expect(pavilion).toHaveLength(BRILLIANT.pavilion);
    expect(crown.length + pavilion.length).toBe(BRILLIANT.facets);
    expect(BRILLIANT.crown + BRILLIANT.pavilion).toBe(58);
  });

  it("divides the crown the only way that adds to 33, in eight-fold symmetry", () => {
    expect(count(brilliantCrown())).toEqual({ table: 1, star: 8, kite: 8, girdle: 16 });
  });

  it("divides the pavilion the only way that adds to 25", () => {
    expect(count(brilliantPavilion())).toEqual({ main: 8, lower: 16, culet: 1 });
  });

  it("keeps every facet inside the girdle, and the table at 53% of the width", () => {
    for (const f of [...brilliantCrown(), ...brilliantPavilion()]) {
      for (const [x, y] of f.points) expect(Math.hypot(x, y), f.kind).toBeLessThanOrEqual(1.0001);
    }
    const table = brilliantCrown().find((f) => f.kind === "table");
    for (const [x, y] of table.points) expect(Math.hypot(x, y)).toBeCloseTo(BRILLIANT.table, 6);
    expect(BRILLIANT.table).toBe(0.53);
  });

  it("gives a kite four corners and a star three", () => {
    const crown = brilliantCrown();
    expect(crown.find((f) => f.kind === "kite").points).toHaveLength(4);
    expect(crown.find((f) => f.kind === "star").points).toHaveLength(3);
    expect(crown.find((f) => f.kind === "table").points).toHaveLength(8);
  });

  it("brightens a facet most when the light is on its own side", () => {
    const kite = brilliantCrown().filter((f) => f.kind === "kite")[2];
    const own = sparkle(kite, 2 / 8), away = sparkle(kite, 2 / 8 + 0.5);
    expect(own).toBeGreaterThan(away);
    for (const t of [0, 0.3, 0.77, 1]) { const v = sparkle(kite, t); expect(v).toBeGreaterThan(0); expect(v).toBeLessThanOrEqual(1); }
  });

  it("writes facets as SVG points", () => {
    const p = polygon(brilliantCrown()[1], 100);
    expect(p.split(" ")).toHaveLength(3);
    expect(p).toMatch(/^-?\d+\.\d\d,-?\d+\.\d\d/);
  });

  it("sizes a stone the way a cutter does: width follows the cube root of the weight", () => {
    expect(widthOfCarat(1)).toBeCloseTo(6.5, 6);
    expect(widthOfCarat(2)).toBeCloseTo(8.19, 2);   // a real 2ct round is about 8.1-8.2mm
    expect(widthOfCarat(0.5)).toBeCloseTo(5.16, 2);
    expect(widthOfCarat(0)).toBe(0);
    for (const ct of [0.25, 1, 3.5, 10]) expect(caratOfWidth(widthOfCarat(ct))).toBeCloseTo(ct, 6);
    // Twice the weight is nowhere near twice the width.
    expect(widthOfCarat(2) / widthOfCarat(1)).toBeCloseTo(Math.cbrt(2), 6);
  });
});

describe("the gem pages that were folded in", () => {
  it("moves all 68 of them to the tool that replaced them", () => {
    expect(Object.keys(MOVED)).toHaveLength(68);
    expect(new Set(Object.values(MOVED))).toEqual(new Set(["gemstone-finder"]));
    expect(anyTool("gemstone-finder")).toBeTruthy();
  });

  it("sends an old address to the new tool for good, not to a dead end", () => {
    for (const id of ["ruby-for-sun", "lucky-gemstone-for-leo", "january-birthstone", "gemstone-for-revati-nakshatra", "gem-finger", "gem-test"]) {
      expect(movedTo(id), id).toBe("gemstone-finder");
      expect(movedPath(`/${id}`), id).toBe("/gemstone-finder");
    }
  });

  it("keeps every gem tool that works something out", () => {
    const left = allToolsIn("gem-astrology").map((t) => t.id);
    expect(left).toHaveLength(11 + 1); // nine ratti calculators, two calculators, and the finder itself
    expect(left).toContain("gem-price");
    expect(left).toContain("gem-ring-size");
    expect(left).toContain("ruby-weight-in-ratti-for-your-body-weight");
    expect(left).toContain("gemstone-finder");
    // Nothing that was only a paragraph is still a page of its own.
    for (const id of left) expect(movedTo(id), id).toBe(null);
  });
});

// The finder is given whatever its own lists hold, so every one of those values must produce a full answer. The month
// list was read as rows of an array when it is rows of objects, and only this kind of sweep catches that.
describe("the gemstone finder's answers", () => {
  it("answers for every planet, sign, birth star and month without a gap", async () => {
    const { answer, pick } = await import("@/lib/qubit/gem-choose.js");
    const { MONTH_GEMS, NAKSHATRA_NAMES, NAVRATNA, SIGN_GEMS, lookOf } = await import("@/lib/qubit-kits/gems.js");
    const lists = {
      planet: NAVRATNA.map((x) => x.planet),
      sign: SIGN_GEMS.map((x) => x.sign),
      nakshatra: NAKSHATRA_NAMES,
      month: MONTH_GEMS.map((x) => x.month),
    };
    expect(Object.values(lists).flat()).toHaveLength(9 + 12 + 27 + 12);
    for (const [by, values] of Object.entries(lists)) {
      for (const v of values) {
        const a = answer(by, v);
        expect(typeof a.stone, `${by}/${v}`).toBe("string");
        expect(a.stone.length, `${by}/${v}`).toBeGreaterThan(2);
        expect(a.why, `${by}/${v}`).toMatch(/\S/);
        expect(a.why, `${by}/${v}`).not.toMatch(/undefined/);
        const [colour, clarity] = lookOf(a.stone);
        expect(colour, `${by}/${v}`).toMatch(/^#[0-9a-f]{6}$/);
        expect(clarity, `${by}/${v}`).toBeGreaterThan(0);
      }
    }
  });

  it("falls back to the first of a list rather than crashing when the two have not caught up", async () => {
    const { answer, pick } = await import("@/lib/qubit/gem-choose.js");
    // Switching the way of asking leaves the old value behind for one render.
    expect(pick("month", "Sun")).toBe("January");
    expect(pick("planet", "December")).toBe("Sun");
    expect(pick("nakshatra", "")).toBe("Ashwini");
    for (const by of ["planet", "sign", "nakshatra", "month"]) {
      expect(() => answer(by, pick(by, "not a real value"))).not.toThrow();
    }
  });

  it("names the stone of the nakshatra's own lord", async () => {
    const { answer } = await import("@/lib/qubit/gem-choose.js");
    // Rohini is the 4th star and its lord is the Moon, so the stone is the Moon's.
    expect(answer("nakshatra", "Rohini").stone).toBe("Natural pearl");
    expect(answer("nakshatra", "Ashwini").stone).toBe("Cat's eye"); // Ketu
    expect(answer("planet", "Moon").stone).toBe("Natural pearl");
  });
});
