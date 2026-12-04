import { Abril_Fatface, Cinzel, Cormorant_Garamond, Fraunces, Great_Vibes, Jost, Pinyon_Script, Space_Grotesk } from "next/font/google";

/** Font sets shared by every color. Floral = script headings. Minimal = light serif headings. */

const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-script" });
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});
const cinzel = Cinzel({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-caps" });
const jost = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-caps" });

export const floralFonts = `${script.variable} ${serif.variable} ${cinzel.variable}`;
// Minimal reuses the serif for headings too (no script), which keeps it clean.
export const minimalFonts = `${serif.variable} ${jost.variable} [--font-script:var(--font-serif)]`;

// classic: a formal script, same serif and caps as soft.
const pinyon = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-script" });
export const classicFonts = `${pinyon.variable} ${serif.variable} ${cinzel.variable}`;

// vibrant: fat display headings, a chunky serif for body, a modern sans for small caps.
const abril = Abril_Fatface({ subsets: ["latin"], weight: "400", variable: "--font-script" });
const fraunces = Fraunces({ subsets: ["latin"], weight: ["400", "600"], style: ["normal", "italic"], variable: "--font-serif" });
const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-caps" });
export const wildFonts = `${abril.variable} ${fraunces.variable} ${grotesk.variable}`;
