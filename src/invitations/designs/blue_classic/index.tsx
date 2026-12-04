import type { Couple } from "../../types";
import { Layout, type Skin } from "../Layout";
import { classicFonts } from "../fonts";

/* Blue · classic: dark, elegant and classic. */

const skin: Skin = {
  backdrop: "#0A1226",
  paper: "#13213F",
  paper2: "#1B2D52",
  ink: "#EAF0F8",
  muted: "#A9B8CF",
  accent: "#B5CDEB",
  gold: "#C9B27E",
  onAccent: "#0A1226",
  onBackdrop: "#EAF0F8",
};

export default function BlueClassic({ couple }: { couple: Couple }) {
  return (
    <Layout
      couple={couple}
      fonts={classicFonts}
      look="floral"
      flora="rose"
      skin={skin}
      radius="6px"
      artDir="/designs/blue_classic"
      assets={[]} // list images once they are in public/designs/blue_classic/ (see ART-PROMPTS.md)
    />
  );
}
