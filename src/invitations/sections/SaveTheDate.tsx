import { dateParts, initials } from "../format";
import type { Couple } from "../types";
import { Photo } from "../ui/parts";

export function SaveTheDate({ couple: c }: { couple: Couple }) {
  return (
    <section className="relative overflow-hidden rounded-[var(--radius)] bg-[var(--backdrop)] text-[var(--on-backdrop)] shadow-[0_20px_60px_-25px_rgba(0,0,0,0.6)]">
      {/* The wrapper holds the size; Photo itself is `relative`, so it can't also be absolutely positioned. */}
      <div className="absolute inset-0">
        <Photo src={c.photos.saveTheDate} alt="" slot="save-the-date photo" className="h-full w-full" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--backdrop)]/30 via-[var(--backdrop)]/60 to-[var(--backdrop)]/90" />

      <div className="relative flex min-h-[520px] flex-col items-center justify-end px-7 pb-14 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full border border-[var(--gold)] font-[family-name:var(--font-caps)] text-xl tracking-widest text-[var(--gold)]">
          {initials(c)}
        </span>
        <p className="mt-6 font-[family-name:var(--font-script)] text-5xl">Save</p>
        <p className="-mt-2 font-[family-name:var(--font-caps)] text-4xl tracking-[0.15em]">the Date</p>
        <p className="mt-4 font-[family-name:var(--font-serif)] text-2xl tracking-[0.2em] text-[var(--gold)]">
          {dateParts(c).short}
        </p>
        {/* Optional large bouquet, shown when the design supplies bouquet.webp */}
        <div className="mt-6 hidden h-52 w-full bg-[image:var(--art-bouquet)] bg-contain bg-center bg-no-repeat [.has-art-bouquet_&]:block" />
      </div>
    </section>
  );
}
