import Link from "next/link";
import Icon from "@/components/Icon";
import { BROWSE } from "./browse-cards.js";

// What people come with, as cards: each one opens the tool or the kind of tool that answers it. `off` are the tools the
// owner has switched off.
export default function ReadingCards({ off = [] }) {
  return (
    <section aria-labelledby="browse-h" className="aq-browse">
      <div className="container-bq">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <div><p className="aq-browse-over">Browse by category</p><h2 id="browse-h">Find the right reading, <em>for you</em></h2></div>
          <a href="#all-tools" className="aq-browse-all">View all tools<Icon name="arrowRight" size={16} aria-hidden /></a>
        </div>
        <ul>
          {BROWSE.filter((b) => !off.includes(b.page)).map((b) => (
            <li key={b.page}>
              <Link href={`/${b.page}`} prefetch={false} style={{ "--c": b.tone }}>
                <span className="aq-browse-icon" aria-hidden="true"><Icon name={b.icon} size={18} /></span>
                <b>{b.name}</b>
                <span className="aq-browse-go" aria-hidden="true"><Icon name="arrowRight" size={15} /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
