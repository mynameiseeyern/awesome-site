"use client";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/content/projects";
import { getCaseStudy } from "@/content/case-studies";
import { cardArt } from "@/content/card-art";
import { CardArt } from "./CardArt";

// Previous and next case study, as two cards in the same style as the home grid.
// Order follows the home page, and wraps round at either end.
export function CaseNav({ slug }: { slug: string }) {
  const list = projects.filter((p) => p.href);
  const i = list.findIndex((p) => p.slug === slug);
  if (i < 0 || list.length < 2) return null;
  const prev = list[(i - 1 + list.length) % list.length];
  const next = list[(i + 1) % list.length];
  const items = list.length === 2 ? [{ dir: "Next", p: next }] : [{ dir: "Previous", p: prev }, { dir: "Next", p: next }];

  return (
    <nav className="case-nav" aria-label="More case studies">
      <div className="grid">
        {items.map(({ dir, p }) => {
          const cover = getCaseStudy(p.slug)?.cover;
          return (
            <Link key={dir} className={`card case-nav-${dir.toLowerCase()}`} href={p.href!}>
              <div className={`thumb${cardArt[p.slug] ? " art" : cover ? " photo" : ""}`} style={{ ["--tint" as string]: `var(--${p.tint})` }}>
                {cardArt[p.slug] ? (
                  <CardArt slug={p.slug} fallback={<p.Sketch />} />
                ) : cover ? (
                  <Image src={cover.src} alt="" width={cover.width} height={cover.height} sizes="(max-width: 560px) 100vw, 380px" />
                ) : (
                  <p.Sketch />
                )}
              </div>
              <div className="body">
                <span className="case-nav-dir">
                  {dir === "Previous" ? "← " : ""}
                  {dir}
                  {dir === "Next" ? " →" : ""}
                </span>
                <h3>{p.title}</h3>
                <p>{p.blurb}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
