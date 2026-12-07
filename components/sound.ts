// Tiny UI sound kit, synthesised with Web Audio so there are no files to load.
// Everything is quiet, short and slightly randomised so repeats do not sound mechanical.
// Mute state lives in localStorage ("eyn-sound"); the first gesture on the page unlocks audio.

export type SoundName = "tap" | "nav" | "select" | "on" | "off" | "tick" | "copy" | "pop" | "open" | "close";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let muted = false;
let lastAt: Record<string, number> = {};

export function soundEnabled() {
  return !muted;
}

export function setSoundEnabled(on: boolean) {
  muted = !on;
  try {
    localStorage.setItem("eyn-sound", on ? "on" : "off");
  } catch {}
  if (on) play("on");
}

export function initSound() {
  try {
    muted = localStorage.getItem("eyn-sound") === "off";
  } catch {}
}

function ensure(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.22; // overall level, deliberately low
    master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}

type Voice = { type: OscillatorType; f0: number; f1?: number; dur: number; gain?: number; delay?: number; q?: number };

// One short blip: a sine or triangle with a quick pitch slide and a fast exponential decay.
function blip(c: AudioContext, v: Voice) {
  const t = c.currentTime + (v.delay ?? 0);
  const o = c.createOscillator();
  const g = c.createGain();
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 2400;
  lp.Q.value = v.q ?? 0.7;
  o.type = v.type;
  o.frequency.setValueAtTime(v.f0, t);
  if (v.f1) o.frequency.exponentialRampToValueAtTime(v.f1, t + v.dur * 0.8);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(v.gain ?? 1, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + v.dur);
  o.connect(lp).connect(g).connect(master!);
  o.start(t);
  o.stop(t + v.dur + 0.02);
}

// A soft noise tick, for the mechanical part of a click.
function tick(c: AudioContext, dur = 0.018, gain = 0.5, delay = 0) {
  const t = c.currentTime + delay;
  const n = c.createBufferSource();
  const buf = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  n.buffer = buf;
  const hp = c.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 1800;
  const g = c.createGain();
  g.gain.value = gain;
  n.connect(hp).connect(g).connect(master!);
  n.start(t);
}

const jitter = (n: number, pct = 0.04) => n * (1 + (Math.random() * 2 - 1) * pct);

export function play(name: SoundName) {
  if (muted) return;
  const c = ensure();
  if (!c || !master) return;
  const now = performance.now();
  if (now - (lastAt[name] ?? 0) < 40) return; // debounce double fires
  lastAt[name] = now;

  switch (name) {
    case "tap": // generic button: a soft wooden tap
      tick(c, 0.014, 0.35);
      blip(c, { type: "sine", f0: jitter(520), f1: 380, dur: 0.07, gain: 0.5 });
      break;
    case "nav": // nav link: lighter, higher, a little glassy
      blip(c, { type: "triangle", f0: jitter(880), f1: 1180, dur: 0.09, gain: 0.35 });
      break;
    case "select": // picking a card: two-note rise
      tick(c, 0.012, 0.25);
      blip(c, { type: "sine", f0: jitter(440), f1: 520, dur: 0.08, gain: 0.45 });
      blip(c, { type: "sine", f0: jitter(660), f1: 780, dur: 0.1, gain: 0.4, delay: 0.055 });
      break;
    case "on": // switch on: click plus an upward blip
      tick(c, 0.02, 0.6);
      blip(c, { type: "sine", f0: 600, f1: 900, dur: 0.07, gain: 0.45, delay: 0.01 });
      break;
    case "off": // switch off: click plus a downward blip
      tick(c, 0.02, 0.6);
      blip(c, { type: "sine", f0: 700, f1: 420, dur: 0.07, gain: 0.4, delay: 0.01 });
      break;
    case "tick": // segmented control, keyboard shortcuts: just the click
      tick(c, 0.016, 0.55);
      blip(c, { type: "sine", f0: jitter(1200), dur: 0.03, gain: 0.2 });
      break;
    case "copy": // copied to clipboard: a small confirm
      blip(c, { type: "sine", f0: 740, dur: 0.06, gain: 0.4 });
      blip(c, { type: "sine", f0: 988, dur: 0.12, gain: 0.4, delay: 0.07 });
      break;
    case "pop": // a coffee bean landing
      blip(c, { type: "sine", f0: jitter(300, 0.15), f1: 120, dur: 0.06, gain: 0.5 });
      break;
    case "open": // side panel sliding in
      blip(c, { type: "triangle", f0: 330, f1: 560, dur: 0.16, gain: 0.3 });
      break;
    case "close": // side panel sliding out
      blip(c, { type: "triangle", f0: 560, f1: 330, dur: 0.14, gain: 0.28 });
      break;
  }
}
