import type { Couple } from "../../types";
import { Layout, type Skin } from "../Layout";
import { wildFonts } from "../fonts";

/* White · vibrant: wild: saturated colors, oversized flowers, chunky type. */

const skin: Skin = {
  backdrop: "#FFD84D",
  paper: "#FFFFFF",
  paper2: "#F1F1F1",
  ink: "#111111",
  muted: "#555555",
  accent: "#111111",
  gold: "#FF4D8D",
  onAccent: "#FFFFFF",
  onBackdrop: "#111111",
};

export default function WhiteVibrant({ couple }: { couple: Couple }) {
  return (
    <Layout
      couple={couple}
      fonts={wildFonts}
      look="floral"
      flora="wild"
      skin={skin}
      radius="40px"
      artDir="/designs/white_vibrant"
      assets={[]} // list images once they are in public/designs/white_vibrant/ (see ART-PROMPTS.md)
    />
  );
}
