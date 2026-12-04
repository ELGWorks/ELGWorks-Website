"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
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

/**
 * Wraps the invitation: shows the envelope first, opens it on click and starts the music
 * (browsers only allow sound after a click, so the envelope doubles as the "play" button).
 */
export function Shell({ couple, children }: { couple: Couple; children: ReactNode }) {
  const [state, setState] = useState<"closed" | "opening" | "open">("closed");
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // No scrolling behind the envelope.
  useEffect(() => {
    document.documentElement.style.overflow = state === "open" ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [state]);

  // Try to start the music as soon as the page loads. Browsers usually refuse until the guest taps
  // (then the envelope tap below starts it), but some allow it, e.g. in-app browsers.
  useEffect(() => {
    audioRef.current?.play().then(() => setPlaying(true)).catch(() => {});
  }, []);

  const play = () => audioRef.current?.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) play();
    else {
      a.pause();
      setPlaying(false);
    }
  };

  function open() {
    if (state !== "closed") return;
    play();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setState("opening");
    setTimeout(() => setState("open"), reduced ? 0 : 900);
  }

  return (
    <MusicContext.Provider
      value={{ playing, toggle, title: couple.music?.title, artist: couple.music?.artist, audioRef }}
    >
      {couple.music && (
        <audio ref={audioRef} src={couple.music.src} loop preload="none" onPause={() => setPlaying(false)} />
      )}

      {children}

      {state !== "open" && (
        <div
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-10 bg-[var(--backdrop)] px-6 transition-opacity duration-700 ${
            state === "opening" ? "opacity-0" : "opacity-100"
          }`}
        >
          <button
            type="button"
            onClick={open}
            aria-label="Open the invitation"
            className={`relative aspect-[4/3] w-full max-w-sm cursor-pointer rounded-xl transition-transform duration-700 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold)] ${
              state === "opening" ? "scale-110" : ""
            }`}
          >
            <ArtSlot name="envelope" note="envelope + wax seal, opens on click" className="absolute inset-0" />
            <span className="absolute inset-x-0 top-[5%] text-center font-[family-name:var(--font-script)] text-3xl text-[var(--accent)]">
              You&apos;re invited!
            </span>
          </button>
          <p className="font-[family-name:var(--font-caps)] text-xs uppercase tracking-[0.3em] text-[var(--gold)]">
            Tap the envelope to open · sound on
          </p>
        </div>
      )}
    </MusicContext.Provider>
  );
}