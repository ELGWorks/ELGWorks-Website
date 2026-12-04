import type { Couple } from "../../types";
import { Layout, type Skin } from "../Layout";
import { floralFonts } from "../fonts";

/* White · soft: pastel, soft, light and airy. */

const skin: Skin = {
  backdrop: "#EFEFEC",
  paper: "#FFFFFF",
  paper2: "#F4F3EF",
  ink: "#3A3A3A",
  muted: "#8A8A8A",
  accent: "#6F7C86",
  gold: "#C9B38A",
  onAccent: "#FFFFFF",
  onBackdrop: "#3A3A3A",
};

export default function WhiteSoft({ couple }: { couple: Couple }) {
  return (
    <Layout
      couple={couple}
      fonts={floralFonts}
      look="floral"
      flora="daisy"
      skin={skin}
      radius="28px"
      artDir="/designs/white_soft"
      assets={[]} // list images once they are in public/designs/white_soft/ (see ART-PROMPTS.md)
    />
  );
}
