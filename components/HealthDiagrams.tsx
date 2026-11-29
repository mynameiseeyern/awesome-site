// Westpac Health (Claim Now) diagrams, redrawn from the project's FigJam boards in the site's style.
// Colours come from the pastel tints and ink tokens in globals.css, so light and dark both work.

type Tint = "sky" | "lavender" | "mint" | "rose" | "yellow" | "peach";
const t = (tint: Tint) => ({ ["--tint" as string]: `var(--${tint})` });

/* 1. Service blueprint: one claim at a GP, from check-in to the fund and back */
const stages = ["Check-in", "Consultation", "Reception", "Claim", "Payment"];
const lanes: { name: string; tint: Tint; cells: (string | null)[]; line?: string }[] = [
  {
    name: "Patient",
    tint: "peach",
    cells: ["Arrives and checks in", "Sees the GP", "Goes back to reception", "Hands over their health fund card", "Pays the gap and leaves"],
    line: "Line of interaction",
  },
  {
    name: "Front desk",
    tint: "sky",
    cells: ["Greets and checks in", "Consultation is logged", "Next steps: scripts, referrals", "Starts the claim on the terminal", "Takes the gap payment"],
    line: "Line of visibility: the patient sees nothing below",
  },
  {
    name: "Behind the counter",
    tint: "lavender",
    cells: [null, "Patient records", "Practice management system", "Claim sent, insurance verified", "Fund assesses and pays its share"],
    line: "Line of internal interaction",
  },
  {
    name: "Support",
    tint: "mint",
    cells: [null, null, null, "Health fund communications", "Tech support: Westpac, mx51, HealthPoint"],
  },
];

export function ServiceBlueprint() {
  return (
    <figure className="dg">
      <div className="dg-head">
        <h3>Service blueprint: claiming at a GP</h3>
        <span className="hand">Claim Now lives in the last two columns</span>
      </div>
      <div className="dg-scroll">
        <div className="bp" role="table" aria-label="Service blueprint">
          <div className="bp-row bp-stages" role="row">
            <span role="columnheader" />
            {stages.map((s, i) => (
              <span key={s} role="columnheader" className={i >= 3 ? "hot" : undefined}>
                {s}
              </span>
            ))}
          </div>
          {lanes.map((l) => (
            <div key={l.name} className="bp-lane">
              <div className="bp-row" role="row" style={t(l.tint)}>
                <span role="rowheader" className="bp-name">
                  {l.name}
                </span>
                {l.cells.map((c, i) => (
                  <span key={i} role="cell" className={`bp-cell${c ? "" : " empty"}${i >= 3 ? " hot" : ""}`}>
                    {c}
                  </span>
                ))}
              </div>
              {l.line && <div className="bp-line">{l.line}</div>}
            </div>
          ))}
        </div>
      </div>
      <figcaption>
        Redrawn from the research board. One claim crosses the clinic, the terminal, Westpac, HealthPoint and the patient&apos;s fund while the patient waits at the counter.
      </figcaption>
    </figure>
  );
}

/* 2. Providers and merchant IDs: the four set-ups from the multi-merchant workshop */
function Mids({ mids, providers, links, eftpos }: { mids: number; providers: number; links: [number, number][]; eftpos?: number[] }) {
  const W = 220;
  const mx = (i: number) => (W / (mids + 1)) * (i + 1);
  const px = (i: number) => (W / (providers + 1)) * (i + 1);
  return (
    <svg viewBox={`0 0 ${W} 120`} aria-hidden="true">
      {links.map(([m, p], i) => (
        <path key={i} className="pen" d={`M${mx(m)} 42 C ${mx(m)} 62, ${px(p)} 66, ${px(p)} 84`} />
      ))}
      {Array.from({ length: mids }).map((_, i) => (
        <g key={`m${i}`}>
          <rect className={eftpos?.includes(i) ? "fill dashed" : "fill"} x={mx(i) - (eftpos?.includes(i) ? 30 : 22)} y={14} width={eftpos?.includes(i) ? 60 : 44} height={28} rx={5} />
          <text x={mx(i)} y={32} textAnchor="middle">
            {eftpos?.includes(i) ? "EFTPOS" : "MID"}
          </text>
        </g>
      ))}
      {Array.from({ length: providers }).map((_, i) => (
        <g key={`p${i}`}>
          <circle className="fill" cx={px(i)} cy={86} r={7} />
          <path className="fill" d={`M${px(i) - 13} 112c0-10 6-15 13-15s13 5 13 15z`} />
        </g>
      ))}
    </svg>
  );
}

const setups: { title: string; note: string; tint: Tint; art: React.JSX.Element }[] = [
  {
    title: "Several providers, one merchant ID",
    note: "A shared practice: the dentist and the hygienist bill under Smile Dental",
    tint: "mint",
    art: <Mids mids={1} providers={3} links={[[0, 0], [0, 1], [0, 2]]} />,
  },
  {
    title: "Each provider with their own merchant ID",
    note: "One terminal, settled separately per provider",
    tint: "sky",
    art: <Mids mids={3} providers={3} links={[[0, 0], [1, 1], [2, 2]]} />,
  },
  {
    title: "A provider plus an EFTPOS-only merchant ID",
    note: "Products only, no claims, e.g. a multi-disciplinary site selling goods",
    tint: "lavender",
    art: <Mids mids={2} providers={1} links={[[0, 0]]} eftpos={[1]} />,
  },
  {
    title: "One provider across several merchant IDs",
    note: "The extreme edge case, e.g. after a change of company structure",
    tint: "rose",
    art: <Mids mids={3} providers={1} links={[[0, 0], [1, 0], [2, 0]]} />,
  },
];

export function MidMatrix() {
  return (
    <figure className="dg">
      <div className="dg-head">
        <h3>Providers and merchant IDs</h3>
        <span className="hand">agreed before anyone drew a screen</span>
      </div>
      <div className="mid-grid">
        {setups.map((s) => (
          <div key={s.title} className="mid-card" style={t(s.tint)}>
            <div className="art">{s.art}</div>
            <h4>{s.title}</h4>
            <p>{s.note}</p>
          </div>
        ))}
      </div>
      <figcaption>Redrawn from the multi-merchant workshop with Westpac. Every flow had to work for all four.</figcaption>
    </figure>
  );
}

/* 3. What happens when a claim doesn't go through */
const outcomes: { label: string; tint: Tint; what: string; then: string }[] = [
  { label: "Approved", tint: "mint", what: "The fund pays its share", then: "Straight into the gap payment" },
  { label: "Soft decline", tint: "yellow", what: "Some items are declined", then: "Response codes shown against each item on the review screen" },
  { label: "Hard decline", tint: "rose", what: "The whole claim is declined", then: "Decline receipt; try again or claim directly with the fund" },
  { label: "Technical failure", tint: "peach", what: "e.g. the app crashes mid-claim", then: "The claim is voided automatically" },
  { label: "No response", tint: "lavender", what: "HealthPoint times out", then: "Marked Unknown, never guessed. A void waits in stored advices until it can be sent" },
];

export function FailurePaths() {
  return (
    <figure className="dg">
      <div className="dg-head">
        <h3>When a claim doesn&apos;t go through</h3>
        <span className="hand">&apos;Unknown&apos; is a real answer</span>
      </div>
      <div className="fp">
        <div className="fp-start">
          <span className="fill-chip">Send to fund</span>
          <svg className="fp-arrow" viewBox="0 0 40 20" aria-hidden="true">
            <path d="M2 10h32M28 4l6 6-6 6" />
          </svg>
        </div>
        <ol className="fp-list">
          {outcomes.map((o) => (
            <li key={o.label} style={t(o.tint)}>
              <span className="fp-label">{o.label}</span>
              <span className="fp-what">{o.what}</span>
              <span className="fp-then">{o.then}</span>
            </li>
          ))}
        </ol>
      </div>
      <p className="dg-foot">
        <b>Out of paper:</b> health fund claims need a printed receipt for audit, so staff can have the patient sign the printed copy, or continue and print later.
      </p>
      <figcaption>Sorted by cause in the error-handling workshop, then designed one by one.</figcaption>
    </figure>
  );
}

/* 4. "All providers" passcodes */
export function PasscodeGroups() {
  return (
    <figure className="dg">
      <div className="dg-head">
        <h3>&quot;All providers&quot; passcodes</h3>
        <span className="hand">named for what staff would look for</span>
      </div>
      <div className="pc">
        <div className="pc-box" style={t("sky")}>
          <h4>All providers</h4>
          <p>One shared passcode and shared settings</p>
          <div className="pc-people">
            {["AL", "TT", "RC", "+7"].map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
        </div>
        <div className="pc-moves">
          <div className="pc-move">
            <svg viewBox="0 0 60 20" aria-hidden="true">
              <path d="M2 10h50M46 4l6 6-6 6" />
            </svg>
            <span>
              <b>Sets their own passcode</b>
              <br />
              Leaves the group with a new passcode and default settings
            </span>
          </div>
          <div className="pc-move rejoin">
            <svg viewBox="0 0 60 20" aria-hidden="true">
              <path d="M58 10H8M14 4l-6 6 6 6" />
            </svg>
            <span>
              <b>Enters the All providers passcode</b>
              <br />
              Joins the group
            </span>
          </div>
        </div>
        <div className="pc-box" style={t("peach")}>
          <h4>Individual providers</h4>
          <p>Their own passcode, managed by them</p>
          <div className="pc-people">
            <span>MK</span>
            <span className="added">P11</span>
          </div>
          <p className="pc-note">A provider added later starts here</p>
        </div>
      </div>
      <figcaption>From the passcode workshop. Requirement: no consecutive characters.</figcaption>
    </figure>
  );
}

/* 5. Default patient number when adding a family member */
const cases: { on: string[]; next: string }[] = [
  { on: ["02"], next: "01" },
  { on: ["01"], next: "02" },
  { on: ["01", "03"], next: "02" },
  { on: ["01", "02", "03"], next: "04" },
];

export function PatientDefaults() {
  return (
    <figure className="dg">
      <div className="dg-head">
        <h3>Adding another patient to a claim</h3>
        <span className="hand">the lowest number not already used</span>
      </div>
      <div className="pd">
        <div className="pd-row pd-h">
          <span>Already on the claim</span>
          <span />
          <span>Pre-selected</span>
        </div>
        {cases.map((c, i) => (
          <div key={i} className="pd-row">
            <span className="pd-chips">
              {c.on.map((n) => (
                <i key={n}>{n}</i>
              ))}
            </span>
            <svg viewBox="0 0 40 20" aria-hidden="true">
              <path d="M2 10h32M28 4l6 6-6 6" />
            </svg>
            <span className="pd-chips">
              <i className="pick">{c.next}</i>
            </span>
          </div>
        ))}
      </div>
      <figcaption>Four of the scenarios from the multiple-patients file. Staff confirm instead of typing.</figcaption>
    </figure>
  );
}

export const healthDiagrams = {
  blueprint: ServiceBlueprint,
  mids: MidMatrix,
  failures: FailurePaths,
  passcodes: PasscodeGroups,
  patients: PatientDefaults,
};
export type HealthDiagramName = keyof typeof healthDiagrams;
