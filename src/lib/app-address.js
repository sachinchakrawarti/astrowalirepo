// Where each app of the BookQubit family lives, seen from here: all of them on the one BookQubit in bookqubit.js.
import { BQ_HOME } from "./bookqubit.js";

export const LIVE = process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_APP_ENV !== "dev";

/** A line of the app menu. `hrefs` are the caller's own addresses; any other app is a page of BookQubit (/en/comics). */
export const menuHref = (app, hrefs = {}) => hrefs[app.id] || (app.path ? `${BQ_HOME}/${app.path}` : BQ_HOME);

// The browser fetches BookQubit's home while the reader is still pressing its link, so it is there on release (Chrome and
// Edge; others ignore it). The home only: nothing else is worth fetching on a guess.
export const PREFETCH_RULES = { prefetch: [{ source: "document", where: { href_matches: [BQ_HOME] }, eagerness: "moderate" }] };
