"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import "@/app/clarion-keys.css";

// A small working copy of Clarion's endpoint list and detail panel, so the case study can show
// keyboard navigation instead of describing it. Behaviour matches ir-clarion.vercel.app/endpoints:
// open a computer, then the up and down arrows move to the previous or next one, the link and the
// "3 of 8" counter follow, and Escape closes the panel. Every name and number here is made up.

type Status = "Critical" | "Warning" | "Healthy";
type Endpoint = {
  id: string;
  user: string;
  machine: string;
  site: string;
  status: Status;
  score: number;
  alert: string;
  link: "Ethernet" | "Wi-Fi";
  quality: number;
  latency: number;
  loss: number;
  jitter: number;
};

const endpoints: Endpoint[] = [
  { id: "harbour-102", user: "Mia Torres", machine: "DESKTOP-HBR-0102", site: "Harbour CC", status: "Critical", score: 22, alert: "Packet loss 7.5%", link: "Ethernet", quality: 1.0, latency: 102, loss: 7.5, jitter: 14 },
  { id: "harbour-117", user: "Leo Park", machine: "DESKTOP-HBR-0117", site: "Harbour CC", status: "Critical", score: 26, alert: "Headset disconnected", link: "Wi-Fi", quality: 1.8, latency: 88, loss: 4.1, jitter: 22 },
  { id: "ridge-031", user: "Ana Silva", machine: "DESKTOP-RDG-0031", site: "Ridge Hub", status: "Critical", score: 31, alert: "High latency 284 ms", link: "Wi-Fi", quality: 2.1, latency: 284, loss: 1.2, jitter: 31 },
  { id: "ridge-044", user: "Sam Okafor", machine: "DESKTOP-RDG-0044", site: "Ridge Hub", status: "Warning", score: 48, alert: "Wi-Fi signal weak", link: "Wi-Fi", quality: 3.0, latency: 61, loss: 0.9, jitter: 18 },
  { id: "harbour-125", user: "Priya Nair", machine: "DESKTOP-HBR-0125", site: "Harbour CC", status: "Warning", score: 55, alert: "Calling app slow to respond", link: "Ethernet", quality: 3.4, latency: 47, loss: 0.4, jitter: 9 },
  { id: "bay-208", user: "Tom Reid", machine: "DESKTOP-BAY-0208", site: "Bay Office", status: "Warning", score: 59, alert: "Memory 91%", link: "Ethernet", quality: 3.6, latency: 38, loss: 0.2, jitter: 6 },
  { id: "bay-211", user: "Hana Ito", machine: "DESKTOP-BAY-0211", site: "Bay Office", status: "Healthy", score: 88, alert: "None", link: "Ethernet", quality: 4.4, latency: 21, loss: 0, jitter: 3 },
  { id: "ridge-050", user: "Noah Brooks", machine: "DESKTOP-RDG-0050", site: "Ridge Hub", status: "Healthy", score: 92, alert: "None", link: "Ethernet", quality: 4.6, latency: 18, loss: 0, jitter: 2 },
];

const initials = (n: string) => n.split(" ").map((p) => p[0]).join("");
const tone = (s: Status) => (s === "Critical" ? "crit" : s === "Warning" ? "warn" : "ok");

export function ClarionKeys() {
  const [open, setOpen] = useState<number | null>(0);
  const [pressed, setPressed] = useState<string | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLButtonElement | null)[]>([]);

  const flash = (k: string) => {
    setPressed(k);
    window.setTimeout(() => setPressed((p) => (p === k ? null : p)), 180);
  };

  const move = useCallback((d: 1 | -1) => {
    setOpen((i) => (i === null ? 0 : Math.min(endpoints.length - 1, Math.max(0, i + d))));
  }, []);

  // Keep the open row in view inside the list, without scrolling the page.
  useEffect(() => {
    if (open === null) return;
    const row = rows.current[open];
    const list = row?.parentElement;
    if (!row || !list) return;
    if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop;
    else if (row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = row.offsetTop + row.offsetHeight - list.clientHeight;
  }, [open]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (open === null) return;
      e.preventDefault();
      move(e.key === "ArrowDown" ? 1 : -1);
      flash(e.key);
    } else if (e.key === "Escape" && open !== null) {
      e.preventDefault();
      const was = open;
      setOpen(null);
      flash("Escape");
      rows.current[was]?.focus(); // focus goes back to the row you were on
    }
  };

  const ep = open === null ? null : endpoints[open];

  return (
    <div className="ck">
      <div className="ck-hint">
        <span>Click inside, then try</span>
        <Key k="ArrowUp" label="↑" pressed={pressed} onPress={() => { move(-1); flash("ArrowUp"); stage.current?.focus(); }} disabled={open === null || open === 0} />
        <Key k="ArrowDown" label="↓" pressed={pressed} onPress={() => { move(1); flash("ArrowDown"); stage.current?.focus(); }} disabled={open === null || open === endpoints.length - 1} />
        <Key k="Escape" label="Esc" pressed={pressed} onPress={() => { setOpen(null); flash("Escape"); }} disabled={open === null} />
      </div>

      <div className="ck-app" ref={stage} tabIndex={0} onKeyDown={onKey} role="group" aria-label="Clarion endpoints demo. With a computer open, use the up and down arrow keys to move between computers, and Escape to close.">
        <div className="ck-url" aria-hidden="true">
          clarion / endpoints{ep ? <>?device=<b>{ep.id}</b></> : null}
        </div>
        <div className={`ck-body${ep ? " has-sheet" : ""}`}>
          <div className="ck-list" role="list">
            <div className="ck-head" aria-hidden="true">
              <span>User / machine</span>
              <span>Status</span>
              <span>Alert</span>
            </div>
            {endpoints.map((e, i) => (
              <button
                key={e.id}
                ref={(el) => { rows.current[i] = el; }}
                role="listitem"
                className={`ck-row${open === i ? " on" : ""}`}
                onClick={() => { setOpen(i); stage.current?.focus(); }}
                aria-current={open === i ? "true" : undefined}
              >
                <span className="ck-who">
                  <i>{initials(e.user)}</i>
                  <span>
                    <b>{e.user}</b>
                    <small>{e.machine}</small>
                  </span>
                </span>
                <span><em className={`ck-pill ${tone(e.status)}`}>{e.status}</em></span>
                <span className="ck-alert">{e.alert}</span>
              </button>
            ))}
          </div>

          {ep && open !== null && (
            <aside className="ck-sheet" aria-label={`${ep.user}, ${ep.status}`}>
              <div className="ck-bar">
                <button aria-label="Previous endpoint" disabled={open === 0} onClick={() => { move(-1); stage.current?.focus(); }}>
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 10l4-4 4 4" /></svg>
                </button>
                <button aria-label="Next endpoint" disabled={open === endpoints.length - 1} onClick={() => { move(1); stage.current?.focus(); }}>
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" /></svg>
                </button>
                <span className="ck-count" aria-live="polite"><b>{open + 1}</b> of {endpoints.length}</span>
                <button className="ck-close" aria-label="Close" onClick={() => setOpen(null)}>
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
                </button>
              </div>
              <div className="ck-id" key={ep.id}>
                <i>{initials(ep.user)}</i>
                <div>
                  <b>{ep.user} <em className={`ck-pill ${tone(ep.status)}`}>{ep.status}</em></b>
                  <small>{ep.machine}</small>
                </div>
                <span className="ck-meta">{ep.site} · {ep.link}</span>
              </div>
              <div className="ck-tiles" key={ep.id + "-t"}>
                <Tile label="Quality" value={ep.quality.toFixed(1)} unit="/ 5" bad={ep.quality < 2.5} />
                <Tile label="Latency" value={String(ep.latency)} unit="ms" bad={ep.latency > 150} />
                <Tile label="Packet loss" value={ep.loss.toFixed(1)} unit="%" bad={ep.loss > 3} />
                <Tile label="Jitter" value={String(ep.jitter)} unit="ms" bad={ep.jitter > 30} />
              </div>
            </aside>
          )}
          {!ep && (
            <div className="ck-empty">Click a computer to open it. Then use ↑ and ↓ to move through the list without closing it.</div>
          )}
        </div>
      </div>
      <p className="ck-note">A working copy of the Clarion panel with made-up data. On a phone, tap the keys above.</p>
    </div>
  );
}

function Key({ k, label, pressed, onPress, disabled }: { k: string; label: string; pressed: string | null; onPress: () => void; disabled?: boolean }) {
  return (
    <button type="button" className={`ck-key${pressed === k ? " down" : ""}`} onClick={onPress} disabled={disabled} aria-label={k === "Escape" ? "Escape: close" : k === "ArrowUp" ? "Up arrow: previous computer" : "Down arrow: next computer"}>
      <kbd>{label}</kbd>
    </button>
  );
}

function Tile({ label, value, unit, bad }: { label: string; value: string; unit: string; bad: boolean }) {
  return (
    <div className={`ck-tile${bad ? " bad" : ""}`}>
      <span>{label}</span>
      <b>{value} <small>{unit}</small></b>
    </div>
  );
}
