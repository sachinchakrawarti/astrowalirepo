"use client";

// The twelve signs as a way into today's horoscope. The sign is kept where the horoscope page looks for it, so that page
// opens on the reading for it.
import Link from "next/link";

const SIGNS = "Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius Capricorn Aquarius Pisces".split(" "), GLYPH = [..."♈♉♊♋♌♍♎♏♐♑♒♓"];
const DATES = "21 Mar|20 Apr|21 May|21 Jun|23 Jul|23 Aug|23 Sep|23 Oct|22 Nov|22 Dec|20 Jan|19 Feb".split("|");
const keep = (sign) => { try { localStorage.setItem("qt-sign", JSON.stringify({ sign, z: "w" })); } catch { /* not kept */ } };

export default function SignRow() {
  return (
    <ul className="aq-signs">
      {SIGNS.map((s, i) => (
        <li key={s}>
          <Link href="/daily-horoscope" prefetch={false} onClick={() => keep(i)} data-element={i % 4}>
            <span aria-hidden="true">{GLYPH[i]}{"\uFE0E"}</span><b>{s}</b><small>from {DATES[i]}</small>
          </Link>
        </li>
      ))}
    </ul>
  );
}
