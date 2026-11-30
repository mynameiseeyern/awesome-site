"use client";
import { useMemo, useState } from "react";
import "@/app/picasso-lab.css";

// Picasso brand lab: a live corner of IR's design system for the case study. A brand in Picasso is a
// handful of choices (colour, warm or cool greys, roundness, spacing, main font, code font); everything
// else is worked out from them. This page does the same: pick or invent a brand and every screen below
// follows. The primary colour is darkened just enough for white text to pass WCAG AA (4.5:1), which is
// the rule Picasso uses so buttons look alike across brands. Status colours are Picasso's real values.

/* ---------- colour maths: OKLCH to sRGB, and contrast ---------- */
type Rgb = [number, number, number];
function oklchToLinear(L: number, C: number, h: number): Rgb {
  const a = C * Math.cos((h * Math.PI) / 180);
  const b = C * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}
const inGamut = (c: Rgb) => c.every((v) => v >= -0.0005 && v <= 1.0005);
// Reduce chroma until the colour fits in sRGB, so presets stay true and the slider never clips.
function fit(L: number, C: number, h: number): Rgb {
  let c = C;
  let lin = oklchToLinear(L, c, h);
  while (!inGamut(lin) && c > 0) {
    c -= 0.005;
    lin = oklchToLinear(L, Math.max(0, c), h);
  }
  return lin.map((v) => Math.min(1, Math.max(0, v))) as Rgb;
}
const enc = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
const hex = (lin: Rgb) => "#" + lin.map((v) => Math.round(enc(v) * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
const lum = (lin: Rgb) => 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
const onWhite = (lin: Rgb) => 1.05 / (lum(lin) + 0.05);
const col = (L: number, C: number, h: number) => hex(fit(L, C, h));

/* ---------- the choices ---------- */
type Brand = { name: string; L: number; C: number; h: number };
const presets: Brand[] = [
  { name: "IR", L: 0.6, C: 0.13, h: 232 },
  { name: "Vantage", L: 0.58, C: 0.17, h: 312 },
  { name: "Ember", L: 0.68, C: 0.17, h: 48 },
  { name: "Fern", L: 0.66, C: 0.13, h: 155 },
  { name: "Citrus", L: 0.86, C: 0.17, h: 105 },
  { name: "Berry", L: 0.62, C: 0.2, h: 0 },
];
const radii = { Sharp: 0, Subtle: 5, Default: 10, Round: 16 } as const;
const spacings = { Compact: 0.85, Default: 1, Relaxed: 1.25 } as const;
const fonts = {
  Geist: "var(--font-sans)",
  Newsreader: "var(--font-serif)",
  System: "system-ui, -apple-system, 'Segoe UI', sans-serif",
} as const;
const codeFonts = {
  "Geist Mono": "var(--font-mono)",
  System: "ui-monospace, 'SF Mono', Menlo, Consolas, monospace",
} as const;
const neutrals = { Cool: { C: 0.014, h: 255 }, Warm: { C: 0.012, h: 70 } } as const;
const statusSet = {
  light: { healthy: "#079455", warning: "#DC6803", critical: "#D92D20", info: "#1A91C3", unknown: "#9AA4B2" },
  dark: { healthy: "#47CD89", warning: "#FDB022", critical: "#F97066", info: "#42AADC", unknown: "#697586" },
};
const scenes = ["Dashboard", "Computers", "Settings", "Dialog"] as const;

/* ---------- the theme, worked out from the choices ---------- */
function theme(b: Brand, mode: "light" | "dark", n: keyof typeof neutrals) {
  // Darken the brand colour until white text on it reaches 4.5:1.
  let L = b.L;
  while (onWhite(fit(L, b.C, b.h)) < 4.5 && L > 0.2) L -= 0.005;
  const p600 = fit(L, b.C, b.h);
  const ratio = onWhite(p600);
  const { C, h } = neutrals[n];
  const light = mode === "light";
  return {
    darkened: Math.round((b.L - L) * 100),
    ratio,
    primary: hex(p600),
    primaryHover: col(L - 0.06, b.C, b.h),
    primaryText: light ? hex(p600) : col(Math.max(0.78, L + 0.2), Math.min(b.C, 0.14), b.h),
    primarySoft: light ? col(0.96, 0.03, b.h) : col(0.3, 0.06, b.h),
    app: light ? col(0.985, C * 0.4, h) : col(0.19, C, h),
    canvas: light ? col(0.955, C, h) : col(0.15, C, h),
    card: light ? "#FFFFFF" : col(0.24, C, h),
    fg: light ? col(0.21, C, h) : col(0.97, C * 0.4, h),
    muted: light ? col(0.54, C * 1.6, h) : col(0.72, C, h),
    border: light ? col(0.91, C * 1.2, h) : col(0.33, C, h),
    status: light ? statusSet.light : statusSet.dark,
  };
}

export function PicassoShowcase() {
  const [brand, setBrand] = useState<Brand>(presets[0]);
  const [mode, setMode] = useState<"light" | "dark">("light");
  const [neutral, setNeutral] = useState<keyof typeof neutrals>("Cool");
  const [radius, setRadius] = useState<keyof typeof radii>("Default");
  const [space, setSpace] = useState<keyof typeof spacings>("Default");
  const [font, setFont] = useState<keyof typeof fonts>("Geist");
  const [code, setCode] = useState<keyof typeof codeFonts>("Geist Mono");
  const [scene, setScene] = useState<(typeof scenes)[number]>("Dashboard");
  const [copied, setCopied] = useState(false);

  const t = useMemo(() => theme(brand, mode, neutral), [brand, mode, neutral]);

  const vars = {
    ["--l-app" as string]: t.app,
    ["--l-canvas" as string]: t.canvas,
    ["--l-card" as string]: t.card,
    ["--l-fg" as string]: t.fg,
    ["--l-muted" as string]: t.muted,
    ["--l-border" as string]: t.border,
    ["--l-primary" as string]: t.primary,
    ["--l-primary-hover" as string]: t.primaryHover,
    ["--l-primary-text" as string]: t.primaryText,
    ["--l-primary-soft" as string]: t.primarySoft,
    ["--l-healthy" as string]: t.status.healthy,
    ["--l-warning" as string]: t.status.warning,
    ["--l-critical" as string]: t.status.critical,
    ["--l-info" as string]: t.status.info,
    ["--l-unknown" as string]: t.status.unknown,
    ["--l-r" as string]: `${radii[radius]}px`,
    ["--l-s" as string]: spacings[space],
    ["--l-font" as string]: fonts[font],
    ["--l-code" as string]: codeFonts[code],
  };

  const file = `export const ${brand.name.toLowerCase().replace(/[^a-z]/g, "") || "custom"} = {
  name: "${brand.name}",
  colour: "oklch(${brand.L.toFixed(2)} ${brand.C.toFixed(2)} ${Math.round(brand.h)})",
  greys: "${neutral.toLowerCase()}",
  radius: ${radii[radius]},
  spacing: ${spacings[space]},
  font: "${font}",
  codeFont: "${code}",
};`;

  const shuffle = () => {
    const pick = <T,>(o: Record<string, T>) => Object.keys(o)[Math.floor(Math.random() * Object.keys(o).length)];
    setBrand({ name: "Custom", L: 0.55 + Math.random() * 0.3, C: 0.1 + Math.random() * 0.1, h: Math.round(Math.random() * 360) });
    setNeutral(pick(neutrals) as keyof typeof neutrals);
    setRadius(pick(radii) as keyof typeof radii);
    setSpace(pick(spacings) as keyof typeof spacings);
    setFont(pick(fonts) as keyof typeof fonts);
    setCode(pick(codeFonts) as keyof typeof codeFonts);
  };

  const copyFile = () => {
    navigator.clipboard?.writeText(file).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="lab">
      <div className="lab-panel">
        <div className="lab-brands" role="group" aria-label="Brand">
          {presets.map((p) => (
            <button
              key={p.name}
              type="button"
              aria-pressed={brand.name === p.name}
              className={brand.name === p.name ? "on" : ""}
              onClick={() => setBrand(p)}
            >
              <i style={{ background: col(p.L, p.C, p.h) }} />
              {p.name}
            </button>
          ))}
          <button type="button" className="lab-shuffle" onClick={shuffle}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h3l6 8h3M2 12h3l1.6-2.1M11 4h3M12 2l2 2-2 2M12 10l2 2-2 2M8.4 6.1 9 5.3" /></svg>
            Shuffle
          </button>
        </div>

        <label className="lab-hue">
          <span>Colour</span>
          <input
            type="range"
            min={0}
            max={359}
            value={Math.round(brand.h)}
            onChange={(e) => setBrand({ ...brand, name: "Custom", h: Number(e.target.value) })}
            aria-label="Brand hue"
          />
        </label>

        <div className="lab-contrast" aria-live="polite">
          <span className="chip" style={{ background: t.primary }}>Aa</span>
          <span>
            White on <code>{t.primary}</code> is <b>{t.ratio.toFixed(1)}:1</b>, passing AA.
            {t.darkened > 0 ? ` Picasso darkened it by ${t.darkened}% to get there.` : " No darkening needed."}
          </span>
        </div>

        <div className="lab-controls">
          <Seg label="Mode" options={["light", "dark"]} value={mode} onChange={(v) => setMode(v as typeof mode)} />
          <Seg label="Greys" options={Object.keys(neutrals)} value={neutral} onChange={(v) => setNeutral(v as keyof typeof neutrals)} />
          <Seg label="Corners" options={Object.keys(radii)} value={radius} onChange={(v) => setRadius(v as keyof typeof radii)} />
          <Seg label="Spacing" options={Object.keys(spacings)} value={space} onChange={(v) => setSpace(v as keyof typeof spacings)} />
          <Seg label="Font" options={Object.keys(fonts)} value={font} onChange={(v) => setFont(v as keyof typeof fonts)} />
          <Seg label="Code font" options={Object.keys(codeFonts)} value={code} onChange={(v) => setCode(v as keyof typeof codeFonts)} />
        </div>
      </div>

      <div className="lab-stage" style={vars}>
        <div className="lab-tabs" role="tablist" aria-label="Screen">
          {scenes.map((s) => (
            <button key={s} type="button" role="tab" aria-selected={scene === s} className={scene === s ? "on" : ""} onClick={() => setScene(s)}>
              {s}
            </button>
          ))}
        </div>
        <div className="lab-app" role="tabpanel" aria-label={scene}>
          {scene === "Dashboard" && <Dashboard />}
          {scene === "Computers" && <Computers />}
          {scene === "Settings" && <Settings />}
          {scene === "Dialog" && <Dialog />}
        </div>
      </div>

      <div className="lab-file">
        <div className="lab-file-head">
          <span>The whole brand is this one file</span>
          <button type="button" onClick={copyFile}>{copied ? "Copied" : "Copy"}</button>
        </div>
        <pre><code>{file}</code></pre>
      </div>

      <div className="lab-swatches">
        {Object.entries(t.status).map(([k, v]) => (
          <div key={k}>
            <i style={{ background: v }} />
            <span>{k}</span>
            <small>{v}</small>
          </div>
        ))}
        <div>
          <i style={{ background: t.primary }} />
          <span>primary</span>
          <small>{t.primary}</small>
        </div>
      </div>
    </div>
  );
}

function Seg({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="lab-seg" role="group" aria-label={label}>
      <span>{label}</span>
      <div>
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={o === value} className={o === value ? "on" : ""} onClick={() => onChange(o)}>
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- the four screens, all made-up data ---------- */
function Dot({ tone }: { tone: string }) {
  return <i className="lab-dot" style={{ background: `var(--l-${tone})` }} />;
}
function Pill({ tone, children }: { tone: string; children: React.ReactNode }) {
  return (
    <span className="lab-pill" style={{ color: `var(--l-${tone})` }}>
      <Dot tone={tone} />
      {children}
    </span>
  );
}

function Dashboard() {
  const [on, setOn] = useState(true);
  const bars = [62, 70, 66, 74, 58, 81, 77, 69, 85, 79, 88, 83];
  return (
    <>
      <div className="lab-kpis">
        <Kpi label="Healthy" value="1,284" tone="healthy" delta="+12 today" />
        <Kpi label="Needs attention" value="17" tone="warning" delta="3 new" />
        <Kpi label="Offline" value="4" tone="critical" delta="since 09:40" />
      </div>
      <div className="lab-card">
        <div className="lab-row">
          <div>
            <div className="lab-title">Network score, last 12 hours</div>
            <div className="lab-sub">All sites</div>
          </div>
          <span className="lab-badge">Live</span>
        </div>
        <div className="lab-bars" aria-hidden="true">
          {bars.map((b, i) => (
            <i key={i} style={{ height: `${b}%`, opacity: i === bars.length - 1 ? 1 : 0.55 }} />
          ))}
        </div>
      </div>
      <div className="lab-card">
        <div className="lab-row">
          <div>
            <div className="lab-title">Widget install</div>
            <div className="lab-sub">Contact centre, Sydney</div>
          </div>
          <span className="lab-badge">Rolling out</span>
        </div>
        <div className="lab-meter"><i style={{ width: "64%" }} /></div>
        <label className="lab-switch">
          <input type="checkbox" checked={on} onChange={(e) => setOn(e.target.checked)} />
          <span className="track"><span className="thumb" /></span>
          <span className="lab-sub">Email IT when a computer goes offline</span>
        </label>
        <div className="lab-actions">
          <button type="button" className="lab-btn primary">Save changes</button>
          <button type="button" className="lab-btn">Cancel</button>
        </div>
      </div>
    </>
  );
}

function Kpi({ label, value, tone, delta }: { label: string; value: string; tone: string; delta: string }) {
  return (
    <div className="lab-kpi">
      <span className="lab-sub">{label}</span>
      <b>{value}</b>
      <span className="lab-delta" style={{ color: `var(--l-${tone})` }}>
        <Dot tone={tone} />
        {delta}
      </span>
    </div>
  );
}

function Computers() {
  const rows = [
    ["Mia Torres", "DESKTOP-HBR-0102", "critical", "Critical", "Packet loss 7.5%"],
    ["Leo Park", "DESKTOP-HBR-0117", "critical", "Critical", "Headset disconnected"],
    ["Ana Silva", "DESKTOP-RDG-0031", "warning", "Warning", "High latency 284 ms"],
    ["Sam Okafor", "DESKTOP-RDG-0044", "warning", "Warning", "Wi-Fi signal weak"],
    ["Hana Ito", "DESKTOP-BAY-0211", "healthy", "Healthy", "None"],
    ["Noah Brooks", "DESKTOP-BAY-0050", "unknown", "Unknown", "No data since 08:12"],
  ];
  const [sel, setSel] = useState(1);
  return (
    <div className="lab-card lab-table">
      <div className="lab-row lab-toolbar">
        <div className="lab-input lab-search">Search computers</div>
        <span className="lab-chip on">Alerts only</span>
        <span className="lab-chip">All sites</span>
      </div>
      <div className="lab-thead">
        <span>User / machine</span>
        <span>Status</span>
        <span>Alert</span>
      </div>
      {rows.map((r, i) => (
        <button key={r[1]} type="button" className={`lab-tr${sel === i ? " on" : ""}`} onClick={() => setSel(i)}>
          <span className="who">
            <b>{r[0]}</b>
            <code>{r[1]}</code>
          </span>
          <span><Pill tone={r[2]}>{r[3]}</Pill></span>
          <span className="lab-sub">{r[4]}</span>
        </button>
      ))}
    </div>
  );
}

function Settings() {
  const [warn, setWarn] = useState(150);
  const [on, setOn] = useState(false);
  return (
    <div className="lab-card lab-form">
      <div>
        <div className="lab-title">Latency limits</div>
        <div className="lab-sub">When should a computer show a warning?</div>
      </div>
      <label className="lab-field">
        <span>Rule name</span>
        <span className="lab-input">Sydney call floor</span>
      </label>
      <label className="lab-field">
        <span>Applies to</span>
        <span className="lab-input lab-select">All computers in Sydney</span>
      </label>
      <label className="lab-field">
        <span>Warn above <code>{warn} ms</code></span>
        <input className="lab-range" type="range" min={50} max={400} step={10} value={warn} onChange={(e) => setWarn(Number(e.target.value))} />
        <span className="lab-help">Higher is worse. Critical stays at 300 ms.</span>
      </label>
      <label className="lab-switch">
        <input type="checkbox" checked={on} onChange={(e) => setOn(e.target.checked)} />
        <span className="track"><span className="thumb" /></span>
        <span className="lab-sub">Also alert on Wi-Fi computers</span>
      </label>
      <div className="lab-actions">
        <button type="button" className="lab-btn primary">Save rule</button>
        <button type="button" className="lab-btn ghost">Reset to default</button>
      </div>
    </div>
  );
}

function Dialog() {
  return (
    <div className="lab-dialog-wrap">
      <div className="lab-toast">
        <Dot tone="healthy" />
        <span>Rule saved for 214 computers</span>
        <button type="button" className="lab-link">Undo</button>
      </div>
      <div className="lab-dialog" role="dialog" aria-label="Remove computer">
        <div className="lab-title">Remove DESKTOP-HBR-0117?</div>
        <p className="lab-sub">
          It stops reporting straight away, and its history is kept for 30 days. You can add it back by reinstalling the app.
        </p>
        <div className="lab-callout">
          <Dot tone="warning" />
          <span>Leo Park is on a call right now.</span>
        </div>
        <div className="lab-actions end">
          <button type="button" className="lab-btn">Keep it</button>
          <button type="button" className="lab-btn danger">Remove computer</button>
        </div>
      </div>
    </div>
  );
}
