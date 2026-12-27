// The visitor's place on the home page.
import { describe, expect, it, vi } from "vitest";
import React from "react";
import { renderToString } from "react-dom/server";
import { guessPlace, km, nearest } from "../src/lib/place-guess.js";
import { PLACES } from "../src/lib/qubit/calendars.js";

vi.stubGlobal("React", React);
const v = (o) => ({ city: "", region: "", latitude: "", longitude: "", timezone: "", ...o });

describe("the visitor's place", () => {
  it("measures distances", () => { expect(km(PLACES[0], PLACES[1])).toBeGreaterThan(1130); expect(km(PLACES[0], PLACES[1])).toBeLessThan(1170); expect(km(PLACES[0], PLACES[0])).toBe(0); expect(nearest({ lat: 0, lon: -150 }, 40)).toBeNull(); });
  it("uses a listed city when it is close", () => { expect(guessPlace(v({ city: "Noida", latitude: "28.57", longitude: "77.32", timezone: "Asia/Kolkata" })).id).toBe("delhi"); });
  it("names a city that is not in the list", () => { expect(guessPlace(v({ city: "Indore", region: "Madhya Pradesh", latitude: "22.7196", longitude: "75.8577", timezone: "Asia/Kolkata" }))).toEqual({ id: "custom", name: "Indore, Madhya Pradesh", lat: 22.7196, lon: 75.8577, tz: "Asia/Kolkata" }); });
  it("says nothing when it does not know", () => { for (const bad of [null, v({}), v({ city: "Nowhere" }), v({ latitude: "22", longitude: "75" }), v({ city: "X", latitude: "22", longitude: "75", timezone: "Mars/Base" }), v({ city: "Pole", latitude: "89", longitude: "0", timezone: "UTC" })]) expect(guessPlace(bad)).toBeNull(); });
  it("knows a city by its name alone", () => { expect(guessPlace(v({ city: "mumbai" })).id).toBe("mumbai"); });
  it("shows the place and a whole reading", async () => {
    const { default: MyDay } = await import("../src/components/home/MyDay.jsx"), h = renderToString(React.createElement(MyDay, { guess: PLACES[1] }));
    expect(h).toContain("Mumbai"); expect(h).toContain("Use my location"); expect(h).toContain("Full reading"); expect(h).not.toMatch(/NaN|undefined|\[object/);
  });
});
