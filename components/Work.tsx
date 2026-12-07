"use client";
import "@/app/bean.css";
import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/content/projects";
import Link from "next/link";
import Image from "next/image";
import { getCaseStudy } from "@/content/case-studies";
import { CardArt } from "./CardArt";
import { cardArt } from "@/content/card-art";
import { play } from "./sound";

const Check = () => (
  <svg className="chk lbean" viewBox="0 0 18 18" aria-hidden="true">
    <ellipse className="bean-body" cx="9" cy="9" rx="5.6" ry="7.6" transform="rotate(32 9 9)" />
    <path className="bean-crease" d="M6.2 3.6c2.2 1.7 1.2 4 2.6 5.6s1.6 3.6 1 5.4" transform="rotate(32 9 9) translate(1.4 -.3)" />
  </svg>
);

export function Work() {
  const [open, setOpen] = useState<Project | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const show = (p: Project) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setOpen(p);
    play("open");
  };
  const hide = () => {
    setOpen(null);
    lastFocus.current?.focus();
  };

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) hide();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <>
      <section className="sec col">
        <h2 id="work">
          Selected work
        </h2>
        <p className="demo-note">Every product screen on this site uses made-up demo data, not real customer information.</p>
        <div className="grid">
          {projects.map((p, i) => {
            const cover = getCaseStudy(p.slug)?.cover;
            const inner = (
              <>
                <div className={`thumb${cardArt[p.slug] ? " art" : cover ? " photo" : ""}${!cardArt[p.slug] && cover && cover.width / cover.height > 1.9 ? " wide" : ""}`} style={{ ["--tint" as string]: `var(--${p.tint})` }}>
                  {cardArt[p.slug] ? (
                    <CardArt slug={p.slug} fallback={<p.Sketch />} />
                  ) : cover ? (
                    <Image src={cover.src} alt="" width={cover.width} height={cover.height} sizes="(max-width: 560px) 100vw, 560px" />
                  ) : (
                    <p.Sketch />
                  )}
                </div>
                <div className="body">
                  <h3>{p.title}</h3>
                  <p>{p.blurb}</p>
                  <div className="meta">
                    {p.company}, {p.years}
                  </div>
                </div>
              </>
            );
            const cls = `card${i === 0 ? " featured" : ""}`;
            return p.href ? (
              <Link key={p.slug} className={cls} href={p.href}>
                {inner}
              </Link>
            ) : (
              <button key={p.slug} className={cls} type="button" onClick={() => show(p)}>
                {inner}
              </button>
            );
          })}
        </div>
      </section>

      <div className={`scrim${open ? " on" : ""}`} onClick={hide} />
      <aside
        className={`peek${open ? " on" : ""}`}
        aria-hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-labelledby="peek-title"
      >
        {open && (
          <>
            <div className="bar">
              <span>Work / {open.title}</span>
              <button ref={closeBtn} className="close" type="button" aria-label="Close" onClick={hide}>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M3 3l10 10M13 3 3 13" />
                </svg>
              </button>
            </div>
            <div className="hero-img" style={{ ["--tint" as string]: `var(--${open.tint})` }}>
              <open.Sketch />
            </div>
            <h2 id="peek-title">{open.title}</h2>
            <div className="meta">
              {open.company}, {open.years}. {open.role}.
            </div>
            <p className="lead">{open.lead}</p>
            <h4>What I did</h4>
            <ul>
              {open.did.map((d) => (
                <li key={d}>
                  <Check />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <p className="ph">Screens for this one are still being cleared to share.</p>
          </>
        )}
      </aside>
    </>
  );
}
