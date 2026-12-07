"use client";
import { useEffect, useRef, useState } from "react";
import "./sticker-chat.css";

// A pretend WhatsApp group chat for the Dibby case study. Pick a sticker from the tray and send it.
// Every now and then a friend sticker-replies. Stickers are Ee's real WhatsApp packs.

type Sticker = { src: string; label: string };
type Msg = { id: number; from: string; text?: string; sticker?: Sticker };

const P = "/work/dibby/stickers/planning/";
const S = "/work/dibby/stickers/slang/";
const s = (dir: string, file: string, label: string): Sticker => ({ src: dir + file, label });

const PACKS: { name: string; items: Sticker[] }[] = [
  {
    name: "Planning",
    items: [
      s(P, "01-dibs.webp", "dibs!"), s(P, "02-on-it.webp", "on it"), s(P, "03-im-in.webp", "I'm in"),
      s(P, "04-whos-in.webp", "who's in?"), s(P, "09-47.webp", "47 messages??"), s(P, "10-locked.webp", "locked in."),
      s(P, "11-spin.webp", "spin for it"), s(P, "12-cent.webp", "split to the cent"), s(P, "13-mvp.webp", "MVP"),
      s(P, "14-cant.webp", "can't make it. next one?"), s(P, "15-missed.webp", "what'd I miss"), s(P, "16-on-my-way.webp", "on my way"),
    ],
  },
  {
    name: "Slang",
    items: [
      s(S, "01-heaps-keen.webp", "heaps keen"), s(S, "02-say-less.webp", "say less"), s(S, "03-ate.webp", "ate. no crumbs"),
      s(S, "04-cooked.webp", "we're cooked"), s(S, "05-yeah-nah.webp", "yeah nah"), s(S, "06-nah-yeah.webp", "nah yeah"),
      s(S, "07-it-is-what-it-is.webp", "it is what it is"), s(S, "08-rent-free.webp", "rent free"), s(S, "09-delulu.webp", "delulu"),
      s(S, "10-sus.webp", "sus"), s(S, "11-on-read.webp", "left on read"), s(S, "12-fomo.webp", "fomo"),
      s(S, "13-dead.webp", "I'm dead"), s(S, "14-slay.webp", "slay"), s(S, "15-brb.webp", "brb"),
      s(S, "16-no-cap.webp", "no cap"), s(S, "17-main-character.webp", "main character"), s(S, "18-obsessed.webp", "obsessed"),
      s(S, "19-screaming.webp", "I'm screaming"), s(S, "20-side-eye.webp", "side eye"), s(S, "21-touch-grass.webp", "touch grass"),
      s(S, "22-vibe.webp", "it's a vibe"), s(S, "23-not-again.webp", "not again"), s(S, "24-send-it.webp", "send it"),
    ],
  },
];

const ALL = PACKS.flatMap((p) => p.items);
const FRIENDS = [
  { name: "Mia", colour: "#1F8F5F" },
  { name: "Sam", colour: "#C0392B" },
  { name: "Jordan", colour: "#2C6FD6" },
  { name: "Kai", colour: "#8E44AD" },
];

const START: Msg[] = [
  { id: 1, from: "Mia", text: "dinner fri?? 🥟" },
  { id: 2, from: "Sam", sticker: ALL.find((x) => x.label === "heaps keen") },
  { id: 3, from: "Jordan", text: "who's organising this time" },
];

export function StickerChat({ caption }: { caption?: string }) {
  const [msgs, setMsgs] = useState<Msg[]>(START);
  const [tab, setTab] = useState(0);
  const [typing, setTyping] = useState<string | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const nextId = useRef(100);
  const sent = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: msgs.length > START.length ? "smooth" : "auto" });
  }, [msgs, typing]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const send = (st: Sticker) => {
    setMsgs((m) => [...m, { id: nextId.current++, from: "You", sticker: st }]);
    sent.current += 1;
    // A friend replies to the first sticker, then to every third one.
    if (sent.current !== 1 && sent.current % 3 !== 0) return;
    const friend = FRIENDS[(sent.current + 1) % FRIENDS.length];
    const pool = ALL.filter((x) => x.src !== st.src);
    const reply = pool[(sent.current * 7) % pool.length];
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setTyping(friend.name), 500);
    timer.current = setTimeout(() => {
      setTyping(null);
      setMsgs((m) => [...m, { id: nextId.current++, from: friend.name, sticker: reply }]);
    }, 1500);
  };

  const reset = () => {
    if (timer.current) clearTimeout(timer.current);
    setTyping(null);
    sent.current = 0;
    setMsgs(START);
  };

  const colour = (name: string) => FRIENDS.find((f) => f.name === name)?.colour ?? "#555";

  return (
    <figure className="plate sticker-chat">
      <div className="plate-top" aria-hidden="true" />
      <div className="sc-phone">
        <div className="sc-top">
          <span className="sc-avatar" aria-hidden="true">🍜</span>
          <span className="sc-title">
            <b>The crew</b>
            <small>{typing ? `${typing} is choosing a sticker…` : "Mia, Sam, Jordan, Kai, You"}</small>
          </span>
          <button type="button" className="sc-reset" onClick={reset}>
            Start again
          </button>
        </div>
        <div className="sc-log" ref={log} role="log" aria-live="polite" aria-label="Group chat">
          {msgs.map((m) => {
            const me = m.from === "You";
            return (
              <div key={m.id} className={`sc-msg${me ? " me" : ""}${m.sticker ? " st" : ""}`}>
                {!me && <span className="sc-name" style={{ color: colour(m.from) }}>{m.from}</span>}
                {m.sticker ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={m.sticker.src} alt={`Sticker: ${m.sticker.label}`} width={512} height={512} />
                ) : (
                  <span className="sc-bubble">{m.text}</span>
                )}
              </div>
            );
          })}
          {typing && (
            <div className="sc-msg sc-typing" aria-hidden="true">
              <span className="sc-name" style={{ color: colour(typing) }}>{typing}</span>
              <span className="sc-bubble"><i /><i /><i /></span>
            </div>
          )}
        </div>
        <div className="sc-tray">
          <div className="sc-tabs" role="tablist" aria-label="Sticker packs">
            {PACKS.map((p, i) => (
              <button key={p.name} type="button" role="tab" aria-selected={tab === i} className={tab === i ? "on" : ""} onClick={() => setTab(i)}>
                {p.name} <i>{p.items.length}</i>
              </button>
            ))}
            <span className="sc-hint">Tap a sticker to send it</span>
          </div>
          <div className="sc-grid" role="tabpanel" aria-label={`${PACKS[tab].name} stickers`}>
            {PACKS[tab].items.map((st) => (
              <button key={st.src} type="button" className="sc-pick" onClick={() => send(st)} aria-label={`Send ${st.label}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={st.src} alt="" width={512} height={512} loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </div>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
