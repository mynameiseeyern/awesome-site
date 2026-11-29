"use client";
import { useState } from "react";

// A cup on the desk next to the portrait, seen from above. Steam drifts up while it
// sits there. Tap it and the cup is drunk, then poured again as the next order.
type Order = { name: string; art: "heart" | "tulip" | "none"; crema: string; small?: boolean };

const orders: Order[] = [
  { name: "Flat white", art: "heart", crema: "#B97A4A" },
  { name: "Magic", art: "tulip", crema: "#A86A3C", small: true },
  { name: "Long black", art: "none", crema: "#5A3420" },
  { name: "Piccolo", art: "heart", crema: "#A4673A", small: true },
];

const milk = "#F6EBDD";

function Art({ kind }: { kind: Order["art"] }) {
  if (kind === "heart")
    return <path d="M50 66 C38 58 31 51 31 43 C31 36 37 32 43 33 C47 34 49 37 50 40 C51 37 53 34 57 33 C63 32 69 36 69 43 C69 51 62 58 50 66 Z" fill={milk} />;
  if (kind === "tulip")
    return (
      <g fill={milk}>
        <path d="M50 40 C45 38 42 35.5 42.5 33 C43 30.5 46.5 30 50 32.5 C53.5 30 57 30.5 57.5 33 C58 35.5 55 38 50 40 Z" />
        <path d="M50 53 C42 50.5 37 47 37.5 43.5 C38 41 41.5 40.5 45 42 Q48.5 43.5 50 46 Q51.5 43.5 55 42 C58.5 40.5 62 41 62.5 43.5 C63 47 58 50.5 50 53 Z" />
        <path d="M50 67 C40 64 33.5 60 34 55.5 C34.5 52.5 39 52 43.5 54 Q48 56 50 59 Q52 56 56.5 54 C61 52 65.5 52.5 66 55.5 C66.5 60 60 64 50 67 Z" />
        <path d="M50 30 L50 71" stroke={milk} strokeWidth="1.2" />
      </g>
    );
  return null;
}

export function Coffee() {
  const [n, setN] = useState(0);
  const [drinking, setDrinking] = useState(false);
  const o = orders[n % orders.length];

  function next() {
    if (drinking) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return setN((v) => v + 1);
    setDrinking(true);
    // Drink, then pour the next one once the cup is empty.
    setTimeout(() => {
      setN((v) => v + 1);
      setDrinking(false);
    }, 650);
  }

  return (
    <div className="coffee">
      <button
        type="button"
        className={`brew${drinking ? " drinking" : ""}${o.small ? " small" : ""}`}
        onClick={next}
        aria-label={`A ${o.name.toLowerCase()}. Tap to pour another.`}
      >
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <radialGradient id="cup-shade" cx="42%" cy="38%" r="70%">
              <stop offset="0" stopColor="#fff" />
              <stop offset="1" stopColor="#E9E6E0" />
            </radialGradient>
            <radialGradient id="crema-glow" cx="50%" cy="50%" r="50%">
              <stop offset=".72" stopColor="#000" stopOpacity="0" />
              <stop offset="1" stopColor="#2a160b" stopOpacity=".35" />
            </radialGradient>
          </defs>
          {/* saucer */}
          <circle cx="60" cy="62" r="54" className="saucer" />
          <circle cx="60" cy="62" r="40" className="saucer-ring" />
          {/* handle */}
          <rect x="94" y="54" width="22" height="13" rx="6.5" fill="url(#cup-shade)" stroke="rgba(0,0,0,.08)" />
          {/* cup */}
          <circle cx="60" cy="60" r="38" fill="url(#cup-shade)" stroke="rgba(0,0,0,.08)" />
          <g className="drink" key={n}>
            <circle cx="60" cy="60" r="31" fill={o.crema} />
            <circle cx="60" cy="60" r="31" fill="url(#crema-glow)" />
            <g className="art" transform="translate(10 10)">
              <Art kind={o.art} />
            </g>
          </g>
          <circle cx="60" cy="60" r="31" fill="none" stroke="rgba(0,0,0,.12)" />
        </svg>
        <span className="brew-steam" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>
      <p className="coffee-tag" aria-live="polite">
        <span>No. {String(n + 1).padStart(2, "0")}</span> {o.name}
      </p>
    </div>
  );
}
