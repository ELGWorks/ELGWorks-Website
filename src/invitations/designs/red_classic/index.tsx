import type { Couple } from "../../types";
import { Layout, type Skin } from "../Layout";
import { classicFonts } from "../fonts";

/* Red · classic: dark, elegant and classic. */

const skin: Skin = {
  backdrop: "#230409",
  paper: "#430F1A",
  paper2: "#521A25",
  ink: "#F6EBE0",
  muted: "#D6B2AA",
  accent: "#EDBFB2",
  gold: "#D4A96A",
  onAccent: "#3A0A12",
  onBackdrop: "#F6EBE0",
};

export default function RedClassic({ couple }: { couple: Couple }) {
  return (
    <Layout
      couple={couple}
      fonts={classicFonts}
      look="floral"
      flora="rose"
      skin={skin}
      radius="6px"
      artDir="/designs/red_classic"
      assets={[]} // list images once they are in public/designs/red_classic/ (see ART-PROMPTS.md)
    />
  );
}
