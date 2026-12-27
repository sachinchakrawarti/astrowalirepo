import { MOVED } from "./qubit-tools-moved.js";

/**
 * Where an old address leads now, or null when the page is where it always was. Pure, so it is tested without Next.
 * These tools used to be the Astro section of QubitTools, so its addresses are understood here too: /astro was the
 * section's home, and /en/qubittools/<page> the long form of every page.
 */
export function movedPath(pathname) {
  const old = /^\/[a-z]{2}\/(?:qubittools|astroqubit)(?:\/(.*?))?\/?$/.exec(pathname);
  const name = old ? old[1] || "" : pathname.replace(/^\/|\/$/g, "");
  const to = name === "astro" ? "/" : Object.hasOwn(MOVED, name) ? `/${MOVED[name]}` : `/${name}`;
  return to === pathname ? null : to;
}
