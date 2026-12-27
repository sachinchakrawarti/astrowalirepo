// The people whose birth details someone has saved for the chart tools. They stay in this browser and are never sent
// anywhere. One entry: { id, name, date, time, unknown, at: { id, name, lat, lon, tz } }.
export const PEOPLE_KEY = "qt-people";
export const MAX_PEOPLE = 40;

const fine = (p) => Boolean(p && typeof p.name === "string" && p.name.trim() && /^\d{4}-\d\d-\d\d$/.test(p.date) && p.at && Number.isFinite(p.at.lat) && Number.isFinite(p.at.lon) && p.at.tz);
/** The saved list out of what the browser kept, without anything broken. */
export function readPeople(text) { try { const l = JSON.parse(text || "[]"); return Array.isArray(l) ? l.filter(fine).slice(0, MAX_PEOPLE) : []; } catch { return []; } }

/** The list with these details under a name. The same name again replaces the older entry. */
export function savePerson(list, name, v) {
  const clean = String(name || "").replace(/\s+/g, " ").trim().slice(0, 40), id = clean.toLowerCase();
  const p = { id, name: clean, date: v.date, time: v.unknown ? "" : v.time, unknown: Boolean(v.unknown), at: { id: v.at.id, name: v.at.name, lat: v.at.lat, lon: v.at.lon, tz: v.at.tz } };
  return fine(p) ? [p, ...list.filter((x) => x.id !== id)].slice(0, MAX_PEOPLE) : list;
}
export const removePerson = (list, id) => list.filter((x) => x.id !== id);
/** A saved person as the birth form holds it. */
export const birthOf = (p) => ({ date: p.date, time: p.time || "12:00", unknown: p.unknown, at: p.at });
