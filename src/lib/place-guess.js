// Where a visitor probably is, from what Cloudflare knows about their connection. A guess to start from, to the city at
// best: nothing is asked, stored or sent anywhere. Their own choice, or their device's location, always comes first.
import { PLACES } from "./qubit/calendars.js";

export const CUSTOM = "custom"; // the id of a place that is not in the list, as in the place picker
const RAD = Math.PI / 180;
/** The distance between two places in kilometres. */
export function km(a, b) {
  const h = Math.sin(((b.lat - a.lat) * RAD) / 2) ** 2 + Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.sin(((b.lon - a.lon) * RAD) / 2) ** 2;
  return 12742 * Math.asin(Math.min(1, Math.sqrt(h)));
}
/** The listed place closest to a spot, if it is within `max` km. */
export const nearest = (spot, max) => { const l = PLACES.map((p) => [km(spot, p), p]).sort((x, y) => x[0] - y[0])[0]; return l[0] <= max ? l[1] : null; };
const zoneOk = (tz) => { try { new Intl.DateTimeFormat("en", { timeZone: tz }); return Boolean(tz); } catch { return false; } };

/** `v`: { city, region, country, latitude, longitude, timezone }, any of them missing. A place, or null when it says too little. */
export function guessPlace(v) {
  if (!v) return null;
  const lat = parseFloat(v.latitude), lon = parseFloat(v.longitude), city = String(v.city || "").trim();
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return PLACES.find((p) => city && p.name.split(",")[0].toLowerCase() === city.toLowerCase()) || null;
  if (Math.abs(lat) > 80 || Math.abs(lon) > 180) return null;
  const known = nearest({ lat, lon }, 25);
  if (known) return known;
  return city && zoneOk(v.timezone) ? { id: CUSTOM, name: [city, v.region].filter(Boolean).join(", "), lat, lon, tz: v.timezone } : null;
}
