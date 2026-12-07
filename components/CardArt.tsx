"use client";
import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from "react";
import { cardArt, type Frame } from "@/content/card-art";

// Plays once when the card scrolls into view. Hover is handled in CSS as a gentle wave.
export function usePlay<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.classList.add("play");
        io.disconnect();
      }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

export function Ground({ field }: { field: string[] }) {
  const id = useId().replace(/:/g, "");
  return (
    <>
      <div className="ca-blobs" aria-hidden="true">
        <i className="b1" style={{ background: field[1] }} />
        <i className="b2" style={{ background: field[2] }} />
        <i className="b3" style={{ background: field[3] }} />
      </div>
      <svg className="ca-grain" aria-hidden="true">
        <filter id={`g${id}`}>
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .5 0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#g${id})`} />
      </svg>
    </>
  );
}

function Screen({ frames, label, press, tilt, toast, mascot }: { frames: Frame[]; label?: string; press?: CSSProperties; tilt?: string; toast?: string; mascot?: { src: string; still: string } }) {
  const r = frames[0].w / frames[0].h;
  return (
    <div className={`ca-pane${label ? "" : " bare"}`} style={{ ["--r" as string]: r, ["--tilt" as string]: tilt ?? "0deg" }}>
      {label && <div className="ca-label">{label}</div>}
      <div className="ca-screen" style={{ aspectRatio: `${r}` }}>
        {frames.map((fr, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={fr.src} className={`f${i + 1}`} src={fr.src} alt="" loading="lazy" decoding="async" />
        ))}
        {press && <i className="ca-press" style={press} />}
      </div>
      {mascot && (
        <picture className="ca-mascot">
          <source srcSet={mascot.still} media="(prefers-reduced-motion: reduce)" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mascot.src} alt="" loading="lazy" decoding="async" />
        </picture>
      )}
      {toast && (
        <div className="ca-toast">
          <span className="dot" /> {toast}
        </div>
      )}
    </div>
  );
}

export function CardArt({ slug, fallback }: { slug: string; fallback?: ReactNode }) {
  const ref = usePlay<HTMLDivElement>();
  const art = cardArt[slug];
  if (!art) return <>{fallback}</>;
  return (
    <div ref={ref} className={`ca${art.dark ? " dark" : ""}`} style={{ background: art.field[0] }} aria-hidden="true">
      <Ground field={art.field} />
      {art.bleed ? (
        <img className="ca-bleed" src={art.bleed.src} width={art.bleed.w} height={art.bleed.h} alt="" loading="lazy" decoding="async" />
      ) : (
      <div className={`ca-stage${art.fan ? " fan" : ""}`}>
        {art.frames && art.fan ? (
          art.frames.map((fr, i) => <Screen key={fr.src} frames={[fr]} tilt={i ? "4deg" : "-4deg"} />)
        ) : art.frames ? (
          <Screen frames={art.frames} label={art.label} press={art.press} toast={art.toast} mascot={art.mascot} />
        ) : (
          <div className="ca-pane" style={{ ["--r" as string]: 1.5 }}>
            <div className="ca-label">{art.label}</div>
            <div className="ca-screen ca-skel" style={{ aspectRatio: "1.5" }}>
              <b />
              {[0, 1, 2, 3].map((i) => (
                <span key={i}>
                  <i />
                  <i />
                  <em />
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
      )}
    </div>
  );
}

// The opening of a case study: the same field, with a cream sheet that carries the title.
export function CasePoster({ slug, kicker, mark, children }: { slug: string; kicker: string; mark: string; children: ReactNode }) {
  const ref = usePlay<HTMLElement>();
  const art = cardArt[slug];
  return (
    <header ref={ref} className="ca ca-poster" style={{ background: art?.field[0] ?? "var(--paper-2)" }}>
      {art && <Ground field={art.field} />}
      <div className="ca-sheet">
        <div className="ca-kicker">{kicker}</div>
        {children}
        <div className="ca-mark">{mark}</div>
      </div>
    </header>
  );
}
