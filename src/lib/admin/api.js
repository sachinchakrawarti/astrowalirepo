// What the admin pages can ask for and change. The route checks who is asking (gate.js) before any of this runs.
import { anyTool } from "../qubit-tools-all";
import { TOOL_TOTAL } from "../qubit-tools-count";
import { THEMES } from "../theme-list";
import { changes } from "./settings";
import { clean, remember } from "./site";
import { activity, loadSettings, overview, saveSettings } from "./store";

const nameOf = (id) => anyTool(id)?.name || id;
const themeName = (id) => THEMES.find((t) => t.id === id)?.name || id;
const timed = async (work) => { const t = Date.now(); try { const said = await work(); return { ok: true, ms: Date.now() - t, ...said }; } catch (e) { return { ok: false, ms: Date.now() - t, why: e?.shown || "It did not answer." }; } };
const shown = (text) => Object.assign(new Error(text), { shown: text });

async function status(env) {
  const database = await timed(async () => { if (!env.DB) throw shown("No database is connected to this copy of the site."); await env.DB.prepare("SELECT 1 AS ok").first(); });
  return { database, tools: TOOL_TOTAL, copy: process.env.NEXT_PUBLIC_APP_ENV === "dev" ? "Test site" : process.env.NODE_ENV === "development" ? "This computer" : "Live site" };
}

const KEYS = ["popular", "announcement", "maintenance", "theme", "currency"];

/** { status, body } for one admin call. `who` is the checked email address. */
export async function adminCall({ method, view, before, body, env, who }) {
  if (method === "GET" && view === "me") return { status: 200, body: { email: who } };
  if (method === "GET" && view === "status") return { status: 200, body: await status(env) };
  if (!env.DB) return { status: 503, body: { error: "The database is not connected, so nothing can be read or saved." } };

  if (method === "GET") {
    if (view === "overview") return { status: 200, body: await overview(env.DB) };
    if (view === "settings") return { status: 200, body: clean(await loadSettings(env.DB)) };
    if (view === "activity") return { status: 200, body: await activity(env.DB, Number.isSafeInteger(before) && before > 0 ? before : 0) };
    return { status: 404, body: { error: "There is nothing here." } };
  }

  // A change starts from what is saved now, not from what the page showed, so two open tabs do not undo each other.
  if (!body || typeof body !== "object") return { status: 400, body: { error: "That change could not be read." } };
  const now = clean(await loadSettings(env.DB)), wanted = { ...now };
  for (const k of KEYS) if (k in body) wanted[k] = body[k];
  if (body.tool) {
    if (!anyTool(body.tool)) return { status: 400, body: { error: "There is no such tool." } };
    wanted.off = body.on === false ? [...now.off, body.tool] : now.off.filter((x) => x !== body.tool);
  }
  const next = clean(wanted);
  if (body.announcement?.on === true && !next.announcement.on) return { status: 400, body: { error: "Write the announcement first, then show it." } };
  if (body.announcement?.link && !next.announcement.link) return { status: 400, body: { error: "The link must be a page here, such as /panchang, or start with https://." } };
  const what = changes(now, next, nameOf, themeName);
  if (what.length) await saveSettings(env.DB, next, who, what);
  remember(next);
  return { status: 200, body: { settings: next, changed: what } };
}
