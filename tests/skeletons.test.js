// Every page gets the loading placeholder of its own shape, and each placeholder draws.
import { describe, it, expect, vi } from "vitest";
import React from "react";
import { renderToString } from "react-dom/server";
import { TOOL_CATEGORIES } from "../src/lib/qubit-tools.js";

vi.stubGlobal("React", React);
const { SkeletonFor, skeletonKind } = await import("../src/components/PageSkeletons.jsx");

describe("loading placeholders", () => {
  it("fit the page that is being opened", () => {
    for (const c of TOOL_CATEGORIES) expect(skeletonKind(`/${c.id}`), c.id).toBe("kind");
    const want = { "/": "home", "/zodiac-sign": "tool", "/tarot-reading": "tool", "/history": "account", "/account": "account", "/login": "login", "/about": "text", "/a/b": "text" };
    for (const [path, kind] of Object.entries(want)) expect(skeletonKind(path), path).toBe(kind);
  });
  it("draw without errors, with the sky on the home and tool pages", () => {
    for (const kind of ["home", "kind", "tool", "account", "login", "text"]) {
      const html = renderToString(React.createElement(SkeletonFor, { kind }));
      expect(html, kind).toContain("data-bq-loading");
      expect(html, kind).not.toMatch(/undefined|NaN|\[object/);
      if (kind === "home" || kind === "tool") expect(html, kind).toContain("sky-planet");
    }
  });
});
