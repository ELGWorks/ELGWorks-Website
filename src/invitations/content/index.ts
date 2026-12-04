import type { Couple } from "../types";
import red_soft from "./red_soft";
import red_classic from "./red_classic";
import red_vibrant from "./red_vibrant";
import green_soft from "./green_soft";
import green_classic from "./green_classic";
import green_vibrant from "./green_vibrant";
import blue_soft from "./blue_soft";
import blue_classic from "./blue_classic";
import blue_vibrant from "./blue_vibrant";
import brown_soft from "./brown_soft";
import brown_classic from "./brown_classic";
import brown_vibrant from "./brown_vibrant";
import white_soft from "./white_soft";
import white_classic from "./white_classic";
import white_vibrant from "./white_vibrant";

/** Every published invitation. Add one import + one line per new couple. */
const all: Couple[] = [red_soft, red_classic, red_vibrant, green_soft, green_classic, green_vibrant, blue_soft, blue_classic, blue_vibrant, brown_soft, brown_classic, brown_vibrant, white_soft, white_classic, white_vibrant];

export const couples: Record<string, Couple> = Object.fromEntries(all.map((c) => [c.slug, c]));

export function getCouple(slug: string): Couple | undefined {
  return couples[slug];
}
