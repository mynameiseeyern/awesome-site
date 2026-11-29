"use client";
import { site } from "@/content/site";
import { Ground, usePlay } from "./CardArt";

// Three steps, each a tall card on a grainy field with a small glass panel showing the step in motion,
// sitting on a wide foundation card for the design system.
type Field = [string, string, string, string];
const fields: Field[] = [
  ["#D6DCF0", "#5B6FD6", "#B9C6F2", "#2A3470"],
  ["#F1DCC3", "#E8781E", "#F3B66B", "#9A3B12"],
  ["#D5E2D8", "#3E8E68", "#A9D3B5", "#1F4F3C"],
];
const baseField: Field = ["#2B2C30", "#4A4D55", "#7E828B", "#121316"];

// 01 Start with the problem: the brief fills in, one line at a time, each one agreed.
function Brief() {
  return (
    <div className="ca-pane hw">
      <div className="ca-label">Requirements</div>
      <div className="hw-brief">
        {["What we're solving", "Who it's for", "Why it matters"].map((k) => (
          <div className="hw-req" key={k}>
            <span className="k">{k}</span>
            <span className="bar" />
            <svg className="ok" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M3 7.5 6 10.5 11 4" pathLength="1" />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}

// 02 Explore, then converge: three concepts, comments land, one gets picked.
function Concepts() {
  return (
    <div className="ca-pane hw">
      <div className="ca-label">Concepts</div>
      <div className="hw-concepts">
        {["A", "B", "C"].map((c) => (
          <div className={`hw-concept c${c}`} key={c}>
            <i className="t" />
            <i />
            <i />
            <i className="s" />
            <span className="tag">{c}</span>
            <span className="pin" />
          </div>
        ))}
      </div>
    </div>
  );
}

// 03 Prove it in code: the real Clarion widget states, edge cases taking turns.
function Prototype() {
  const rows = [
    { c: "#2F8F5B", t: "You're ready for calls" },
    { c: "#E0762B", t: "An issue on your end needs attention" },
    { c: "#86888C", t: "Reconnecting..." },
  ];
  return (
    <div className="ca-pane hw">
      <div className="ca-label">Prototype, edge cases</div>
      <div className="hw-states">
        {rows.map((r) => (
          <div className="hw-row" key={r.t}>
            <span className="dot" style={{ background: r.c, boxShadow: `0 0 0 3px ${r.c}2e` }} />
            <span>{r.t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Foundation: the same components in Figma and in code, matched one by one, readable by agents.
function Parity() {
  const parts = ["Button", "Input", "Dialog", "Toast"];
  return (
    <div className="hw-parity">
      {["Figma", "Code"].map((side) => (
        <div className={`ca-pane hw hw-side ${side === "Code" ? "side-code" : "side-figma"}`} key={side}>
          <div className="ca-label">{side}</div>
          <div className="hw-list">
            {parts.map((p) => (
              <div className="hw-item" key={p}>
                <span className="sw" />
                <span>{side === "Code" ? `<${p} />` : p}</span>
                <svg className="ok" viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M3 7.5 6 10.5 11 4" pathLength="1" />
                </svg>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="hw-agent">
        <span className="dot" /> Readable by agents
      </div>
    </div>
  );
}

const scenes = [Brief, Concepts, Prototype];

function Art({ field, children, wide }: { field: Field; children: React.ReactNode; wide?: boolean }) {
  const ref = usePlay<HTMLDivElement>();
  return (
    <div className={`how-art${wide ? " wide" : ""}`}>
      <div ref={ref} className="ca" style={{ background: field[0] }} aria-hidden="true">
        <Ground field={field} />
        <div className="ca-stage">{children}</div>
      </div>
    </div>
  );
}

export function HowIWork() {
  return (
    <section className="sec col">
      <h2 id="how">How I work</h2>
      <div className="how-grid">
        {site.how.map((item, i) => {
          const Scene = scenes[i];
          return (
            <article className="how-card" key={item.title}>
              <Art field={fields[i]}>
                <Scene />
              </Art>
              <h3>
                <span className="how-n">{String(i + 1).padStart(2, "0")}</span>
                {item.title}
              </h3>
              <p>{item.body}</p>
            </article>
          );
        })}
        <article className="how-card how-base">
          <Art field={baseField} wide>
            <Parity />
          </Art>
          <div className="how-base-copy">
            <h3>{site.howBase.title}</h3>
            <p>{site.howBase.body}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
