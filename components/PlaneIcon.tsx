import type { SVGProps } from "react";
import { PLANE_D, PLANE_VIEWBOX } from "./planeShape";

export function PlaneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox={PLANE_VIEWBOX} aria-hidden="true" {...props}>
      <path d={PLANE_D} fill="currentColor" />
    </svg>
  );
}