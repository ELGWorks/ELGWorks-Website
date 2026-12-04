import type { Couple } from "../../types";
import { Layout, type Skin } from "../Layout";
import { classicFonts } from "../fonts";

/* White · v2: white and gold, elegant and classic. */

const skin: Skin = {
  backdrop: "#E8E2D6",
  paper: "#FFFFFF",
  paper2: "#F7F4EC",
  ink: "#1F1F1F",
  muted: "#7A7468",
  accent: "#9C7A3C",
  gold: "#CBB27A",
  onAccent: "#FFFFFF",
  onBackdrop: "#1F1F1F",
};

export default function WhiteV2({ couple }: { couple: Couple }) {
  return (
    <Layout
      couple={couple}
      fonts={classicFonts}
      look="floral"
      flora="rose"
      skin={skin}
      radius="6px"
      artDir="/designs/white_v2"
      assets={[]} // list images once they are in public/designs/white_v2/ (see ART-PROMPTS.md)
    />
  );
}
