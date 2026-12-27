import { describe, expect, it } from "vitest";
import { allTools } from "../src/lib/qubit-tools-all.js";
import { findTools } from "../src/lib/qubit/fuzzy.js";

const ALL = allTools(), ids = (q) => findTools(q, ALL).list.map((t) => t.id);

describe("the search", () => {
  it("finds tools with a slip in the word", () => {
    expect(ids("chogadiya")[0]).toBe("choghadiya-calculator");
    expect(ids("isha devta")[0]).toBe("ishta-devata-calculator");
    for (const [q, id] of [["kundlee", "kundli-calculator"], ["nakshtra", "nakshatra-today"], ["numrology", "numerology-calculator"], ["panchnag", "today-panchang"], ["rahu kal", "rahu-kaal-today"], ["panchang", "today-panchang"], ["panchang", "vedic-panchang"], ["panchang mumbai", "panchang-in-mumbai"], ["love calculater", "love-calculator"], ["how old am i", "age-calculator"]]) expect(ids(q), q).toContain(id);
  });
  it("finds what people ask for in their own words", () => { for (const [q, id] of [["rashifal", "daily-horoscope"], ["namaz", "prayer-times"], ["diwali 2027", "diwali-2027"]]) expect(ids(q), q).toContain(id); });
});
