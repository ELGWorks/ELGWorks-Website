"use client";

import { useEffect, useState } from "react";
import { useMusic } from "../ui/Shell";

/** Small player card. The song itself lives in <Shell> so it starts when the envelope opens. */
export function MusicPlayer() {
  const music = useMusic();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const a = music?.audioRef.current;
    if (!a) return;
    const onTime = () => setProgress(a.duration ? a.currentTime / a.duration : 0);
    a.addEventListener("timeupdate", onTime);
    return () => a.removeEventListener("timeupdate", onTime);
  }, [music?.audioRef]);

  if (!music?.title) return null;

  return (
    <section className="flex items-center gap-4 rounded-[var(--radius)] bg-[var(--accent)] px-6 py-5 text-[var(--on-accent)] shadow-[0_20px_60px_-25px_rgba(0,0,0,0.6)]">
      <button
        type="button"
        onClick={music.toggle}
        aria-label={music.playing ? "Pause music" : "Play music"}
        className="grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-full bg-[var(--on-accent)] text-[var(--accent)] transition hover:opacity-90"
      >
        {music.playing ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
        )}
      </button>
      <div className="min-w-0 flex-1 text-left">
        <p className="truncate font-[family-name:var(--font-serif)] text-lg italic">{music.title}</p>
        {music.artist && (
          <p className="truncate font-[family-name:var(--font-caps)] text-[10px] uppercase tracking-[0.2em] opacity-70">
            {music.artist}
          </p>
        )}
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-[var(--on-accent)]/20">
          <div className="h-full rounded-full bg-[var(--on-accent)]" style={{ width: `${progress * 100}%` }} />
        </div>
      </div>
    </section>
  );
}
