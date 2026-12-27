// The city a page request seems to come from. Server only.
import { headers } from "next/headers";
import { getCf } from "./cf/env.js";
import { guessPlace } from "./place-guess.js";
import { visitor } from "./qubit-server.js";

export async function visitorPlace() {
  try {
    const [h, { cf, env }] = await Promise.all([headers(), getCf()]);
    const v = visitor({ headers: h }, cf, env);
    // Passed on by BookQubit but not with a key we trust: what Cloudflare says is then about BookQubit, not the visitor.
    if (h.get("x-aq-visitor") && !(env.AQ_PROXY_KEY && h.get("x-aq-key") === env.AQ_PROXY_KEY)) return null;
    return guessPlace(v);
  } catch { return null; }
}
