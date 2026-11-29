"use client";
import { site } from "@/content/site";
import { Ground, usePlay } from "./CardArt";

// Three tall cards, each a grainy field with a small glass panel that shows the idea in motion.
const fields: [string, string, string, string][] = [
  ["#D6DCF0", "#5B6FD6", "#B9C6F2", "#2A3470"],
  ["#D5E2D8", "#3E8E68", "#A9D3B5", "#1F4F3C"],
  ["#F1DCC3", "#E8781E", "#F3B66B", "#9A3B12"],
];

// 1. Design and build in the same loop: the component is written, then it renders.
function Loop() {
  const lines = [
    <><i className="t">&lt;Button</i></>,
    <>  <i className="a">variant</i>=<i className="s">&quot;primary&quot;</i></>,
    <>  <i className="a">size</i>=<i className="s">&quot;lg&quot;</i><i className="t">&gt;</i></>,
    <>  Send to fund</>,
    <><i className="t">&lt;/Button&gt;</i></>,
  ];
  return (
    <div className="ca-pane hw" style={{ ["--r" as string]: 0.8 }}>
      <div className="ca-label">Button.tsx</div>
      <div className="hw-code">
        {lines.map((l, i) => (
          <code key={i} style={{ animationDelay: `${0.5 + i * 0.16}s` }}>{l}</code>
        ))}
      </div>
      <div className="hw-render">
        <span className="hw-btn">Send to fund</span>
      </div>
    </div>
  );
}

// 2. Make the product call in the room: the real Clarion widget states, one at a time.
function States() {
  const rows = [
    { c: "#2F8F5B", t: "You're ready for calls" },
    { c: "#E0762B", t: "An issue on your end needs attention" },
    { c: "#86888C", t: "Reconnecting..." },
  ];
  return (
    <div className="ca-pane hw" style={{ ["--r" as string]: 0.8 }}>
      <div className="ca-label">Widget states</div>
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

// 3. Ticket to prototype in hours: a prompt goes in, a prototype comes back to review.
function Prompt() {
  return (
    <div className="ca-pane hw" style={{ ["--r" as string]: 0.8 }}>
      <div className="ca-label">Claude Code</div>
      <div className="hw-prompt">
        <div className="hw-field">
          <span className="hw-type">Build the widget states from the Figma frame</span>
          <span className="hw-send" aria-hidden="true">
            <svg viewBox="0 0 12 12"><path d="M6 10V2M2.5 5.5 6 2l3.5 3.5" /></svg>
          </span>
        </div>
        <div className="hw-done">
          <span className="dot" /> Prototype ready to review
        </div>
      </div>
    </div>
  );
}

const scenes = [Loop, States, Prompt];

function HowCard({ i, title, body }: { i: number; title: string; body: string }) {
  const ref = usePlay<HTMLDivElement>();
  const Scene = scenes[i];
  const field = fields[i];
  return (
    <article className="how-card">
      <div className="how-art">
        <div ref={ref} className="ca" style={{ background: field[0] }} aria-hidden="true">
          <Ground field={field} />
          <div className="ca-stage">
            <Scene />
          </div>
        </div>
      </div>
      <h3>{title}</h3>
      <p>{body}</p>
    </article>
  );
}

export function HowIWork() {
  return (
    <section className="sec col">
      <h2 id="how">How I work</h2>
      <div className="how-grid">
        {site.how.map((item, i) => (
          <HowCard key={item.title} i={i} title={item.title} body={item.body} />
        ))}
      </div>
    </section>
  );
}
