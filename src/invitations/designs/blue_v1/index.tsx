import type { Couple } from "../../types";
import { Layout, type Skin } from "../Layout";
import { floralFonts } from "../fonts";

/* Blue · v1: pastel, soft, light and airy. */

const skin: Skin = {
  backdrop: "#D5E3F0",
  paper: "#F8FAFD",
  paper2: "#EBF1F8",
  ink: "#2B3A52",
  muted: "#6A7A92",
  accent: "#5B7FA8",
  gold: "#B8A27A",
  onAccent: "#FFFFFF",
  onBackdrop: "#2B3A52",
};

export default function BlueV1({ couple }: { couple: Couple }) {
  return (
    <Layout
      couple={couple}
      fonts={floralFonts}
      look="floral"
      flora="daisy"
      skin={skin}
      radius="28px"
      artDir="/designs/blue_v1"
      assets={[]} // list images once they are in public/designs/blue_v1/ (see ART-PROMPTS.md)
    />
  );
}
