"use client";
import { useEffect } from "react";
import { site } from "@/content/site";
import { Portrait } from "./Portrait";
import { Coffee } from "./Coffee";

export function Hero() {
  // Load sequence: everything marked .ld rises in once, right after mount.
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".ld");
    const t = setTimeout(() => els.forEach((el) => el.classList.add("in")), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="hero col">
      <div className="hero-grid">
      <div>
      <h1 className="ld">{site.hero.lede}</h1>
      <p className="sub ld" style={{ transitionDelay: ".12s" }}>
        {site.hero.sub}
      </p>
      <div className="cta ld" style={{ transitionDelay: ".22s" }}>
        <a className="btn primary" href="#work">
          See my work
        </a>
      </div>
      </div>
      <div className="portrait-wrap">
        <Portrait />
        <Coffee />
      </div>
      </div>
    </section>
  );
}
