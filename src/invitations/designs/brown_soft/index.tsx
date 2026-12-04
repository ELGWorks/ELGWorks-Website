import type { Couple } from "../../types";
import { Layout, type Skin } from "../Layout";
import { floralFonts } from "../fonts";

/* Brown · soft: pastel, soft, light and airy. */

const skin: Skin = {
  backdrop: "#EADCCB",
  paper: "#FBF6EE",
  paper2: "#F1E7D8",
  ink: "#4A3728",
  muted: "#8A7360",
  accent: "#8B6244",
  gold: "#C4A27A",
  onAccent: "#FFFFFF",
  onBackdrop: "#4A3728",
};

export default function BrownSoft({ couple }: { couple: Couple }) {
  return (
    <Layout
      couple={couple}
      fonts={floralFonts}
      look="floral"
      flora="daisy"
      skin={skin}
      radius="28px"
      artDir="/designs/brown_soft"
      assets={[]} // list images once they are in public/designs/brown_soft/ (see ART-PROMPTS.md)
    />
  );
}
