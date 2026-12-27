"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import { PEOPLE_KEY, birthOf, readPeople, removePerson, savePerson } from "@/lib/people.js";

// Saved birth details, so nobody types them twice: pick a person to fill the form, or save the form under a name. Two
// forms on one page share the list through the event below.
const EVENT = `${PEOPLE_KEY}-change`;
const read = () => { try { return readPeople(localStorage.getItem(PEOPLE_KEY)); } catch { return []; } };
const write = (list) => { try { localStorage.setItem(PEOPLE_KEY, JSON.stringify(list)); } catch { return false; } window.dispatchEvent(new Event(EVENT)); return true; };

export default function SavedPeople({ value, onPick }) {
  const [list, setList] = useState([]), [name, setName] = useState(""), [naming, setNaming] = useState(false), [said, setSaid] = useState("");
  useEffect(() => { const load = () => setList(read()); load(); window.addEventListener(EVENT, load); window.addEventListener("storage", load); return () => { window.removeEventListener(EVENT, load); window.removeEventListener("storage", load); }; }, []);
  const pick = (e, p) => { const panel = e.currentTarget.closest(".qt-panel"); if (panel) panel.dataset.filled = ""; /* CalcGate leaves these values in */ onPick(birthOf(p)); setSaid(`${p.name}'s details are filled in.`); };
  const save = () => {
    const next = savePerson(list, name, value);
    if (next === list) { setSaid(name.trim() ? "Fill in the date of birth first." : "Type a name first."); return; }
    setSaid(write(next) ? `${next[0].name} is saved in this browser.` : "This browser does not allow saving."); setName(""); setNaming(false);
  };
  return (
    <div className="grid gap-2 text-sm">
      {list.length > 0 && <ul className="flex flex-wrap gap-2" aria-label="Saved people">{list.map((p) => <li key={p.id} className="inline-flex items-center"><button type="button" className="pill !rounded-e-none" onClick={(e) => pick(e, p)}><Icon name="user" size={14} aria-hidden />{p.name}</button><button type="button" className="pill !rounded-s-none !border-s-0 !px-2" aria-label={`Remove ${p.name}`} onClick={() => { write(removePerson(list, p.id)); setSaid(`${p.name} is removed.`); }}><Icon name="x" size={14} aria-hidden /></button></li>)}</ul>}
      {naming ? <div className="flex flex-wrap items-center gap-2">
        {/* type="search" keeps this box out of the calculator's own fields and out of the saved history. */}
        <input type="search" autoFocus className="input min-w-0 flex-1 basis-40" maxLength={40} autoComplete="off" placeholder="Name, such as Mother" aria-label="Name to save these details under" value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); save(); } }} />
        <button type="button" className="btn btn-soft btn-sm" onClick={save}>Save</button><button type="button" className="btn btn-ghost btn-sm" onClick={() => setNaming(false)}>Cancel</button></div>
        : <div><button type="button" className="btn btn-soft btn-sm" onClick={() => { setNaming(true); setSaid(""); }}><Icon name="bookmark" size={15} aria-hidden />Save these details</button></div>}
      <p role="status" className="text-muted text-xs">{said || "Saved details stay in this browser only."}</p>
    </div>
  );
}
