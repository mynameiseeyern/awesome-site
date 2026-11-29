"use client";
import { useEffect } from "react";

// Highlights the sub-nav chip for the chapter being read.
export function ChapterSpy() {
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".chapters a"));
    const heads = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean) as HTMLElement[];
    const onScroll = () => {
      const y = 140;
      let current = -1;
      heads.forEach((h, i) => {
        if (h.getBoundingClientRect().top <= y) current = i;
      });
      links.forEach((a, i) => a.classList.toggle("on", i === current));
      const nav = links[0]?.parentElement;
      if (nav && current >= 0) nav.scrollTo({ left: links[current].offsetLeft - 12, behavior: "smooth" });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return null;
}
