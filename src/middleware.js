import { NextResponse } from "next/server";
import { movedPath } from "./lib/routing.js";

// Every page has a short address (/panchang, /daily-horoscope). Old and long ones move there for good (lib/routing.js).
export function middleware(request) {
  const to = movedPath(request.nextUrl.pathname);
  if (to) {
    const url = request.nextUrl.clone();
    url.pathname = to;
    return NextResponse.redirect(url, 308);
  }
  const headers = new Headers(request.headers);
  headers.set("x-bq-lang", "en"); // the pages are in English, whatever language is saved for BookQubit
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ["/((?!_next/|api/|icons/|favicon\\.ico|robots\\.txt|sitemap\\.xml|llms\\.txt|llms-full\\.txt).*)"] };
