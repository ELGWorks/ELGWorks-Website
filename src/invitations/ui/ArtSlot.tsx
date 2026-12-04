import { ART } from "./art";

/**
 * Where artwork goes. Three layers, first match wins:
 *  1. your image, if the design lists it in `assets` (see designs/Layout.tsx + ART-PROMPTS.md)
 *  2. the vector art drawn in art.tsx
 *  3. a dashed placeholder (couple photos)
 *
 * Class strings are written out in full so Tailwind can see them.
 */
const IMG: Record<string, { hide: string; show: string }> = {
  "corner flowers": {
    hide: "[.has-art-corner_&]:hidden",
    show: "[.has-art-corner_&]:block bg-[image:var(--art-corner)]",
  },
  envelope: { hide: "[.has-art-envelope_&]:hidden", show: "[.has-art-envelope_&]:block bg-[image:var(--art-envelope)]" },
  "wax seal": { hide: "[.has-art-seal_&]:hidden", show: "[.has-art-seal_&]:block bg-[image:var(--art-seal)]" },
  church: { hide: "[.has-art-church_&]:hidden", show: "[.has-art-church_&]:block bg-[image:var(--art-church)]" },
  "reception venue": {
    hide: "[.has-art-reception_&]:hidden",
    show: "[.has-art-reception_&]:block bg-[image:var(--art-reception)]",
  },
  "desktop background": {
    hide: "[.has-art-backdrop_&]:hidden",
    show: "[.has-art-backdrop_&]:block bg-[image:var(--art-backdrop)] !bg-cover",
  },
};

export function ArtSlot({
  name,
  note,
  className = "",
}: {
  name: string;
  note?: string;
  className?: string;
}) {
  const Art = ART[name.endsWith("-frame") ? "frame" : name];
  if (Art) {
    const img = IMG[name];
    return (
      <div aria-hidden="true" className={`pointer-events-none ${className}`}>
        <div className={`h-full w-full [&>svg]:h-full [&>svg]:w-full ${img?.hide ?? ""}`}>
          <Art />
        </div>
        {img && <div className={`hidden h-full w-full bg-contain bg-center bg-no-repeat ${img.show}`} />}
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex items-center justify-center rounded-md border border-dashed border-[var(--slot)] bg-[var(--slot-fill)] ${className}`}
    >
      <span className="px-2 text-center font-[family-name:var(--font-caps)] text-[9px] uppercase leading-tight tracking-[0.18em] text-[var(--slot)]">
        Art · {name}
        {note && <span className="block normal-case tracking-normal opacity-80">{note}</span>}
      </span>
    </div>
  );
}
