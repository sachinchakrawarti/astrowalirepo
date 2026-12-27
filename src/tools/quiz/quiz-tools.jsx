"use client";

import { useEffect, useMemo, useState } from "react";
import { Panel, Segmented } from "../kit.jsx";
import { QUIZZES } from "@/lib/qubit/quizzes.js";
import "./quiz.css";

const shuffle = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/** A quiz with four answers to each question (the Ramayana, the Mahabharata, the Bible, world religions). */
export function KnowledgeQuiz({ id }) {
  const z = QUIZZES[id], [len, setLen] = useState("10"), [set, setSet] = useState(null), [i, setI] = useState(0), [pick, setPick] = useState(null), [score, setScore] = useState(0), [wrong, setWrong] = useState([]), [round, setRound] = useState(0);
  useEffect(() => { setSet(shuffle(z.list).slice(0, len === "all" ? undefined : Number(len)).map((q) => ({ ...q, options: shuffle(q.options) }))); setI(0); setPick(null); setScore(0); setWrong([]); }, [z, len, round]);
  const q = set?.[i] || (set ? null : { ...z.list[0] }), sum = useMemo(() => (set ? Math.round((100 * score) / set.length) : 0), [set, score]);
  if (!q) return (
    <div className="grid gap-5"><div className="qt-out p-6 text-center"><p className="text-6xl font-extrabold tabular-nums" style={{ color: "var(--tool)" }}>{score}/{set.length}</p><p className="mt-2 text-lg font-bold">{sum === 100 ? "All right!" : sum >= 80 ? "Very good." : sum >= 60 ? "Not bad. One more round?" : "A good start. Read the answers below and try again."}</p></div>
      {wrong.length > 0 && <Panel title="Look at these again"><ul className="grid gap-3">{wrong.map((w) => <li key={w.q} className="flex items-center gap-3 text-sm"><span><b className="block">{w.q}</b>{w.pic ? "" : `${w.right}. `}<span className="text-muted">{w.why}</span></span></li>)}</ul></Panel>}
      <button type="button" className="btn btn-primary justify-self-start" onClick={() => setRound(round + 1)}>New round</button></div>
  );
  const answer = (o) => { if (pick || !set) return; setPick(o); if (o === q.right) setScore(score + 1); else setWrong([...wrong, q]); };
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3"><Segmented label="Questions" value={len} onChange={setLen} options={[["10", "10 questions"], ["all", `All ${z.list.length}`]].map(([value, label]) => ({ value, label }))} /><span className="text-sm font-semibold tabular-nums">{i + 1} of {set?.length || 10}, {score} right</span></div>
      <p key={i} className="qz-ask" style={{ minHeight: "4rem" }}>{q.q}</p>
      <div className="grid gap-2.5 sm:grid-cols-2">{q.options.map((o) => <button key={o} type="button" className="qz-opt" disabled={!!pick} data-r={pick ? (o === q.right ? "good" : o === pick ? "bad" : "") : ""} onClick={() => answer(o)}>{o}</button>)}</div>
      <div className="min-h-24" aria-live="polite">{pick && <div className="grid gap-3"><p><b>{pick === q.right ? "Right. " : `No, it is: ${q.right}. `}</b>{q.why}</p><button type="button" className="btn btn-primary justify-self-start" onClick={() => { setI(i + 1); setPick(null); }}>{i + 1 < set.length ? "Next" : "See my score"}</button></div>}</div>
    </div>
  );
}
