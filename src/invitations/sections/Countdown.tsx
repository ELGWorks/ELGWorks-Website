"use client";

import { useEffect, useState } from "react";
import type { Couple } from "../types";
import { Heading, Panel, Photo } from "../ui/parts";

function left(target: number) {
  const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
  return { Days: Math.floor(s / 86400), Hours: Math.floor(s / 3600) % 24, Minutes: Math.floor(s / 60) % 60, Seconds: s % 60 };
}

export function Countdown({ couple: c }: { couple: Couple }) {
  const target = new Date(c.date).getTime();
  // null until mounted: the server can't know the visitor's "now", so it renders dashes.
  const [t, setT] = useState<ReturnType<typeof left> | null>(null);

  useEffect(() => {
    const tick = () => setT(left(target));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <Panel frame="countdown-frame">
      <Heading title="The Countdown" sub="to forever has begun…" />

      <div className="grid grid-cols-4 gap-2" role="timer" aria-live="off">
        {(["Days", "Hours", "Minutes", "Seconds"] as const).map((k) => (
          <div key={k} className="rounded-xl border border-[var(--gold)]/50 bg-[var(--paper-2)] py-3">
            <span className="block font-[family-name:var(--font-serif)] text-3xl font-medium tabular-nums text-[var(--accent)]">
              {t ? String(t[k]).padStart(2, "0") : "--"}
            </span>
            <span className="font-[family-name:var(--font-caps)] text-[9px] uppercase tracking-[0.18em] text-[var(--muted)]">
              {k}
            </span>
          </div>
        ))}
      </div>

      <Photo
        src={c.photos.countdown}
        alt={`${c.partner1.first} and ${c.partner2.first}`}
        slot="countdown photo"
        className="mx-auto mt-8 aspect-[4/3] w-full rounded-2xl border-4 border-[var(--paper-2)] shadow-lg"
      />

      <p className="mt-6 font-[family-name:var(--font-script)] text-4xl text-[var(--accent)]">We can&apos;t wait</p>
      <p className="font-[family-name:var(--font-serif)] text-lg italic text-[var(--muted)]">to celebrate with you</p>
    </Panel>
  );
}
