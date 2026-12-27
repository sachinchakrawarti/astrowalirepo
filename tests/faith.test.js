// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import React from "react";
import { renderToString } from "react-dom/server";
import { WORLD_TOOLS } from "../src/lib/qubit-tools-world.js";
import { QUIZZES } from "../src/lib/qubit/quizzes.js";
import * as D from "../src/lib/qubit/faith-dates.js";
import * as F from "../src/lib/qubit/faith-texts.js";
import { gregToJdn } from "../src/lib/qubit/calendars.js";

vi.mock("@/tools/utils.js", () => ({ copyText: async () => {}, saveBlob: () => {} }));
vi.stubGlobal("React", React);
const { FAITH } = await import("../src/tools/faith/faith-specs.js");
const C = { ...(await import("../src/tools/quiz/quiz-tools.jsx")), ...(await import("../src/tools/faith/faith-tools.jsx")) };
const html = (K, p = {}) => renderToString(React.createElement(K, p)), JUNK = /NaN|undefined|\[object|Invalid Date/, day = (j) => D.long(j);
const first = (t) => Object.fromEntries(t.fields.map((f) => [f.k, f.d ?? (f.t === "check" ? false : f.t === "pick" ? (Array.isArray(f.o[0]) ? f.o[0][0] : f.o[0]) : "")]));

describe("the form tools", () => {
  it("answer for every tool and every choice", async () => {
    for (const [id, t] of Object.entries(FAITH)) {
      expect(WORLD_TOOLS.some((x) => x.id === id), id).toBe(true);
      const v = first(t), tries = [v, ...t.fields.filter((f) => f.t === "pick" && f.o.length < 25).flatMap((f) => f.o.map((o) => ({ ...v, [f.k]: Array.isArray(o) ? o[0] : o })))];
      for (const q of tries) { const b = (await t.run(q)).filter(Boolean); expect(b.length, id).toBeGreaterThan(0); expect(JSON.stringify(b), id).not.toMatch(JUNK); }
    }
  }, 120000);
});
describe("faith", () => {
  it("has whole texts", () => { expect(F.CHALISA).toHaveLength(43); expect(F.NAMES99).toHaveLength(99); expect(F.GITA_CHAPTERS.reduce((s, c) => s + Number(c[3]), 0)).toBe(700); expect(F.BIBLE.reduce((s, b) => s + b.n, 0)).toBe(1189); expect(F.TIRTHANKARA).toHaveLength(24); expect(new Set(F.SAMVATSARA).size).toBe(60); });
  it("keeps the Hebrew calendar like the browser does", () => { const f = new Intl.DateTimeFormat("en-u-ca-hebrew-nu-latn", { year: "numeric", day: "numeric", timeZone: "UTC" }); for (let j = gregToJdn(1990, 1, 1); j < gregToJdn(2050, 1, 1); j += 17) { const p = Object.fromEntries(f.formatToParts(new Date((j - 2440587.5) * 864e5)).map((x) => [x.type, x.value])), h = D.toHebrew(j); expect([h.y, h.d]).toEqual([Number(p.year), Number(p.day)]); expect(D.fromHebrew(h.y, h.month, h.d)).toBe(j); } });
  it("knows the moving days", () => { expect([2026, 2027].map((y) => day(D.westEaster(y)))).toEqual(["5 April 2026", "28 March 2027"]); expect(day(D.eastEaster(2027))).toBe("2 May 2027"); const n = (l, x) => day(l.find((q) => q.name.startsWith(x)).j), l = D.allFaithDays(2027); expect(n(D.jewishDays(2027), "Rosh")).toBe("2 October 2027"); expect(n(D.jewishDays(2027), "Passover")).toBe("22 April 2027"); expect(n(l, "Diwali")).toBe("29 October 2027"); expect(n(l, "Mahavira")).toBe("29 October 2027"); expect(D.toNanakshahi({ y: 2027, m: 3, d: 14 })).toMatchObject({ y: 559, name: "Chet", d: 1 }); });
  it("shares out a reading plan", () => { const p = D.readingPlan(F.BIBLE, 365); expect(p.total).toBe(1189); expect(p.days).toHaveLength(365); expect(p.days[0]).toContain("Genesis 1"); expect(p.days.at(-1)).toContain("22"); });
});

describe("the festival pages", () => {
  it("names a festival every page can actually work out", async () => {
    const { kitTools } = await import("@/lib/qubit-tools-kits.js");
    const { FESTIVAL_LIST } = await import("@/lib/qubit-kits/faith.js");
    const { allFaithDays } = await import("@/lib/qubit/faith-dates.js");
    const { PLACES } = await import("@/lib/qubit/calendars.js");
    const names = new Set(Object.values(allFaithDays(2027, PLACES[0])).map((d) => d.name));
    for (const f of FESTIVAL_LIST) expect(names.has(f.name), f.name).toBe(true);
    for (const t of kitTools().filter((x) => x.kit === "festivalDate")) expect(names.has(t.p.name), t.id).toBe(true);
  }, 60000);
  it("works out the festivals people look up", async () => {
    const { allFaithDays } = await import("@/lib/qubit/faith-dates.js");
    const { PLACES, jdnToGreg } = await import("@/lib/qubit/calendars.js");
    const days = Object.values(allFaithDays(2027, PLACES[0]));
    const on = (name) => { const d = days.find((x) => x.name === name); return d && jdnToGreg(d.j); };
    // Christmas is fixed, and Easter 2027 is 28 March by the western reckoning.
    expect(on("Christmas Day")).toMatchObject({ y: 2027, m: 12, d: 25 });
    expect(on("Easter Sunday")).toMatchObject({ y: 2027, m: 3, d: 28 });
    // Diwali 2027 falls in late October or early November, never outside it.
    const diwali = on("Diwali (Lakshmi Puja)");
    expect([10, 11]).toContain(diwali.m);
    // Every festival lands inside the year asked for.
    for (const d of days) expect(jdnToGreg(d.j).y, d.name).toBe(2027);
  }, 60000);
});

describe("the quizzes and screens", () => {
  it("have four different answers", () => { for (const [id, z] of Object.entries(QUIZZES)) for (const q of z.list) { expect(new Set(q.options).size, `${id}: ${q.q}`).toBe(4); expect(q.options).toContain(q.right); expect(q.why).toBeTruthy(); } });
  it("open without junk", () => {
    for (const id of Object.keys(QUIZZES)) expect(html(C.KnowledgeQuiz, { id }), id).not.toMatch(JUNK);
    for (const K of ["ChalisaReader", "RosaryGuide", "PujaList", "PrayerJournal"]) expect(html(C[K]), K).not.toMatch(JUNK);
    for (const [K, ids] of Object.entries({ BeadCounter: ["mantra-jaap-counter", "navkar-mantra-counter", "waheguru-simran-counter", "buddhist-mala-counter"], VerseOfDay: ["bible-verse-of-the-day", "bhagavad-gita-verse-of-the-day"], BellTimer: ["om-chanting-timer", "meditation-bell-timer"], Browse: "hindu-mantras-with-meaning hindu-gods-guide bhagavad-gita-chapters-summary solah-sanskar-list hindu-pilgrimage-guide 99-names-of-allah daily-duas salah-rakat-guide sikh-gurus-guide mool-mantar-meaning eightfold-path-guide 24-tirthankaras-list religious-greetings-guide place-of-worship-etiquette".split(" ") })) for (const id of ids) expect(html(C[K], { id }), id).not.toMatch(JUNK);
  });
});
