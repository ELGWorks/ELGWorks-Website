import type { Couple } from "../../types";
import { Layout, type Skin } from "../Layout";
import { wildFonts } from "../fonts";

/* Blue · vibrant: wild: saturated colors, oversized flowers, chunky type. */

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

export default function BlueVibrant({ couple }: { couple: Couple }) {
  return (
    <Layout
      couple={couple}
      fonts={wildFonts}
      look="floral"
      flora="wild"
      skin={skin}
      radius="40px"
      artDir="/designs/blue_vibrant"
      assets={[]} // list images once they are in public/designs/blue_vibrant/ (see ART-PROMPTS.md)
    />
  );
}
