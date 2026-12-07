// Merchant app diagrams. They render as plates (see app/plates.css) and reuse the
// access-model table styles, so they need no colours of their own.

/* One app, many terminals: what changes from one terminal to the next, and how the design copes. */
const rows: { what: string; range: string[]; how: string }[] = [
  {
    what: "Screen",
    range: ["320 × 432 on the P630", "480 × 800 on the DX6000"],
    how: "The same components, resized into each form factor, so the flow stays the same from one terminal to the next.",
  },
  {
    what: "Keypad",
    range: ["Touch only", "Physical keys"],
    how: "Menu rows carry a number for the key that opens them. Prompts say “Enter the amount on your keypad”. The O key confirms, and X or back steps back, just like the on-screen buttons.",
  },
  {
    what: "Printer",
    range: ["Built in", "None"],
    how: "Every report and receipt has a path without paper: shown on screen, or sent back to the point of sale to print.",
  },
  {
    what: "SDK",
    range: ["Its maker's own"],
    how: "The card-reading screens belong to the terminal's own payment app. We design the handoff in and back out, so it reads as one flow.",
  },
];

export function Terminals() {
  return (
    <figure className="dg plate">
      <div className="plate-top" aria-hidden="true" />
      <div className="dg-head">
        <h3>One app, many terminals</h3>
      </div>
      <div className="dg-scroll">
        <div className="am tm" role="table" aria-label="What changes between terminals, and how the app handles it">
          <div className="am-row am-h" role="row">
            <span role="columnheader">What changes</span>
            <span role="columnheader">Across terminals</span>
            <span role="columnheader">How the app handles it</span>
          </div>
          {rows.map((r) => (
            <div className="am-row" role="row" key={r.what}>
              <span role="cell" className="am-role">{r.what}</span>
              <span role="cell" className="am-where">
                {r.range.map((x) => (
                  <i key={x}>{x}</i>
                ))}
              </span>
              <span role="cell">{r.how}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="dg-foot">
        <b>Design for the smallest, plainest terminal first.</b> If a flow works on a small screen with keys and no printer, it scales up to the DX6000 without a rethink.
      </p>
      <figcaption>The terminals the app ran on included the Ingenico DX6000 and the Verifone CM5, P630, T650P, V660p and VX-690.</figcaption>
    </figure>
  );
}

export const merchantDiagrams = { terminals: Terminals };
