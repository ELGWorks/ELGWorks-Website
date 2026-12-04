import type { Couple } from "../../types";
import { Layout, type Skin } from "../Layout";
import { wildFonts } from "../fonts";

/* Brown · vibrant: wild: saturated colors, oversized flowers, chunky type. */

const skin: Skin = {
  backdrop: "#A8521F",
  paper: "#FFF3E0",
  paper2: "#F7DDB8",
  ink: "#3B1D0A",
  muted: "#7A4A2A",
  accent: "#8C3B0E",
  gold: "#2FA39A",
  onAccent: "#FFFFFF",
  onBackdrop: "#FFF3E0",
};

export default function BrownVibrant({ couple }: { couple: Couple }) {
  return (
    <Layout
      couple={couple}
      fonts={wildFonts}
      look="floral"
      flora="wild"
      skin={skin}
      radius="40px"
      artDir="/designs/brown_vibrant"
      assets={[]} // list images once they are in public/designs/brown_vibrant/ (see ART-PROMPTS.md)
    />
  );
}
