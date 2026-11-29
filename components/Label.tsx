import { useId } from "react";
import type { CaseStudy } from "@/content/case-studies";
import { cardArt } from "@/content/card-art";
import "@/app/coffee-card.css";

// The case study's coffee card, after specialty roasters' tasting cards: a red arrow and tasting notes,
// the blend as a dot grid, a roaster's stamp, a big three-letter origin code, and a ruled spec table.
// The card is tinted from the project's own colour (content/card-art.ts).

const codes: Record<string, string> = {
  dibby: "DBY",
  picasso: "PCS",
  clarion: "CLR",
  "provisioning-portal": "PRV",
  iris: "IRS",
  chameleon: "CHM",
  "westpac-health-claiming": "WHC",
  "merchant-experience-app": "MXA",
  xoda: "XDA",
};

export function Label({ cs }: { cs: CaseStudy }) {
  const L = cs.label;
  const blend: [string, number][] = [
    ["Research", cs.blend.research],
    ["Systems", cs.blend.systems],
    ["UI", cs.blend.ui],
    ["Code", cs.blend.code],
  ];
  const colour = cardArt[cs.slug]?.plate ?? "#2A2B2E";
  const code = codes[cs.slug] ?? cs.title.replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase();
  return (
    <aside className="ccard" aria-label="Project label" style={{ ["--cc" as string]: colour }}>
      <div className="cc-top">
        <Arrow />
        <span>Tasting notes</span>
      </div>
      <p className="cc-notes">{cs.notes.join(", ")}</p>

      <div className="cc-grid">
        <ul className="cc-attrs" aria-hidden="true">
          {blend.map(([k]) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
        <div className="cc-dots" role="img" aria-label={"The blend: " + blend.map(([k, v]) => `${k} ${v}%`).join(", ")}>
          {blend.map(([k, v]) => (
            <div key={k}>
              {Array.from({ length: 10 }, (_, i) => (
                <i key={i} className={i < Math.round(v / 10) ? "on" : ""} />
              ))}
              <b>{v}</b>
            </div>
          ))}
        </div>
        <Stamp />
      </div>

      <span className="cc-k">Origin</span>
      <div className="cc-code" aria-label={cs.title}>{code}</div>
      <div className="cc-sub">{cs.title}</div>
      <div className="cc-origin">{L.origin}</div>

      <dl className="cc-table">
        <div className="by">
          <dt>By</dt>
          <dd>
            <span className="cc-sign">Ee</span>
            <small>{L.producer}</small>
          </dd>
        </div>
        <div>
          <dt><Up />Variety</dt>
          <dd>{L.varietal}</dd>
        </div>
        <div>
          <dt>Processing</dt>
          <dd>{L.process}</dd>
        </div>
        <div>
          <dt><Up />Altitude</dt>
          <dd>{L.altitude}</dd>
        </div>
        <div>
          <dt>Harvest</dt>
          <dd>{L.harvest}</dd>
        </div>
        <div>
          <dt><Up />Roast</dt>
          <dd>{L.roast}</dd>
        </div>
      </dl>
      <div className="cc-foot">
        <span>Lot {L.lot}</span>
        <span>eeyernng.com</span>
      </div>
    </aside>
  );
}

const Arrow = () => (
  <svg className="cc-arrow" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M1 3h5V0l7 7-7 7v-3H1z" />
  </svg>
);

const Up = () => (
  <svg className="cc-up" viewBox="0 0 8 8" aria-hidden="true">
    <path d="M4 0l4 6H0z" />
  </svg>
);

// The roaster's stamp: a ring of text around a monogram, slightly rotated, in the card's red.
function Stamp() {
  const id = "cc-ring" + useId().replace(/:/g, "");
  return (
    <svg className="cc-stamp" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <path id={id} d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0" />
      </defs>
      <circle cx="50" cy="50" r="47" />
      <circle cx="50" cy="50" r="26" />
      <text>
        <textPath href={`#${id}`} startOffset="0">EE YERN NG · DESIGN &amp; ROASTERS ·</textPath>
      </text>
      <text className="mono" x="50" y="58" textAnchor="middle">EN</text>
    </svg>
  );
}

export function Recipe({ cs }: { cs: CaseStudy }) {
  return (
    <section className="recipe">
      <h2>
        Brew guide
      </h2>
      <dl>
        {cs.recipe.map((r) => (
          <div key={r.k}>
            <dt>{r.k}</dt>
            <dd>{r.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
