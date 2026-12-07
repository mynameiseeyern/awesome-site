// Dibby diagrams, drawn in the site's style. Colours come from the pastel tints and ink tokens
// in globals.css, so light and dark both work.

type Tint = "sky" | "lavender" | "mint" | "rose" | "yellow" | "peach";
const t = (tint: Tint) => ({ ["--tint" as string]: `var(--${tint})` });

const Arrow = ({ className = "dl-arrow" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 28 14" aria-hidden="true">
    <path d="M2 7h22M19 2l5 5-5 5" />
  </svg>
);

/* 1. The plan loop: from "we should catch up" to the next plan */
const who: Record<string, Tint> = { Organiser: "lavender", Crew: "mint", Dibby: "yellow" };
const loop: { step: string; who: keyof typeof who; what: string }[] = [
  { step: "Make", who: "Organiser", what: "What, when, where. One question a screen, no sign-up" },
  { step: "Share", who: "Organiser", what: "One link into the group chat they already have" },
  { step: "Join", who: "Crew", what: "Name, then I'm in. No app, no account" },
  { step: "Vote", who: "Crew", what: "Pick a spot or a day. Dibby can add three real places" },
  { step: "Lock it in", who: "Dibby", what: "The top pick wins when the vote closes" },
  { step: "Go", who: "Crew", what: "Calendar invite, the weather, directions" },
  { step: "Square up", who: "Crew", what: "Split the bill by PayID, or spin the wheel" },
  { step: "Recap", who: "Dibby", what: "Rate the night, then same crew again?" },
];

export function PlanLoop() {
  return (
    <figure className="dg plate">
      <div className="plate-top" aria-hidden="true" />
      <div className="dg-head">
        <h3>The loop: a plan from start to the next one</h3>
        <div className="dl-key">
          {Object.entries(who).map(([k, v]) => (
            <span key={k} className={`r-${k.toLowerCase()}`} style={t(v)}>
              {k}
            </span>
          ))}
        </div>
      </div>
      <ol className="dl-loop">
        {loop.map((s, i) => (
          <li key={s.step} className={`r-${s.who.toLowerCase()}`} style={t(who[s.who])}>
            <span className="n">{String(i + 1).padStart(2, "0")}</span>
            <b>{s.step}</b>
            <span>{s.what}</span>
          </li>
        ))}
      </ol>
      <div className="dl-back">
        <svg viewBox="0 0 600 30" preserveAspectRatio="none" aria-hidden="true">
          <path d="M590 2v12H10V2M4 8l6-6 6 6" />
        </svg>
        <span>Same crew again? The next plan starts from the last one</span>
      </div>
      <figcaption>Every screen in Dibby belongs to one step of this loop. If a feature didn&apos;t move a plan to the next step, it waited.</figcaption>
    </figure>
  );
}

/* 2. The ladder: three levels for each persona, and what moves someone up */
const levels = [
  { level: "Just a link", org: "Makes a plan with only a name", crew: "Joins, votes and RSVPs with only a name", next: "Wants the chat, or to keep the plan on another phone" },
  { level: "An email", org: "Their plans follow them to any device", crew: "Can post in the chat, keeps their plans on any phone", next: "Wants notifications, crews and plan history" },
  { level: "The app", org: "Crews, push, receipt scanning, calendar", crew: "Every plan they're in, in one place", next: null },
];

export function EngagementLadder() {
  return (
    <figure className="dg plate">
      <div className="plate-top" aria-hidden="true" />
      <div className="dg-head">
        <h3>Two people, three levels each</h3>
      </div>
      <div className="dg-scroll">
        <div className="dl-ladder" role="table" aria-label="What organisers and the crew get at each level">
          <div className="dl-row dl-h" role="row">
            <span role="columnheader" />
            <span role="columnheader" style={t("lavender")}>Organiser</span>
            <span role="columnheader" style={t("mint")}>The crew</span>
          </div>
          {levels.map((l, i) => (
            <div key={l.level} className="dl-step">
              <div className="dl-row" role="row">
                <span role="rowheader" className="dl-level">
                  <i>{i + 1}</i>
                  {l.level}
                </span>
                <span role="cell" style={t("lavender")}>{l.org}</span>
                <span role="cell" style={t("mint")}>{l.crew}</span>
              </div>
              {l.next && (
                <div className="dl-up">
                  <svg viewBox="0 0 14 22" aria-hidden="true">
                    <path d="M7 2v17M2 14l5 5 5-5" />
                  </svg>
                  {l.next}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <figcaption>Every level is free. Each step up is offered at the moment it&apos;s useful, never as a gate in front of the plan.</figcaption>
    </figure>
  );
}

/* 3. How it's built: one monorepo, two front ends, one API */
export function DibbyStack() {
  return (
    <figure className="dg plate">
      <div className="plate-top" aria-hidden="true" />
      <div className="dg-head">
        <h3>What&apos;s behind it</h3>
      </div>
      <div className="dl-stack">
        <div className="dl-tier">
          <div className="dl-box" style={t("lavender")}>
            <b>iPhone and Android app</b>
            <span>Built with Expo, one codebase for both</span>
          </div>
          <div className="dl-box" style={t("lavender")}>
            <b>Website and plan pages</b>
            <span>Next.js, hosted in Sydney</span>
          </div>
        </div>
        <div className="dl-joins" aria-hidden="true">
          <svg viewBox="0 0 400 34" preserveAspectRatio="none">
            <path d="M100 2v14h200V2M200 16v16" />
          </svg>
        </div>
        <div className="dl-box dl-wide dl-hub" style={t("sky")}>
          <b>One shared server</b>
          <span>The website and the app ask it for everything, so they always agree</span>
        </div>
        <div className="dl-joins" aria-hidden="true">
          <svg viewBox="0 0 400 34" preserveAspectRatio="none">
            <path d="M200 2v14M50 32V16h300v16M150 16v16M250 16v16" />
          </svg>
        </div>
        <div className="dl-tier dl-four">
          <div className="dl-box" style={t("mint")}>
            <b>Supabase</b>
            <span>Stores plans, and only shows them to the right people</span>
          </div>
          <div className="dl-box" style={t("yellow")}>
            <b>Claude Haiku</b>
            <span>The AI behind Dibby, only after you say yes</span>
          </div>
          <div className="dl-box" style={t("peach")}>
            <b>Google Places</b>
            <span>Real, open places to vote on</span>
          </div>
          <div className="dl-box" style={t("rose")}>
            <b>Resend</b>
            <span>Sign-in emails and release notes</span>
          </div>
        </div>
        <div className="dl-side">
          <b>Shared look:</b> one file of colours and fonts styles both the website and the app, and checks text is readable.{" "}
          <b>Shared rules:</b> bill splitting, votes and who can see a plan are written and tested once, for both.
        </div>
      </div>
      <figcaption>Everything lives in one project, so a fix lands in the website and the app at the same time.</figcaption>
    </figure>
  );
}

export const dibbyDiagrams = {
  loop: PlanLoop,
  ladder: EngagementLadder,
  stack: DibbyStack,
};
export type DibbyDiagramName = keyof typeof dibbyDiagrams;
