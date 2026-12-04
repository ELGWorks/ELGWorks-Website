import type { Couple } from "../types";
import { Caps, Divider, Heading, Panel } from "../ui/parts";

export function Details({ couple: c }: { couple: Couple }) {
  return (
    <Panel frame="details-frame">
      <Heading title="The Details" />

      <Caps className="font-semibold text-[var(--accent)]">Dress Code</Caps>
      <p className="mt-3 font-[family-name:var(--font-serif)] text-lg leading-snug">
        <span className="block text-sm not-italic text-[var(--muted)]">Principal Sponsors</span>
        {c.dressCode.sponsors}
      </p>
      <p className="mt-3 font-[family-name:var(--font-serif)] text-lg leading-snug">
        <span className="block text-sm text-[var(--muted)]">Guests</span>
        {c.dressCode.guests}
      </p>

      <ul className="mt-6 flex justify-center gap-4">
        {c.palette.map((p) => (
          <li key={p.hex} className="flex flex-col items-center gap-1.5">
            <span className="h-11 w-11 rounded-full border-2 border-[var(--paper-2)] shadow" style={{ background: p.hex }} />
            <span className="font-[family-name:var(--font-caps)] text-[9px] uppercase tracking-[0.15em] text-[var(--muted)]">
              {p.name}
            </span>
          </li>
        ))}
      </ul>

      <div className="my-8">
        <Divider />
      </div>

      <Caps className="font-semibold text-[var(--accent)]">Gift Guide</Caps>
      <p className="mx-auto mt-3 max-w-[32ch] font-[family-name:var(--font-serif)] text-lg italic leading-snug">
        {c.giftNote}
      </p>

      {c.hashtag && (
        <p className="mt-8 font-[family-name:var(--font-script)] text-3xl text-[var(--accent)]">{c.hashtag}</p>
      )}
    </Panel>
  );
}
