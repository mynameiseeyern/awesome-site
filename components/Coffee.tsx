"use client";
import { useEffect, useRef, useState } from "react";

// A cup on the desk next to the portrait, seen from above. Steam drifts up while it
// sits there. Tap it and the cup is drunk, then poured again as the next order.
type Order = { name: string; art: "heart" | "tulip" | "rosetta" | "swan" | "rabbit"; crema: string; small?: boolean };

const orders: Order[] = [
  { name: "Flat white", art: "heart", crema: "#B97A4A" },
  { name: "Magic", art: "tulip", crema: "#A86A3C", small: true },
  { name: "Latte", art: "rosetta", crema: "#B67646" },
  { name: "Cappuccino", art: "swan", crema: "#A86B3E" },
  { name: "Piccolo", art: "rabbit", crema: "#A4673A", small: true },
];

const milk = "#F6EBDD";

// The latte art is poured, not drawn: a stream lands on the crema, milk spreads out as a
// blob, then a drag-through pulls it into shape. Coordinates are a 100 × 100 box around the cup.
const HEART = "M50 66 C38 58 31 51 31 43 C31 36 37 32 43 33 C47 34 49 37 50 40 C51 37 53 34 57 33 C63 32 69 36 69 43 C69 51 62 58 50 66 Z";
const BLOB = "M50 65 C40 65 33 57.5 33 48 C33 40 38 33 44 31.6 C46 31.2 48 31 50 31 C52 31 54 31.2 56 31.6 C62 33 67 40 67 48 C67 57.5 60 65 50 65 Z";
const PULL = "M50 67 C39 62 32 55 32 46 C32 38 37 33 43 32.4 C46.5 32.6 48.6 34.5 50 36 C51.4 34.5 53.5 32.6 57 32.4 C63 33 68 38 68 46 C68 55 61 62 50 67 Z";

// One rosetta leaf: a thin crescent, centred on (cx, y), whose tips curl up towards the heart.
const leaf = (cx: number, y: number, w: number) =>
  `M${cx - w} ${y - 3} Q${cx - w * 0.5} ${y + 3.4} ${cx} ${y + 3.2} Q${cx + w * 0.5} ${y + 3.4} ${cx + w} ${y - 3} Q${cx + w * 0.45} ${y + 0.6} ${cx} ${y + 0.4} Q${cx - w * 0.45} ${y + 0.6} ${cx - w} ${y - 3} Z`;
const ROSETTA = [5.5, 9.5, 12.5, 14.2, 15, 14.6, 13.4, 11.4, 8.8];
const d = (s: number) => ({ ["--d" as string]: `${s}s` });

function Art({ kind }: { kind: Order["art"] }) {
  if (kind === "heart")
    return (
      <g className="latte heart" fill={milk}>
        <g className="milk">
          <path d={HEART}>
            <animate
              attributeName="d"
              begin="indefinite"
              dur="2.3s"
              fill="freeze"
              values={`${BLOB};${BLOB};${PULL};${HEART}`}
              keyTimes="0;0.6;0.8;1"
              calcMode="spline"
              keySplines="0 0 1 1;.4 0 .2 1;.4 0 .2 1"
            />
          </path>
        </g>
        <path className="through" d="M50 34 L50 67" stroke={milk} strokeWidth="1.4" strokeLinecap="round" fill="none" pathLength={1} />
        <circle className="stream" cx="50" cy="48" r="2.6" />
      </g>
    );
  if (kind === "tulip")
    return (
      <g className="latte tulip" fill={milk}>
        <g className="tl a"><path d="M50 40 C45 38 42 35.5 42.5 33 C43 30.5 46.5 30 50 32.5 C53.5 30 57 30.5 57.5 33 C58 35.5 55 38 50 40 Z" /></g>
        <g className="tl b"><path d="M50 53 C42 50.5 37 47 37.5 43.5 C38 41 41.5 40.5 45 42 Q48.5 43.5 50 46 Q51.5 43.5 55 42 C58.5 40.5 62 41 62.5 43.5 C63 47 58 50.5 50 53 Z" /></g>
        <g className="tl c"><path d="M50 67 C40 64 33.5 60 34 55.5 C34.5 52.5 39 52 43.5 54 Q48 56 50 59 Q52 56 56.5 54 C61 52 65.5 52.5 66 55.5 C66.5 60 60 64 50 67 Z" /></g>
        <path className="through" d="M50 30 L50 71" stroke={milk} strokeWidth="1.2" strokeLinecap="round" fill="none" pathLength={1} />
        <circle className="stream" cx="50" cy="60" r="2.6" />
      </g>
    );
  if (kind === "rosetta")
    // Wiggle while pulling back: leaves stack up from the pour point, then a small
    // heart, then the drag-through back down the middle.
    return (
      <g className="latte rosetta" fill={milk}>
        {ROSETTA.map((w, i) => (
          <path key={i} className="pop" style={d(0.3 + i * 0.14)} d={leaf(50 + (i % 2 ? 1 : -1), 67 - i * 4.1, w)} />
        ))}
        <path className="pop" style={d(1.6)} d="M50 32 C46.5 29.5 45 27.5 45.5 25.5 C46 23.5 48.5 23.5 50 25.5 C51.5 23.5 54 23.5 54.5 25.5 C55 27.5 53.5 29.5 50 32 Z" />
        <path className="draw" style={d(1.85)} d="M50 26 Q49.3 50 50 71" stroke={milk} strokeWidth="1.2" strokeLinecap="round" fill="none" pathLength={1} />
        <circle className="stream rise" cx="50" cy="66" r="2.6" />
      </g>
    );
  if (kind === "swan")
    // A rosetta wing, a heart for the body, then the neck drawn up and the head set down.
    return (
      <g className="latte swan" fill={milk}>
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i} transform={`rotate(${34 + i * 3} ${45 - i * 1.9} ${64 - i * 4.3})`}>
            <path className="pop" style={d(0.3 + i * 0.15)} d={leaf(45 - i * 1.9, 64 - i * 4.3, 12.5 - i * 1.1)} />
          </g>
        ))}
        <path className="pop" style={d(1.2)} d="M53 68 C46 64 43 59 44 54.5 C45 51 49 50.5 52 52.5 C55 50.5 59.5 51 60.5 54.5 C61.5 59 59 64 53 68 Z" />
        <path className="draw" style={d(1.55)} d="M55 53 C61 48 64 41 60.5 36.5 C58 33.5 54 34 53 36.5" stroke={milk} strokeWidth="2.4" strokeLinecap="round" fill="none" pathLength={1} />
        <ellipse className="pop" style={d(2)} cx="53.6" cy="37.6" rx="3.1" ry="2.3" />
        <circle className="stream sit" cx="53" cy="60" r="2.6" />
      </g>
    );
  if (kind === "rabbit")
    // A round head first, then each ear pulled up out of it, then a face.
    return (
      <g className="latte rabbit" fill={milk}>
        <g transform="rotate(-14 44 47)">
          <ellipse className="ear" style={d(1.15)} cx="44" cy="35.5" rx="3.8" ry="12" />
        </g>
        <g transform="rotate(14 56 47)">
          <ellipse className="ear" style={d(1.5)} cx="56" cy="35.5" rx="3.8" ry="12" />
        </g>
        <circle className="pop slow" style={d(0.3)} cx="50" cy="56" r="12.5" />
        <g className="pop" style={d(1.95)} fill="currentColor">
          <circle cx="45.6" cy="54" r="1.35" />
          <circle cx="54.4" cy="54" r="1.35" />
          <ellipse cx="50" cy="58.6" rx="1.7" ry="1.1" />
        </g>
        <circle className="stream sit" cx="50" cy="56" r="2.6" />
      </g>
    );
  return null;
}

export function Coffee() {
  const [n, setN] = useState(0);
  const [drinking, setDrinking] = useState(false);
  const o = orders[n % orders.length];
  const svg = useRef<SVGSVGElement>(null);

  // Start the SMIL morph each time a new drink is poured (CSS handles the rest).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    svg.current?.querySelectorAll<SVGAnimationElement>("animate").forEach((a) => a.beginElement());
  }, [n]);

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
        <svg ref={svg} viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <radialGradient id="cup-shade" cx="42%" cy="38%" r="70%">
              <stop offset="0" stopColor="#fff" />
              <stop offset="1" stopColor="#E9E6E0" />
            </radialGradient>
            <radialGradient id="crema-glow" cx="50%" cy="50%" r="50%">
              <stop offset=".72" stopColor="#000" stopOpacity="0" />
              <stop offset="1" stopColor="#2a160b" stopOpacity=".35" />
            </radialGradient>
            <clipPath id="liquid" clipPathUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="30.5" />
            </clipPath>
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
            <g className="art" transform="translate(10 10)" clipPath="url(#liquid)" style={{ color: o.crema }}>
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
