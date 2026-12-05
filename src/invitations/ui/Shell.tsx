"use client";

import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import type { Couple } from "../types";
import { ArtSlot } from "./ArtSlot";

type Music = {
  playing: boolean;
  toggle: () => void;
  title?: string;
  artist?: string;
  audioRef: RefObject<HTMLAudioElement | null>;
};
const MusicContext = createContext<Music | null>(null);
export const useMusic = () => useContext(MusicContext);

/** Total length of the envelope animation (keep in step with the CSS below). */
const OPEN_MS = 2800;

/** Start the music with a gentle fade-in. Rejects quietly when the browser still says no. */
function startMusic(a: HTMLAudioElement, onPlay: () => void) {
  a.volume = 0;
  return a
    .play()
    .then(() => {
      onPlay();
      let v = 0;
      const id = setInterval(() => {
        v = Math.min(1, v + 0.04);
        a.volume = v;
        if (v >= 1) clearInterval(id);
      }, 100);
    })
    .catch(() => {
      a.volume = 1;
    });
}

/** The envelope animation. Each env-* class is a part of the Envelope drawing in art.tsx. */
const css = `
@keyframes inv-fade { to { opacity: 0 } }
@keyframes inv-seal { 0% { transform: scale(1); opacity: 1 } 35% { transform: scale(1.3) rotate(-8deg); opacity: 1 } 100% { transform: scale(1.7); opacity: 0 } }
@keyframes inv-flap { 0% { transform: scaleY(1); opacity: 1 } 99% { opacity: 1 } 100% { transform: scaleY(0); opacity: 0 } }
@keyframes inv-back { from { transform: scaleY(0); opacity: 1 } to { transform: scaleY(1); opacity: 1 } }
@keyframes inv-card {
  0%, 32% { transform: translateY(0) scale(1); opacity: 1 }
  54%, 64% { transform: translateY(-120px) scale(1); opacity: 1 }
  92% { transform: translateY(-120px) scale(9); opacity: 1 }
  100% { transform: translateY(-120px) scale(9); opacity: 0 }
}
@keyframes inv-drop { to { transform: translateY(80px); opacity: 0 } }
@keyframes inv-glow { 0% { transform: scale(.3); opacity: 0 } 40% { opacity: .85 } 100% { transform: scale(2.4); opacity: 0 } }
@keyframes inv-bg { 0%, 66% { opacity: 1 } 100% { opacity: 0 } }
@keyframes inv-spark { 0% { transform: translate(0, 0) scale(0); opacity: 0 } 25% { opacity: 1; transform: translate(calc(var(--dx) * .4), calc(var(--dy) * .4)) scale(1) } 100% { transform: translate(var(--dx), var(--dy)) scale(.2); opacity: 0 } }
.env-back { opacity: 0; transform-origin: 160px 62px; transform: scaleY(0) }
.env-seal { transform-origin: 160px 156px }
.env-flap { transform-origin: 160px 62px }
.env-card { transform-origin: 160px 89px }
.inv-opening .env-seal { animation: inv-seal .5s ease-in forwards }
.inv-opening .env-vline { animation: inv-fade .2s .3s forwards }
.inv-opening .env-flap { animation: inv-flap .45s .35s ease-in forwards }
.inv-opening .env-back { animation: inv-back .5s .7s ease-out forwards }
.inv-opening .env-card { animation: inv-card 2.8s cubic-bezier(.45,.05,.3,1) forwards }
.inv-opening .env-out { animation: inv-drop .7s 1.35s ease-in forwards }
.inv-opening .inv-glow { animation: inv-glow 1.9s .8s ease-out forwards }
.inv-opening .inv-spark { animation: inv-spark 1.3s ease-out forwards }
.inv-opening .inv-fade { animation: inv-fade .3s forwards }
.inv-opening.inv-overlay { animation: inv-bg 2.8s linear forwards }
@media (prefers-reduced-motion: reduce) { .inv-opening * , .inv-opening.inv-overlay { animation: none !important } }
`;

/** A tiny gold sparkle that flies out of the card as it rises. */
function Spark({ dx, dy, delay }: { dx: number; dy: number; delay: number }) {
  return (
    <span
      className="inv-spark pointer-events-none absolute left-1/2 top-[30%] h-2 w-2 rounded-full bg-[var(--gold)] opacity-0"
      style={{ "--dx": `${dx}px`, "--dy": `${dy}px`, animationDelay: `${delay}s` } as CSSProperties}
    />
  );
}

/**
 * Wraps the invitation: shows the envelope first, opens it on tap with a short animation, and plays the music.
 * Browsers only allow sound after the guest does something (tap, click, key press), so the music tries to start
 * as soon as the page loads and again on the first input. The envelope tap is the sure start.
 */
export function Shell({ couple, children }: { couple: Couple; children: ReactNode }) {
  const [state, setState] = useState<"closed" | "opening" | "open">("closed");
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const userPaused = useRef(false); // the guest paused it on purpose: don't restart on the next tap

  // No scrolling behind the envelope.
  useEffect(() => {
    document.documentElement.style.overflow = state === "open" ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [state]);

  // Autoplay: try now, then retry on every kind of input until the browser lets it through.
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const events = ["pointerdown", "pointerup", "click", "touchstart", "touchend", "keydown", "wheel", "scroll"] as const;
    const off = () => events.forEach((e) => window.removeEventListener(e, onInput, true));
    function onInput() {
      if (!a || userPaused.current || !a.paused) return;
      startMusic(a, () => setPlaying(true)).then(() => {
        if (!a.paused) off();
      });
    }
    startMusic(a, () => setPlaying(true)).then(() => {
      if (!a.paused) off();
    });
    events.forEach((e) => window.addEventListener(e, onInput, { capture: true, passive: true }));
    return off;
  }, []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      userPaused.current = false;
      a.volume = 1;
      a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      userPaused.current = true;
      a.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const a = audioRef.current;
    if (!a) return;
    a.muted = !a.muted;
    setMuted(a.muted);
  };

  function open() {
    if (state !== "closed") return;
    const a = audioRef.current;
    if (a && a.paused && !userPaused.current) startMusic(a, () => setPlaying(true));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setState("open");
      return;
    }
    setState("opening");
    setTimeout(() => setState("open"), OPEN_MS);
  }

  return (
    <MusicContext.Provider
      value={{ playing, toggle, title: couple.music?.title, artist: couple.music?.artist, audioRef }}
    >
      <style>{css}</style>
      {couple.music && (
        <audio
          ref={audioRef}
          src={couple.music.src}
          loop
          preload="auto"
          onPause={() => setPlaying(false)}
          onPlay={() => setPlaying(true)}
        />
      )}

      {children}

      {/* Mute / unmute, always visible (also over the envelope) */}
      {couple.music && (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Unmute music" : "Mute music"}
          className="fixed bottom-4 right-4 z-[60] grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-[var(--accent)] text-[var(--on-accent)] shadow-lg transition hover:scale-105"
        >
          {muted ? (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" />
              <path d="m22 9-6 6M16 9l6 6" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
            </svg>
          )}
        </button>
      )}

      {state !== "open" && (
        <div
          className={`inv-overlay fixed inset-0 z-50 flex flex-col items-center justify-center gap-10 bg-[var(--backdrop)] px-6 ${
            state === "opening" ? "inv-opening" : ""
          }`}
        >
          <button
            type="button"
            onClick={open}
            aria-label="Open the invitation"
            className="relative aspect-[4/3] w-full max-w-sm cursor-pointer rounded-xl transition-transform duration-500 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold)]"
          >
            {/* golden light behind the card as it rises */}
            <span className="inv-glow pointer-events-none absolute left-1/2 top-[30%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--gold)_0%,transparent_65%)] opacity-0" />
            <Spark dx={-150} dy={-110} delay={1.0} />
            <Spark dx={140} dy={-130} delay={1.1} />
            <Spark dx={-90} dy={-170} delay={1.2} />
            <Spark dx={100} dy={-60} delay={1.25} />
            <Spark dx={-170} dy={-30} delay={1.3} />
            <Spark dx={40} dy={-190} delay={1.35} />
            <ArtSlot name="envelope" note="envelope + wax seal, opens on click" className="absolute inset-0" />
            <span className="inv-fade absolute inset-x-0 top-[5%] text-center font-[family-name:var(--font-script)] text-3xl text-[var(--accent)]">
              You&apos;re invited!
            </span>
          </button>
          <p className="inv-fade font-[family-name:var(--font-caps)] text-xs uppercase tracking-[0.3em] text-[var(--gold)]">
            Tap to open · sound on
          </p>
        </div>
      )}
    </MusicContext.Provider>
  );
}
