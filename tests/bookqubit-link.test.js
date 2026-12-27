// This site links to one BookQubit only (lib/bookqubit.js).
import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { menuHref } from "@/lib/app-address.js";
import { appOf, isOurs } from "@/lib/app-of.js";
import { BQ_HOME, BQ_HOST } from "@/lib/bookqubit.js";

const files = (dir) => readdirSync(dir).flatMap((f) => { const p = path.join(dir, f); return statSync(p).isDirectory() ? files(p) : /\.jsx?$/.test(f) ? [p] : []; });

describe("the connection to BookQubit", () => {
  it("sends every app of the menu to the same BookQubit", () => {
    expect(BQ_HOME).toBe("https://bookqubit-dev.sachinchakrawarti03.workers.dev/en");
    expect(menuHref({ id: "books" })).toBe(BQ_HOME);
    expect(menuHref({ id: "comics", path: "comics" }, { books: BQ_HOME, astroqubit: "/" })).toBe(`${BQ_HOME}/comics`);
    expect(menuHref({ id: "astroqubit", path: "astroqubit" }, { astroqubit: "/" })).toBe("/");
  });
  it("names no other BookQubit address anywhere in the code", () => {
    const bad = files("src").filter((f) => /https:\/\/(?!astroqubit\.)(www\.|[a-z]+\.)?bookqubit\.com/.test(readFileSync(f, "utf8")));
    expect(bad).toEqual([]);
  });
  it("knows that site's pages by the app they belong to", () => {
    expect(isOurs(BQ_HOST, "localhost")).toBe(true);
    expect(appOf(BQ_HOST, "/en")).toBe("books");
    expect(appOf(BQ_HOST, "/en/comics")).toBe("comics");
    expect(appOf("localhost", "/panchang")).toBe("astroqubit");
  });
});
