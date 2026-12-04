import type { Couple } from "../../types";
import { Layout, type Skin } from "../Layout";
import { wildFonts } from "../fonts";

/* Brown · v3: wild: saturated colors, oversized flowers, chunky type. */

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

export default function BrownV3({ couple }: { couple: Couple }) {
  return (
    <Layout
      couple={couple}
      fonts={wildFonts}
      look="floral"
      flora="wild"
      skin={skin}
      radius="40px"
      artDir="/designs/brown_v3"
      assets={[]} // list images once they are in public/designs/brown_v3/ (see ART-PROMPTS.md)
    />
  );
}
