import type { Couple } from "../../types";
import { Layout, type Skin } from "../Layout";
import { wildFonts } from "../fonts";

/* Red · vibrant: wild: saturated colors, oversized flowers, chunky type. */

const skin: Skin = {
  backdrop: "#E23D4E",
  paper: "#FFF1E8",
  paper2: "#FBD9CC",
  ink: "#4A0E17",
  muted: "#8A3A44",
  accent: "#C8102E",
  gold: "#F2A33A",
  onAccent: "#FFFFFF",
  onBackdrop: "#FFF1E8",
};

export default function RedVibrant({ couple }: { couple: Couple }) {
  return (
    <Layout
      couple={couple}
      fonts={wildFonts}
      look="floral"
      flora="wild"
      skin={skin}
      radius="40px"
      artDir="/designs/red_vibrant"
      assets={[]} // list images once they are in public/designs/red_vibrant/ (see ART-PROMPTS.md)
    />
  );
}
