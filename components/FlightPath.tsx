'use client';

import { useEffect, useRef } from 'react';
import { createFlightPath } from './flightEngine';
import { PLANE_D, PLANE_VIEWBOX } from './planeShape';

/**
 * Put this as the LAST child of the element that wraps your sections
 * (e.g. <main className="relative">). The sections must be direct children,
 * the hero first and the contact section last.
 */
export default function FlightPath({ color = '#FF2828' }: { color?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const svg = svgRef.current, trail = trailRef.current, plane = planeRef.current;
    const container = svg?.parentElement;
    if (!svg || !trail || !plane || !container) return;
    const flight = createFlightPath({ container, svg, trail, plane });
    return () => flight.destroy();
  }, []);

  return (
    <>
      <svg
        ref={svgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
        style={{ display: 'none' }}
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          ref={trailRef}
          stroke={color}
          strokeOpacity={0.35}
          strokeWidth={1.5}
          strokeDasharray="6 10"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div
        ref={planeRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-[1] -ml-6 -mt-6 h-12 w-12 opacity-0 will-change-transform"
        style={{ color, filter: `drop-shadow(0 0 10px ${color}aa)` }}
      >
        <svg viewBox={PLANE_VIEWBOX} className="h-full w-full">
  <path
    d={PLANE_D}
    fill="currentColor"
    transform="translate(100 0) scale(-1 1)"
  />
</svg>
      </div>
    </>
  );
}
