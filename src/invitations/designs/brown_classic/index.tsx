import type { Couple } from "../../types";
import { Layout, type Skin } from "../Layout";
import { classicFonts } from "../fonts";

/* Brown · classic: dark, elegant and classic. */

const skin: Skin = {
  backdrop: "#1C110B",
  paper: "#2E1D13",
  paper2: "#3A2619",
  ink: "#F0E4D2",
  muted: "#C4AE95",
  accent: "#E3C7A0",
  gold: "#C99A5B",
  onAccent: "#1C110B",
  onBackdrop: "#F0E4D2",
};

export default function BrownClassic({ couple }: { couple: Couple }) {
  return (
    <Layout
      couple={couple}
      fonts={classicFonts}
      look="floral"
      flora="rose"
      skin={skin}
      radius="6px"
      artDir="/designs/brown_classic"
      assets={[]} // list images once they are in public/designs/brown_classic/ (see ART-PROMPTS.md)
    />
  );
}
