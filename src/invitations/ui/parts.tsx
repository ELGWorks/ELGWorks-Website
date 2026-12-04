import Image from "next/image";
import type { ReactNode } from "react";
import { ArtSlot } from "./ArtSlot";
import { LotusMark } from "./art";

/** One "card" of the invitation, with a slot for its decorative frame behind the content. */
export function Panel({
  frame,
  children,
  className = "",
}: {
  frame: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`relative overflow-hidden rounded-[var(--radius)] bg-[var(--paper)] px-7 py-12 [.look-floral_&]:py-16 text-center text-[var(--ink)] shadow-[0_20px_60px_-25px_rgba(0,0,0,0.6)] [.flora-wild_&]:border-[3px] [.flora-wild_&]:border-[var(--accent)] [.flora-wild_&]:shadow-[7px_7px_0_var(--accent)] ${className}`}>
      {/* Floral designs only: decorative frame + corner flowers behind the content */}
      <div className="absolute inset-2.5 hidden [.look-floral:not(.flora-wild)_&]:block">
        <ArtSlot name={frame} note="frame / border, behind content" className="h-full w-full" />
      </div>
      <ArtSlot name="corner flowers" className="absolute left-0 top-0 hidden h-20 w-20 [.flora-wild_&]:h-32 [.flora-wild_&]:w-32 [.has-art-corner_&]:h-36 [.has-art-corner_&]:w-36 [.look-floral_&]:block" />
      <ArtSlot name="corner flowers" className="absolute bottom-0 right-0 hidden h-20 w-20 rotate-180 [.flora-wild_&]:h-32 [.flora-wild_&]:w-32 [.has-art-corner_&]:h-36 [.has-art-corner_&]:w-36 [.look-floral_&]:block" />
      <div className="relative">{children}</div>
    </section>
  );
}

/** Script title like "The Countdown", with an optional caps line under it. */
export function Heading({ title, sub }: { title: string; sub?: string }) {
  return (
    <header className="mb-6">
      <h2 className="font-[family-name:var(--font-script)] text-[44px] leading-tight text-[var(--accent)]">{title}</h2>
      {sub && <p className="mt-1 font-[family-name:var(--font-serif)] text-lg italic text-[var(--muted)]">{sub}</p>}
      <Divider />
    </header>
  );
}

export function Divider() {
  return (
    <div aria-hidden="true" className="mx-auto mt-3 flex w-40 items-center gap-2 text-[var(--gold)]">
      <span className="h-px flex-1 bg-current opacity-60" />
      <span className="text-[10px] [.look-floral_&]:hidden">◆</span>
      <span className="hidden h-6 w-7 [.look-floral_&]:block"><LotusMark /></span>
      <span className="h-px flex-1 bg-current opacity-60" />
    </div>
  );
}

export function Caps({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-[family-name:var(--font-caps)] text-[11px] uppercase tracking-[0.22em] ${className}`}>{children}</p>
  );
}

/** Couple photo, or a placeholder when the couple hasn't sent it yet. */
export function Photo({
  src,
  alt,
  slot,
  className = "",
}: {
  src?: string;
  alt: string;
  slot: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes="(min-width: 768px) 480px, 100vw" className="object-cover" />
      ) : (
        <ArtSlot name={slot} note="couple photo" className="absolute inset-0 rounded-none" />
      )}
    </div>
  );
}
