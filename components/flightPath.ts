/**
 * flightPath.ts
 * Scroll-driven flight: after the hero's 3D plane dives out, a flat plane follows a
 * dashed path down the page's side margins and lands on the element marked
 * [data-plane-dock] (the contact form's submit icon). No libraries.
 *
 * Framework-agnostic; FlightPath.tsx is the React wrapper.
 */

import { PLANE_NOSE_ANGLE } from "./planeShape";

export interface FlightOptions {
  /** Below this viewport width (or with reduced motion) the flight is off and the icon just sits on the button. */
  minWidth?: number;
  /** Hero scroll fraction where the flat plane takes over. Must match the end of the scene's exit dive (0.6). */
  handoff?: number;
  /** Where the plane sits on screen when it lands (fraction of viewport height). */
  landAt?: number;
}

export interface FlightElements {
  /** The page wrapper that holds the sections as direct children (needs position: relative). */
  container: HTMLElement;
  /** Full-size SVG overlay holding the dashed trail path. */
  svg: SVGSVGElement;
  trail: SVGPathElement;
  /** The flying plane (a box with the plane icon inside). */
  plane: HTMLElement;
}

type Pt = { x: number; y: number };

const smoothstep = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function mixAngle(a: number, b: number, t: number) {
  const d = ((((b - a) % 360) + 540) % 360) - 180; // shortest way round
  return a + d * t;
}

export function createFlightPath(
  el: FlightElements,
  options: FlightOptions = {},
) {
  const o = { minWidth: 1024, handoff: 0.6, landAt: 0.62, ...options };
  const { container, svg, trail, plane } = el;

  const mq = window.matchMedia(
    `(min-width: ${o.minWidth}px) and (prefers-reduced-motion: no-preference)`,
  );

  let table: Pt[] = [];
  let startScroll = 0,
    endScroll = 1,
    startY = 0,
    endY = 0,
    dockScale = 0.5;
  let dock: HTMLElement | null = null;
  let raf = 0;

  function setDock(visible: boolean) {
    if (dock) dock.style.opacity = visible ? "" : "0";
  }

  function layout() {
    dock = document.querySelector<HTMLElement>("[data-plane-dock]");
    const sections = Array.from(
      container.querySelectorAll<HTMLElement>(":scope > section"),
    );

    if (!mq.matches || !dock || sections.length < 2) {
      table = [];
      svg.style.display = "none";
      plane.style.opacity = "0";
      setDock(true);
      return;
    }
    svg.style.display = "";

    const cr = container.getBoundingClientRect();
    const W = cr.width;
    const local = (r: DOMRect) => ({
      top: r.top - cr.top,
      bottom: r.bottom - cr.top,
    });

    const hero = local(sections[0].getBoundingClientRect());
    const contact = local(
      sections[sections.length - 1].getBoundingClientRect(),
    );
    const dr = dock.getBoundingClientRect();
    const dockPt = {
      x: dr.left - cr.left + dr.width / 2,
      y: dr.top - cr.top + dr.height / 2,
    };
    dockScale = dr.width / plane.offsetWidth;

    // Start where the 3D plane's dive ends (75% across, 85% down the hero),
    // weave through the side margins of each middle section, end on the button.
    const pts: Pt[] = [
      { x: W * 0.75, y: hero.top + 0.85 * (hero.bottom - hero.top) },
    ];
    
sections.slice(1, -1).forEach((s, i) => {
  const r = local(s.getBoundingClientRect());
  const middles = sections.length - 2;

  // Special flight pattern for the Works section.
  if (s.id === "works") {
    const height = r.bottom - r.top;

    pts.push(
  { x: W * 0.045, y: r.top + height * 0.2 },
  { x: W * 0.955, y: r.top + height * 0.4 },
  { x: W * 0.955, y: r.top + height * 0.8 },
);

    return;
  }

  // Normal alternating path for all other sections.
  pts.push({
    x: (middles - 1 - i) % 2 === 0 ? W * 0.045 : W * 0.955,
    y: (r.top + r.bottom) / 2,
  });
});

    // Approach: drop down the section's left margin, then turn right into the icon.
    const form = dock.closest("form");
    const fr = form ? form.getBoundingClientRect() : dr;
    const formTop = fr.top - cr.top;
    const gap = { x: W * 0.045, y: formTop + (dockPt.y - formTop) * 0.35 };
    if (gap.y > pts[pts.length - 1].y) pts.push(gap);
    pts.push(dockPt);
    // Smooth S-curves with vertical tangents: always moving downward, never doubling back.
    // The last curve arrives horizontally from the left, nose first into the icon.
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1],
        b = pts[i],
        h = (b.y - a.y) * 0.65;
      const c2 =
        i === pts.length - 1
          ? `${a.x + (b.x - a.x) * 0.1} ${b.y}`
          : `${b.x} ${b.y - h}`;
      d += ` C ${a.x} ${a.y + h}, ${c2}, ${b.x} ${b.y}`;
    }
    svg.setAttribute("viewBox", `0 0 ${W} ${cr.height}`);
    trail.setAttribute("d", d);

    const L = trail.getTotalLength();
    const N = 800;
    table = [];
    for (let i = 0; i <= N; i++) {
      const p = trail.getPointAtLength((L * i) / N);
      table.push({ x: p.x, y: p.y });
    }

    // Scroll range: from the handoff point in the hero until the button reaches `landAt` of the screen.
    const docTop = cr.top + window.scrollY;
    startScroll = docTop + hero.top + o.handoff * (hero.bottom - hero.top);
    const contactHeight = contact.bottom - contact.top;

    endScroll = Math.max(
      startScroll + 1,
      docTop + contact.top + contactHeight * 0.9 - window.innerHeight,
    );
    startY = pts[0].y;
    endY = dockPt.y;
  }

  function update() {
    raf = 0;
    if (!table.length) return;
    const u = (window.scrollY - startScroll) / (endScroll - startScroll);

    if (u <= 0) {
      plane.style.opacity = "0";
      setDock(false);
      return;
    }
    if (u >= 1) {
      plane.style.opacity = "0";
      setDock(true);
      return;
    }
    setDock(false);

    // Follow the path by height, so the plane keeps pace with the scroll and stays on screen.
    const easedU = u > 0.85
  ? 0.85 + 0.15 * (1 - Math.pow(1 - (u - 0.85) / 0.15, 2))
  : u;

const ty = startY + (endY - startY) * easedU;
    let lo = 0,
      hi = table.length - 1;
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (table[m].y < ty) lo = m;
      else hi = m;
    }
    const A = table[lo],
      B = table[hi];
    const t = B.y === A.y ? 0 : (ty - A.y) / (B.y - A.y);
    const x = A.x + (B.x - A.x) * t;

    const P = table[Math.max(0, lo - 3)],
      Q = table[Math.min(table.length - 1, hi + 3)];
    let heading = (Math.atan2(Q.y - P.y, Q.x - P.x) * 180) / Math.PI;

    // Final stretch: turn to the logo's angle and shrink to the icon's size.
    const k = smoothstep(0.85, 1, u);
    heading = mixAngle(heading, PLANE_NOSE_ANGLE, k * 0.01);
    const scale = 1 + (dockScale - 1) * k;

    plane.style.opacity = "1";
    plane.style.transform = `translate(${x}px, ${ty}px) rotate(${heading - PLANE_NOSE_ANGLE}deg) scale(${scale})`;
  }

  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  const relayout = () => {
    layout();
    update();
  };

  const ro = new ResizeObserver(relayout);
  ro.observe(container);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", relayout);
  mq.addEventListener("change", relayout);
  relayout();

  return {
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", relayout);
      mq.removeEventListener("change", relayout);
      setDock(true);
    },
  };
}
