/**
 * Original vector artwork, drawn in code. Every color comes from the design's skin
 * (--accent, --gold, --paper, --on-accent), so the same art fits every color and tone.
 * ArtSlot picks these by name; names not listed here (couple photos) stay placeholders.
 */
import type { ReactNode } from "react";

const A = "var(--accent)";
const G = "var(--gold)";

/** A leaf pointing along +x from (0,0). */
function Leaf({ x, y, r = 0, s = 1, o = 0.6, onAccent = false }: { x: number; y: number; r?: number; s?: number; o?: number; onAccent?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path
        d="M0 0C8-12 28-12 38 0C28 12 8 12 0 0Z"
        fill={onAccent ? "var(--on-accent)" : A}
        fillOpacity={o}
        stroke={onAccent ? "none" : G}
        strokeWidth=".8"
      />
      {!onAccent && <path d="M2 0H34" stroke={G} strokeWidth=".7" opacity=".8" />}
    </g>
  );
}

/** A detailed daisy-like bloom seen from above: back petals, front petals with veins, dotted center. About 50 wide at s=1. */
const PETAL = "M0-4C-8-9-9-21 0-25C9-21 8-9 0-4Z";
function Bloom({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const back = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5];
  const front = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      {back.map((a) => (
        <path key={a} d={PETAL} transform={`rotate(${a}) scale(.82)`} fill={A} fillOpacity=".28" stroke={G} strokeWidth=".9" />
      ))}
      {front.map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d={PETAL} fill="var(--paper)" />
          <path d={PETAL} fill={A} fillOpacity=".4" stroke={G} strokeWidth="1.1" />
          <path d="M0-7V-20M-2.6-8C-3.6-12-3.6-16-2-20M2.6-8C3.6-12 3.6-16 2-20" stroke={G} strokeWidth=".6" fill="none" opacity=".85" />
        </g>
      ))}
      <circle r="5.6" fill="var(--paper)" stroke={G} strokeWidth="1.1" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} cx="0" cy="-3.1" r=".85" fill={G} transform={`rotate(${a})`} />
      ))}
      <circle r="1.1" fill={G} />
    </g>
  );
}

/** Rose seen from above: rings of rounded petals spiralling into a tight center. About 46 wide at s=1. */
function Rose({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const ring = (n: number, off: number, cy: number, rx: number, ry: number, o: number) =>
    Array.from({ length: n }, (_, i) => (
      <g key={`${n}-${i}`} transform={`rotate(${off + (360 / n) * i})`}>
        <ellipse cx="0" cy={cy} rx={rx} ry={ry} fill="var(--paper)" />
        <ellipse cx="0" cy={cy} rx={rx} ry={ry} fill={A} fillOpacity={o} stroke={G} strokeWidth=".9" />
      </g>
    ));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {ring(7, 0, -15, 10, 10, 0.25)}
      {ring(6, 25, -10.5, 8, 8.5, 0.4)}
      {ring(5, 10, -6.5, 6, 6.5, 0.55)}
      {ring(3, 40, -3, 4, 4.2, 0.7)}
      <path d="M-2.2 0C-2-3 2-3 2.2 0C2 2 -1 2.6-2 0Z" fill={G} />
      <path d="M-9-9C-4-14 5-14 9-9M-12-3C-9-11 9-11 12-3" fill="none" stroke={G} strokeWidth=".5" opacity=".7" />
    </g>
  );
}

/** Five-petal blossom with notched petals and stamens. About 40 wide at s=1. */
function Blossom({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      {[0, 72, 144, 216, 288].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0-3C-12-8-13-20-4-21L0-18L4-21C13-20 12-8 0-3Z" fill="var(--paper)" />
          <path d="M0-3C-12-8-13-20-4-21L0-18L4-21C13-20 12-8 0-3Z" fill={A} fillOpacity=".38" stroke={G} strokeWidth="1" />
          <path d="M0-6V-15" stroke={G} strokeWidth=".6" opacity=".8" />
        </g>
      ))}
      {[0, 72, 144, 216, 288].map((a) => (
        <g key={a} transform={`rotate(${a + 36})`}>
          <path d="M0 0V-8" stroke={G} strokeWidth=".7" />
          <circle cy="-9" r="1.5" fill={G} />
        </g>
      ))}
      <circle r="2.4" fill={G} />
    </g>
  );
}

/** Tulip-style lotus seen from the side: pointed petals fanning out. About 36 wide, 30 tall at s=1. */
function Lotus({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d="M-4 0C-16-3-20-12-18-16C-10-14-6-8-4 0Z" fill={A} fillOpacity=".3" stroke={G} strokeWidth=".9" />
      <path d="M4 0C16-3 20-12 18-16C10-14 6-8 4 0Z" fill={A} fillOpacity=".3" stroke={G} strokeWidth=".9" />
      <path d="M-3 0C-11-6-12-16-7-22C-2-16-1-8-3 0Z" fill={A} fillOpacity=".5" stroke={G} strokeWidth=".9" />
      <path d="M3 0C11-6 12-16 7-22C2-16 1-8 3 0Z" fill={A} fillOpacity=".5" stroke={G} strokeWidth=".9" />
      <path d="M0 2C-8-6-6-20 0-27C6-20 8-6 0 2Z" fill="var(--paper)" />
      <path d="M0 2C-8-6-6-20 0-27C6-20 8-6 0 2Z" fill={A} fillOpacity=".65" stroke={G} strokeWidth="1" />
      <path d="M0-3V-21" stroke={G} strokeWidth=".6" opacity=".8" />
    </g>
  );
}

/** Small bud: three leaves and a closed flower head. Good filler between big blooms. */
function Bud({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 0C-6-4-8-10-5-14C-1-10 0-5 0 0Z" fill={A} fillOpacity=".5" stroke={G} strokeWidth=".7" />
      <path d="M0 0C6-4 8-10 5-14C1-10 0-5 0 0Z" fill={A} fillOpacity=".5" stroke={G} strokeWidth=".7" />
      <path d="M0 0C-4-8-3-16 0-20C3-16 4-8 0 0Z" fill={A} fillOpacity=".75" stroke={G} strokeWidth=".8" />
    </g>
  );
}

/**
 * Corner clusters (top-left; Panel rotates a copy for the bottom-right). One arrangement per flora:
 * daisy = light and airy (soft), rose = tight and classic (classic), wild = oversized and bleeding off the card (vibrant).
 */
function CornerFlowers() {
  return (
    <>
      <svg viewBox="0 0 120 120" aria-hidden="true" className="hidden [.flora-daisy_&]:block">
        <path d="M4 60C20 52 40 40 62 34M60 4C52 20 40 40 34 62" stroke={G} strokeWidth=".9" fill="none" opacity=".7" />
        <Leaf x={64} y={52} r={18} s={1.05} />
        <Leaf x={52} y={66} r={72} s={1.05} />
        <Leaf x={78} y={34} r={-8} s={.9} o={0.5} />
        <Leaf x={34} y={80} r={82} s={.9} o={0.5} />
        <Leaf x={96} y={22} r={-4} s={.65} o={0.45} />
        <Leaf x={22} y={96} r={86} s={.65} o={0.45} />
        <Bloom x={36} y={36} s={1.45} />
        <Bud x={62} y={20} s={.7} r={-30} />
        <Bud x={20} y={62} s={.7} r={-150} />
        <Bloom x={92} y={14} s={.5} />
        <Bloom x={14} y={92} s={.5} />
      </svg>
      <svg viewBox="0 0 120 120" aria-hidden="true" className="hidden [.flora-rose_&]:block">
        <path d="M2 84C10 52 52 10 84 2" stroke={G} strokeWidth="1" fill="none" opacity=".75" />
        <path d="M2 100C14 62 62 14 100 2" stroke={G} strokeWidth=".6" fill="none" opacity=".5" />
        <Leaf x={58} y={40} r={-20} s={1.1} />
        <Leaf x={40} y={58} r={110} s={1.1} />
        <Leaf x={74} y={26} r={-45} s={.8} o={0.5} />
        <Leaf x={26} y={74} r={135} s={.8} o={0.5} />
        <Rose x={34} y={34} s={1.5} />
        <Blossom x={84} y={14} s={.5} />
        <Blossom x={14} y={84} s={.5} />
        <Bud x={104} y={8} s={.5} r={-70} />
        <Bud x={8} y={104} s={.5} r={160} />
      </svg>
      <svg viewBox="0 0 120 120" aria-hidden="true" overflow="visible" className="hidden [.flora-wild_&]:block">
        <Leaf x={40} y={40} r={35} s={1.6} o={0.55} />
        <Leaf x={42} y={38} r={58} s={1.3} o={0.4} />
        <Leaf x={78} y={26} r={5} s={1} o={0.5} />
        <Leaf x={26} y={78} r={85} s={1} o={0.5} />
        <Bloom x={16} y={16} s={1.8} />
        <Rose x={74} y={10} s={.85} />
        <Rose x={10} y={74} s={.8} />
        <Lotus x={52} y={62} s={.7} />
        <Blossom x={96} y={42} s={.55} />
        <Blossom x={42} y={96} s={.55} />
        <Bud x={88} y={70} s={.7} r={140} />
        <Bud x={70} y={88} s={.7} r={120} />
      </svg>
    </>
  );
}

/** Wax seal with a small sprig. Draws on its own 64x64 box. */
function SealShapes() {
  return (
    <>
      <circle cx="32" cy="32" r="29" fill={A} />
      <circle cx="32" cy="32" r="24" fill="none" stroke="var(--on-accent)" strokeOpacity=".45" strokeWidth="1" />
      <path d="M32 50C31 40 31 28 32 14" stroke="var(--on-accent)" strokeOpacity=".85" strokeWidth="1.6" fill="none" />
      <Leaf x={32} y={42} r={-52} s={.5} o={0.85} onAccent />
      <Leaf x={32} y={42} r={-128} s={.5} o={0.85} onAccent />
      <Leaf x={32} y={30} r={-55} s={.45} o={0.85} onAccent />
      <Leaf x={32} y={30} r={-125} s={.45} o={0.85} onAccent />
      <Leaf x={32} y={20} r={-80} s={.38} o={0.85} onAccent />
      <Leaf x={32} y={20} r={-100} s={.38} o={0.85} onAccent />
    </>
  );
}
function Seal() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <SealShapes />
    </svg>
  );
}

/**
 * Closed-envelope scene: the card peeks out of the top, a wax seal sits on the flap.
 * The env-* classes are animated by Shell.tsx when the guest taps the envelope.
 */
function Envelope() {
  return (
    <svg viewBox="0 0 320 240" overflow="visible" aria-hidden="true">
      <g className="env-out">
        <ellipse cx="160" cy="232" rx="130" ry="6" fill="#000" fillOpacity=".18" />
        {/* the flap, seen from inside once it has flipped open (hidden until then) */}
        <g className="env-back">
          <path d="M10 62L310 62L160 -34Z" fill={A} />
          <path d="M10 62L310 62L160 -34Z" fill="#000" fillOpacity=".25" />
        </g>
      </g>
      <g className="env-card">
        <rect x="40" y="4" width="240" height="170" rx="8" fill="var(--paper)" stroke={G} strokeWidth="1.2" />
        <rect x="52" y="16" width="216" height="146" rx="5" fill="none" stroke={G} strokeOpacity=".5" strokeWidth=".8" strokeDasharray="3 3" />
      </g>
      <g className="env-out">
        <rect x="10" y="62" width="300" height="168" rx="10" fill={A} />
        <g className="env-flap">
          <path d="M20 62L300 62L160 158Z" fill={A} />
          <path d="M20 62L300 62L160 158Z" fill="#000" fillOpacity=".1" />
        </g>
        <path d="M10 62L160 156L10 230Z" fill="var(--on-accent)" fillOpacity=".08" />
        <path d="M310 62L160 156L310 230Z" fill="var(--on-accent)" fillOpacity=".08" />
        <path d="M10 230L160 128L310 230Z" fill="var(--on-accent)" fillOpacity=".16" />
        <path className="env-vline" d="M10 62L160 158L310 62" fill="none" stroke="var(--on-accent)" strokeOpacity=".35" strokeWidth="1.2" />
        <g className="env-seal">
          <svg x="128" y="124" width="64" height="64" viewBox="0 0 64 64">
            <ellipse cx="32" cy="36" rx="29" ry="29" fill="#000" fillOpacity=".2" />
            <SealShapes />
          </svg>
        </g>
      </g>
    </svg>
  );
}

/** Line drawing of a church, for the ceremony. */
function Church() {
  return (
    <svg viewBox="0 0 128 96" fill="none" stroke={A} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 88H124" stroke={G} />
      <rect x="20" y="58" width="32" height="30" />
      <rect x="76" y="58" width="32" height="30" />
      <path d="M20 58L36 48L52 58M76 58L92 48L108 58" />
      <rect x="52" y="28" width="24" height="60" />
      <path d="M52 28L64 10L76 28M64 10V2M61 5H67" />
      <path d="M58 88V77a6 6 0 0 1 12 0V88" />
      <circle cx="64" cy="42" r="4.5" />
      <path d="M31 80V72a4 4 0 0 1 8 0V80M89 80V72a4 4 0 0 1 8 0V80" />
    </svg>
  );
}

/** Line drawing of a garden pavilion, for the reception. */
function Pavilion() {
  return (
    <svg viewBox="0 0 128 96" fill="none" stroke={A} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 90H124" stroke={G} />
      <path d="M14 40L64 14L114 40Z" />
      <path d="M64 14V7" />
      <circle cx="64" cy="5" r="2" />
      <path d="M16 40a8 8 0 0 0 16 0a8 8 0 0 0 16 0a8 8 0 0 0 16 0a8 8 0 0 0 16 0a8 8 0 0 0 16 0a8 8 0 0 0 16 0" />
      <path d="M24 50V84M48 50V84M80 50V84M104 50V84" />
      <rect x="12" y="84" width="104" height="6" />
      <path d="M52 84V70a12 12 0 0 1 24 0V84" />
    </svg>
  );
}

/** Quarter-curl for the corners of a frame. */
function Curl({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 28 28" className={`absolute h-7 w-7 ${className}`} fill="none" stroke={G} strokeWidth="1" strokeLinecap="round" aria-hidden="true">
      <path d="M3 25C3 12 12 3 25 3" />
      <path d="M3 15C3 8.5 8.5 3 15 3" opacity=".6" />
      <circle cx="6" cy="6" r="1.6" fill={G} stroke="none" />
    </svg>
  );
}

/** Thin double border with curled corners, sits behind a card's content. */
function Frame() {
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0 rounded-[calc(var(--radius)-10px)] border border-[var(--gold)]/70" />
      <div className="absolute inset-1.5 rounded-[calc(var(--radius)-14px)] border border-[var(--gold)]/35" />
      <Curl className="left-0.5 top-0.5" />
      <Curl className="right-0.5 top-0.5 rotate-90" />
      <Curl className="bottom-0.5 right-0.5 rotate-180" />
      <Curl className="bottom-0.5 left-0.5 -rotate-90" />
    </div>
  );
}

/** Desktop wallpaper behind the centered card: a flower pattern per flora (floral looks) or fine dots (minimal). */
function Backdrop() {
  return (
    <>
      <svg className="hidden h-full w-full [.look-floral.flora-daisy_&]:block" aria-hidden="true">
        <defs>
          <pattern id="bg-daisy" width="240" height="240" patternUnits="userSpaceOnUse">
            <g opacity=".2">
              <Leaf x={70} y={52} r={-30} s={1.1} />
              <Leaf x={64} y={62} r={40} s={1} />
              <Bloom x={52} y={56} s={.8} />
              <Leaf x={176} y={170} r={150} s={1.1} />
              <Leaf x={182} y={178} r={220} s={1} />
              <Rose x={186} y={170} s={.8} />
            </g>
            <g opacity=".13">
              <Blossom x={170} y={46} s={.55} />
              <Leaf x={166} y={50} r={20} s={.7} />
              <Bloom x={58} y={188} s={.5} />
              <Leaf x={54} y={192} r={200} s={.7} />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bg-daisy)" />
      </svg>
      <svg className="hidden h-full w-full [.look-floral.flora-rose_&]:block" aria-hidden="true">
        <defs>
          <pattern id="bg-rose" width="180" height="180" patternUnits="userSpaceOnUse">
            <g opacity=".2">
              <Leaf x={40} y={40} r={20} s={1} />
              <Leaf x={34} y={50} r={95} s={.9} />
              <Rose x={44} y={44} s={.9} />
              <Leaf x={130} y={134} r={200} s={1} />
              <Leaf x={136} y={126} r={265} s={.9} />
              <Rose x={134} y={134} s={.9} />
            </g>
            <g opacity=".14">
              <Blossom x={134} y={40} s={.5} />
              <Blossom x={40} y={136} s={.5} />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bg-rose)" />
      </svg>
      <svg className="hidden h-full w-full [.look-floral.flora-wild_&]:block" aria-hidden="true">
        <defs>
          <pattern id="bg-wild" width="300" height="300" patternUnits="userSpaceOnUse">
            <g opacity=".32">
              <Leaf x={90} y={90} r={30} s={1.6} />
              <Leaf x={86} y={96} r={110} s={1.4} />
              <Bloom x={84} y={84} s={1.5} />
              <Rose x={230} y={80} s={1.1} />
              <Lotus x={80} y={250} s={1.2} />
              <Bloom x={230} y={230} s={1.2} />
              <Leaf x={236} y={236} r={200} s={1.4} />
            </g>
            <g opacity=".22">
              <Blossom x={160} y={160} s={.9} />
              <Bud x={160} y={60} s={1} r={-20} />
              <Bud x={30} y={170} s={1} r={100} />
              <Blossom x={280} y={160} s={.6} />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bg-wild)" />
      </svg>
      <svg className="hidden h-full w-full [.look-minimal_&]:block" aria-hidden="true">
        <defs>
          <pattern id="bg-dots" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill={G} fillOpacity=".4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bg-dots)" />
      </svg>
    </>
  );
}

/** Small lotus for section dividers. */
export function LotusMark() {
  return (
    <svg viewBox="-22 -30 44 36" aria-hidden="true">
      <Lotus x={0} y={0} />
    </svg>
  );
}

export const ART: Record<string, () => ReactNode> = {
  frame: Frame,
  "corner flowers": CornerFlowers,
  envelope: Envelope,
  "wax seal": Seal,
  church: Church,
  "reception venue": Pavilion,
  "desktop background": Backdrop,
};
