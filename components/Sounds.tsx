"use client";
import { useEffect, useState } from "react";
import { initSound, play, setSoundEnabled, soundEnabled } from "./sound";

// Mounts once in the layout. Listens at the document level so components do not each need to
// know about sound; what plays is decided by what was clicked.
export function Sounds() {
  useEffect(() => {
    initSound();

    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("a, button, label, [data-sound]");
      if (!el) return;
      const named = el.dataset.sound as Parameters<typeof play>[0] | undefined;
      if (named) return play(named);
      if (el.classList.contains("card")) return play("select");
      if (el.closest(".top nav")) return play("nav");
      if (el.classList.contains("copy")) return play("copy");
      if (el.matches('[role="tab"]')) return play("tick");
      if (el.closest(".pic-control, .lab-dock-tabs, .lab-dock-brands")) return play("tick");
      if (el.closest(".pic-swatches") || el.classList.contains("lab-copy")) return play("copy");
      if (el.classList.contains("brew")) return play("select");
      if (el.classList.contains("close") || el.classList.contains("scrim")) return play("close");
      if (el.matches("label")) return; // handled by change below
      play("tap");
    };
    const onChange = (e: Event) => {
      const t = e.target as HTMLInputElement;
      if (t.type === "checkbox" || t.type === "radio") play(t.checked ? "on" : "off");
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).matches?.("input,textarea")) return;
      if (e.key === "s" || e.key === "S") {
        setSoundEnabled(!soundEnabled());
        window.dispatchEvent(new Event("eyn-sound-change"));
        return;
      }
      if (e.key === "Escape") play("close");
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("change", onChange, true);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("change", onChange, true);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  return null;
}

export function SoundToggle() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    initSound();
    setOn(soundEnabled());
    const sync = () => setOn(soundEnabled());
    window.addEventListener("eyn-sound-change", sync);
    return () => window.removeEventListener("eyn-sound-change", sync);
  }, []);
  return (
    <button
      type="button"
      data-sound="tick"
      aria-pressed={on}
      aria-label={on ? "Turn sound off" : "Turn sound on"}
      title={on ? "Sound on (S)" : "Sound off (S)"}
      onClick={() => {
        setSoundEnabled(!on);
        setOn(!on);
      }}
    >
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2.5 6v4h2.5l3.5 3V3L5 6z" />
        {on ? <path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.8 3.6a6 6 0 0 1 0 8.8" /> : <path d="M11 6.5l3 3M14 6.5l-3 3" />}
      </svg>
    </button>
  );
}
