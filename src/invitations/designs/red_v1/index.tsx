import type { Couple } from "../../types";
import { Layout, type Skin } from "../Layout";
import { floralFonts } from "../fonts";

/* Red · v1: pastel, soft, light and airy. */

const skin: Skin = {
  backdrop: "#F0D6D3",
  paper: "#FFF8F4",
  paper2: "#F8EAE5",
  ink: "#4A2327",
  muted: "#8A5F62",
  accent: "#A8454F",
  gold: "#C49A6C",
  onAccent: "#FFFFFF",
  onBackdrop: "#4A2327",
};

export default function RedV1({ couple }: { couple: Couple }) {
  return (
    <Layout
      couple={couple}
      fonts={floralFonts}
      look="floral"
      flora="daisy"
      skin={skin}
      radius="28px"
      artDir="/designs/red_v1"
      assets={[]} // list images once they are in public/designs/red_v1/ (see ART-PROMPTS.md)
    />
  );
}
