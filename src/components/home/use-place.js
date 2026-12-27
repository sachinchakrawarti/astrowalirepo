"use client";

// The place the home page works for, shared by its parts. In this order: the place the visitor picked, their device's
// location if they have allowed it, the city their connection comes from (lib/place-guess.js), their time zone.
// The browser is only asked for the exact location after a press on the button.
import { useEffect, useSyncExternalStore } from "react";
import { PLACES, defaultPlaceFor } from "@/lib/qubit/calendars.js";
import { CUSTOM, km, nearest } from "@/lib/place-guess.js";

const KEY = "qt-place"; // read by the panchang pages too
const zone = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch { return "UTC"; } };
const listeners = new Set();
let state = null, guess = null; // { at, how: "picked" | "device" | "network" | "zone", busy, error }
const set = (next) => { state = { ...state, ...next }; listeners.forEach((f) => f()); };
const keep = (p) => { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* not kept */ } };
const saved = () => { try { const p = JSON.parse(localStorage.getItem(KEY)); return p && Number.isFinite(p.lat) && Number.isFinite(p.lon) && p.tz ? p : null; } catch { return null; } };

export const pickPlace = (p) => { keep(p); set({ at: p, how: "picked", error: "" }); };

/** The device's own location, named after the nearest city we know. */
export function locate(quiet = false) {
  if (!navigator.geolocation) { if (!quiet) set({ error: "This browser cannot share your location. Use Change place instead." }); return; }
  if (!quiet) set({ busy: true, error: "" });
  navigator.geolocation.getCurrentPosition(({ coords }) => {
    const spot = { lat: Math.round(coords.latitude * 100) / 100, lon: Math.round(coords.longitude * 100) / 100 }; // about a kilometre: all a sunrise needs
    const city = guess && km(spot, guess) < 40 ? guess : nearest(spot, 40), p = { id: CUSTOM, name: city?.name || "your location", ...spot, tz: zone(), device: true };
    keep(p); set({ at: p, how: "device", busy: false, error: "" });
  }, () => set({ busy: false, error: quiet ? "" : "Your browser did not share your location. Use Change place instead." }), { timeout: 10000, maximumAge: 600000 });
}

function first(from) {
  guess = from || null;
  const p = saved();
  state = { at: p || guess || defaultPlaceFor(zone()) || PLACES[0], how: p ? (p.device ? "device" : "picked") : guess ? "network" : "zone", busy: false, error: "" };
}
const subscribe = (f) => { listeners.add(f); return () => listeners.delete(f); };
let looked = false;

/** `from` is the server's guess. Only for parts drawn in the browser. */
export function usePlace(from) {
  if (!state) first(from);
  const now = useSyncExternalStore(subscribe, () => state, () => state);
  useEffect(() => {
    if (looked) return;
    looked = true;
    // Already allowed on an earlier visit: use it without asking again, unless they picked a place themselves.
    if (state.how !== "picked") navigator.permissions?.query({ name: "geolocation" }).then((p) => { if (p.state === "granted") locate(true); }).catch(() => {});
  }, []);
  return now;
}
