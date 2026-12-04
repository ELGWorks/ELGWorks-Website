import type { Couple } from "../../types";
import { Layout, type Skin } from "../Layout";
import { wildFonts } from "../fonts";

/* Green · vibrant: wild: saturated colors, oversized flowers, chunky type. */

const skin: Skin = {
  backdrop: "#1F9E6A",
  paper: "#F7F4E1",
  paper2: "#E6EFC9",
  ink: "#0F3B2B",
  muted: "#3F6B55",
  accent: "#0E7A4F",
  gold: "#E8789A",
  onAccent: "#FFFFFF",
  onBackdrop: "#F7F4E1",
};

export default function GreenVibrant({ couple }: { couple: Couple }) {
  return (
    <Layout
      couple={couple}
      fonts={wildFonts}
      look="floral"
      flora="wild"
      skin={skin}
      radius="40px"
      artDir="/designs/green_vibrant"
      assets={[]} // list images once they are in public/designs/green_vibrant/ (see ART-PROMPTS.md)
    />
  );
}
