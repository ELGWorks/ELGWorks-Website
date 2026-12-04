import type { Couple } from "../../types";
import { Layout, type Skin } from "../Layout";
import { floralFonts } from "../fonts";

/* Green · soft: pastel, soft, light and airy. */

const skin: Skin = {
  backdrop: "#D8E3CC",
  paper: "#FBF8F0",
  paper2: "#F2EEE2",
  ink: "#34402F",
  muted: "#74806B",
  accent: "#6A8A55",
  gold: "#C2A468",
  onAccent: "#FFFFFF",
  onBackdrop: "#34402F",
};

export default function GreenSoft({ couple }: { couple: Couple }) {
  return (
    <Layout
      couple={couple}
      fonts={floralFonts}
      look="floral"
      flora="daisy"
      skin={skin}
      radius="28px"
      artDir="/designs/green_soft"
      assets={[]} // list images once they are in public/designs/green_soft/ (see ART-PROMPTS.md)
    />
  );
}
