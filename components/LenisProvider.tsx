"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

export default function LenisProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.05,
        wheelMultiplier: 1,
        anchors: { offset: -72 }, // nav height, so sections don't hide under the nav
      }}
    >
      {children}
    </ReactLenis>
  );
}
