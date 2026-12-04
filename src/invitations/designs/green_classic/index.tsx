import type { Couple } from "../../types";
import { Layout, type Skin } from "../Layout";
import { classicFonts } from "../fonts";

/* Green · classic: dark, elegant and classic. */

const skin: Skin = {
  backdrop: "#1A2314",
  paper: "#27341F",
  paper2: "#314229",
  ink: "#F1EBDC",
  muted: "#BBC4A8",
  accent: "#D2DDB0",
  gold: "#C9A867",
  onAccent: "#1A2314",
  onBackdrop: "#F1EBDC",
};

export default function GreenClassic({ couple }: { couple: Couple }) {
  return (
    <Layout
      couple={couple}
      fonts={classicFonts}
      look="floral"
      flora="rose"
      skin={skin}
      radius="6px"
      artDir="/designs/green_classic"
      assets={[]} // list images once they are in public/designs/green_classic/ (see ART-PROMPTS.md)
    />
  );
}
