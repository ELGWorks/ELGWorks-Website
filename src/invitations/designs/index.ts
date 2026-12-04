import type { ComponentType } from "react";
import type { Couple, DesignId } from "../types";
import RedSoft from "./red_soft";
import RedClassic from "./red_classic";
import RedVibrant from "./red_vibrant";
import GreenSoft from "./green_soft";
import GreenClassic from "./green_classic";
import GreenVibrant from "./green_vibrant";
import BlueSoft from "./blue_soft";
import BlueClassic from "./blue_classic";
import BlueVibrant from "./blue_vibrant";
import BrownSoft from "./brown_soft";
import BrownClassic from "./brown_classic";
import BrownVibrant from "./brown_vibrant";
import WhiteSoft from "./white_soft";
import WhiteClassic from "./white_classic";
import WhiteVibrant from "./white_vibrant";

/** Every design, by the id couples pick in their file. Add new designs here. */
export const designs: Record<DesignId, ComponentType<{ couple: Couple }>> = {
  red_soft: RedSoft,
  red_classic: RedClassic,
  red_vibrant: RedVibrant,
  green_soft: GreenSoft,
  green_classic: GreenClassic,
  green_vibrant: GreenVibrant,
  blue_soft: BlueSoft,
  blue_classic: BlueClassic,
  blue_vibrant: BlueVibrant,
  brown_soft: BrownSoft,
  brown_classic: BrownClassic,
  brown_vibrant: BrownVibrant,
  white_soft: WhiteSoft,
  white_classic: WhiteClassic,
  white_vibrant: WhiteVibrant,
};
