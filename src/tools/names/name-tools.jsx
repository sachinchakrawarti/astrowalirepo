"use client";

import "../horoscope/horoscope.css";
import { useState } from "react";
import { CopyButton, Field, Panel } from "../kit.jsx";
import { FLAMES, flames, letterGame, nameMatch } from "@/lib/qubit/name-games.js";

// The games for two names. The names stay in this browser.
const FUN = "It is a game with letters. It knows nothing about the two people, so do not let it decide anything.";
const BANDS = {
  love: [[80, "Hearts all over the page", "The letters could hardly agree more."], [60, "A lovely match", "Plenty in common, with a little left to discover."], [40, "Room to grow", "Good things often start as a slow spark."], [0, "Opposites, perhaps", "The letters are shy. People need not be."]],
  friend: [[80, "Friends for life", "The kind who finish each other's sentences."], [60, "Great company", "You would share the last samosa."], [40, "Good to know you", "One long walk away from being close."], [0, "A friendship to build", "Somebody has to send the first message."]],
};
const GAMES = { "love-calculator": ["LOVES", "love", "Love"], "friendship-calculator": ["FRIENDS", "friend", "Friendship"] };

function useNames() {
  const [a, setA] = useState("Asha"), [b, setB] = useState("Rohan");
  const form = <Panel title="Two names"><div className="grid gap-4 sm:grid-cols-2">{[["First name", a, setA], ["Second name", b, setB]].map(([l, v, set]) => <Field key={l} label={l}><input className="input w-full" value={v} maxLength={50} autoComplete="off" onChange={(e) => set(e.target.value)} /></Field>)}</div><p className="text-muted mt-3 text-xs">Use letters from A to Z. A full name and a short name can give different answers.</p></Panel>;
  return [a.trim(), b.trim(), form];
}
const Sheet = ({ children }) => <Panel title="Result" out>{children || <p className="text-muted">Type two names with letters from A to Z.</p>}</Panel>;
const Lead = ({ big, title, children }) => <div className="flex flex-wrap items-center gap-5"><span key={big} className="nm-pop">{big}</span><div className="min-w-0 flex-1 basis-56"><h3 className="text-xl font-extrabold">{title}</h3><div className="mt-1 text-sm">{children}</div></div></div>;

/** The love and the friendship percentage, with the sum written out. */
export function NamePercent({ id }) {
  const [word, kind, label] = GAMES[id], [a, b, form] = useNames(), r = letterGame(a, b, word), band = r && BANDS[kind].find(([from]) => r.score >= from);
  return (
    <div className="grid gap-5">
      {form}
      <Sheet>{r && <div className="grid gap-5">
        <Lead big={`${r.score}%`} title={band[1]}><p>{band[2]}</p></Lead>
        <div className="grid gap-2"><h3 className="text-sm font-bold">How it was counted</h3>
          <div className="overflow-x-auto"><table className="text-center text-sm tabular-nums"><thead><tr>{[...word].map((ch, i) => <th key={i} scope="col" className="px-2 py-1">{ch}</th>)}</tr></thead><tbody>{r.rows.map((row, i) => <tr key={i}>{row.map((n, k) => <td key={k} className="px-1 py-1"><span className="fl-c">{n}</span></td>)}</tr>)}</tbody></table></div>
          <p className="text-muted text-sm">The first row says how often each letter of {word} is in the two names. Neighbours are then added, down to one digit each, until two digits are left.</p></div>
        <div><CopyButton text={`${a} and ${b}: ${label.toLowerCase()} ${r.score}%. ${band[1]}.`} label="Copy result" /></div>
      </div>}</Sheet>
      <p className="text-muted text-xs">{FUN}</p>
    </div>
  );
}

export function Flames() {
  const [a, b, form] = useNames(), r = flames(a, b);
  return (
    <div className="grid gap-5">
      {form}
      <Sheet>{r && (r.win ? <div className="grid gap-5">
        <Lead big={r.win[0]} title={r.win[1]}><p>{r.win[2]}</p></Lead>
        <ul className="flex flex-wrap gap-2" aria-label={`FLAMES, with ${r.win[1]} left`}>{FLAMES.map(([ch, name], i) => <li key={ch} className="grid justify-items-center gap-1 text-xs"><span className="fl-l" style={{ "--i": i }} data-out={ch !== r.win[0]} data-win={ch === r.win[0] || undefined}>{ch}</span>{name}</li>)}</ul>
        <div className="grid gap-2"><h3 className="text-sm font-bold">Letters both names share are crossed out</h3>{r.names.map((l, i) => <p key={i} className="flex flex-wrap gap-1">{l.map((x, k) => <span key={k} className="fl-c" data-out={x.out}>{x.ch}</span>)}</p>)}
          <p className="text-muted text-sm">{r.count} {r.count === 1 ? "letter is" : "letters are"} left. Counting round the word by {r.count} takes out {r.order.join(", ")}.</p></div>
        <div><CopyButton text={`FLAMES for ${a} and ${b}: ${r.win[1]}.`} label="Copy result" /></div>
      </div> : <p>Every letter is crossed out, so there is nothing left to count. Try full names.</p>)}</Sheet>
      <p className="text-muted text-xs">{FUN}</p>
    </div>
  );
}

const SAY = (p) => (p >= 95 ? "friendly numbers, easy together" : p >= 85 ? "the same number, much in common" : p >= 60 ? "neutral, it is up to you" : "different speeds, needs patience");
export function NameMatch() {
  const [a, b, form] = useNames(), r = nameMatch(a, b);
  return (
    <div className="grid gap-5">
      {form}
      <Sheet>{r && <div className="grid gap-5">
        <Lead big={`${r.score}%`} title={r.score >= 85 ? "Names in tune" : r.score >= 65 ? "A good match with some work" : "Different by nature"}><p>From the name numbers of {a} and {b}.</p></Lead>
        <ul className="grid gap-2 text-sm">{r.parts.map((p) => <li key={p.label} className="border-b border-[var(--line)] pb-2 last:border-0"><b>{p.label} {p.a} and {p.b}</b> <span className="text-muted">({p.what})</span><br />{SAY(p.pts)}</li>)}</ul>
        <div><CopyButton text={`Name compatibility of ${a} and ${b}: ${r.score}%`} label="Copy result" /></div>
      </div>}</Sheet>
      <p className="text-muted text-xs">Letters become numbers with the Pythagorean chart. The score is our own: expression counts 50%, soul urge 30% and personality 20%. {FUN}</p>
    </div>
  );
}
