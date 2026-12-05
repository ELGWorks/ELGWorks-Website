import type { CSSProperties } from "react";
import type { Couple } from "../types";
import { ArtSlot } from "../ui/ArtSlot";
import { Shell } from "../ui/Shell";
import { Hero } from "../sections/Hero";
import { MusicPlayer } from "../sections/MusicPlayer";
import { Countdown } from "../sections/Countdown";
import { Location } from "../sections/Location";
import { Details } from "../sections/Details";
import { Gallery } from "../sections/Gallery";
import { Gifts } from "../sections/Gifts";
import { Entourage } from "../sections/Entourage";
import { Rsvp } from "../sections/Rsvp";
import { SaveTheDate } from "../sections/SaveTheDate";

/** The colors every skin must define. Pastel and dark are two sets of these. */
export type Skin = {
  backdrop: string; // page background behind the cards
  paper: string; // card background
  paper2: string; // inputs, photo borders
  ink: string; // body text
  muted: string; // secondary text
  accent: string; // titles, buttons, player
  gold: string; // thin lines and ornaments
  onAccent: string; // text on accent buttons
  onBackdrop: string; // text over the backdrop and over photos
};

export type Look = "minimal" | "floral";

/** Which flower arrangement the art uses: daisy (soft), rose (classic), wild (vibrant). */
export type Flora = "daisy" | "rose" | "wild";

/** Image files a design can supply: /public/designs/<folder>/<key>.webp (see ART-PROMPTS.md). */
export type ArtKey = "corner" | "envelope" | "seal" | "church" | "reception" | "backdrop" | "bouquet";

/** Fonts are passed in as a class string (the CSS variables from next/font). */
export function skinStyle(s: Skin, radius: string): CSSProperties {
  return {
    "--backdrop": s.backdrop,
    "--paper": s.paper,
    "--paper-2": s.paper2,
    "--ink": s.ink,
    "--muted": s.muted,
    "--accent": s.accent,
    "--gold": s.gold,
    "--on-accent": s.onAccent,
    "--on-backdrop": s.onBackdrop,
    "--radius": radius,
    "--slot": s.gold,
    "--slot-fill": "rgba(128,128,128,0.07)",
  } as CSSProperties;
}

/**
 * The shared page: same sections in the same order for every design.
 * A design file only supplies fonts, a skin, a look, a flora and a corner radius.
 */
export function Layout({
  couple,
  fonts,
  look,
  flora = "daisy",
  skin,
  radius,
  artDir,
  assets = [],
}: {
  couple: Couple;
  fonts: string;
  look: Look;
  flora?: Flora;
  skin: Skin;
  radius: string;
  /** Public folder holding this design's images, e.g. "/designs/green-floral". */
  artDir?: string;
  /** Which images exist in that folder. Anything not listed keeps the vector art. */
  assets?: ArtKey[];
}) {
  return (
    <div
      style={{
        ...skinStyle(skin, radius),
        ...Object.fromEntries(assets.map((k) => [`--art-${k}`, `url(${artDir}/${k}.webp)`])),
      }}
      className={`look-${look} flora-${flora} ${assets.map((k) => `has-art-${k}`).join(" ")} ${fonts} min-h-svh bg-[var(--backdrop)] font-[family-name:var(--font-serif)] text-[var(--ink)]`}
    >
      <ArtSlot
        name="desktop background"
        note="full-screen texture / scenery, md and up"
        className="fixed inset-4 hidden overflow-hidden rounded-3xl md:block"
      />
      <Shell couple={couple}>
        <main className="relative mx-auto flex max-w-[480px] flex-col gap-5 px-3 py-5 md:py-10">
          <Hero couple={couple} />
          <MusicPlayer />
          <Countdown couple={couple} />
          <Location couple={couple} />
          <Gallery couple={couple} />
          <Details couple={couple} />
          <Entourage couple={couple} />
          <Gifts couple={couple} />
          <Rsvp couple={couple} />
          <SaveTheDate couple={couple} />
        </main>
      </Shell>
    </div>
  );
}
