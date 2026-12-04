import { dateParts } from "../format";
import type { Couple } from "../types";
import { ArtSlot } from "../ui/ArtSlot";
import { Caps, Divider, Panel, Photo } from "../ui/parts";

export function Hero({ couple: c }: { couple: Couple }) {
  const d = dateParts(c);
  return (
    <Panel frame="hero-frame" className="pt-14">
      <Caps className="text-[var(--muted)]">Together with our families</Caps>

      <h1 className="mt-5 font-[family-name:var(--font-script)] text-[64px] leading-[0.95] text-[var(--accent)]">
        {c.partner1.first}
        <span className="block py-1 text-4xl text-[var(--gold)]">&amp;</span>
        {c.partner2.first}
      </h1>
      <Caps className="mt-3 text-[var(--muted)]">
        {c.partner1.last} · {c.partner2.last}
      </Caps>

      <p className="mx-auto mt-5 max-w-[30ch] font-[family-name:var(--font-serif)] text-lg italic leading-snug">
        {c.intro}
      </p>

      <Photo
        src={c.photos.hero}
        alt={`${c.partner1.first} and ${c.partner2.first}`}
        slot="hero photo"
        className="mx-auto mt-8 aspect-[4/5] w-4/5 rounded-t-full border-4 border-[var(--paper-2)] shadow-lg"
      />

      {/* Date: weekday | big day | time */}
      <div className="mt-8">
        <Caps className="text-[var(--accent)]">{d.month}</Caps>
        <div className="mt-2 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <Caps className="border-y border-[var(--gold)]/60 py-2">{d.weekday}</Caps>
          <span className="font-[family-name:var(--font-serif)] text-6xl font-medium leading-none text-[var(--accent)]">
            {d.day}
          </span>
          <Caps className="border-y border-[var(--gold)]/60 py-2">{d.time}</Caps>
        </div>
        <Caps className="mt-2 text-[var(--accent)]">{d.year}</Caps>
      </div>

      <Divider />
      <ArtSlot name="wax seal" note="small ornament" className="mx-auto mt-6 h-16 w-16 rounded-full" />
    </Panel>
  );
}
