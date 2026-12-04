import type { Couple } from "../../types";
import { Layout, type Skin } from "../Layout";
import { wildFonts } from "../fonts";

/* Blue · v3: wild: saturated colors, oversized flowers, chunky type. */

const skin: Skin = {
  backdrop: "#2F5BEA",
  paper: "#F4F7FF",
  paper2: "#DCE6FF",
  ink: "#0B1F5C",
  muted: "#4A5C9E",
  accent: "#1E3FD1",
  gold: "#FF9E5E",
  onAccent: "#FFFFFF",
  onBackdrop: "#F4F7FF",
};

export default function BlueV3({ couple }: { couple: Couple }) {
  return (
    <Layout
      couple={couple}
      fonts={wildFonts}
      look="floral"
      flora="wild"
      skin={skin}
      radius="40px"
      artDir="/designs/blue_v3"
      assets={[]} // list images once they are in public/designs/blue_v3/ (see ART-PROMPTS.md)
    />
  );
}
