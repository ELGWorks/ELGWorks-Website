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

    // Approach: drop down the section's left margin, then turn right into the icon.
    const form = dock.closest("form");
    const fr = form ? form.getBoundingClientRect() : dr;
    const formTop = fr.top - cr.top;
    const entry = {
      x: W * 0.045,
      y: contact.top + (formTop - contact.top) * 0.15,
    };

    // Evenly spaced turns from the hero down to Contact. Fewer turns = wider turns.
    const TURNS = 4; // keep it even, so the last turn is on the right
    const step = (entry.y - pts[0].y) / (TURNS + 1);
    for (let k = 1; k <= TURNS; k++) {
      pts.push({ x: k % 2 ? W * 0.045 : W * 0.955, y: pts[0].y + step * k });
    }
    pts.push(entry);

    const gap = { x: W * 0.045, y: formTop + (dockPt.y - formTop) * 0.35 };
    if (gap.y > pts[pts.length - 1].y) pts.push(gap);
    pts.push(dockPt);
    // Smooth S-curves with vertical tangents: always moving downward, never doubling back.
    // The last curve arrives horizontally from the left, nose first into the icon.
    const TENSION = 1; // roundness: 0.5 = tighter, 1.5 = looser
    const tan = pts.map((p, i) => {
      const prev = pts[i - 1] ?? p,
        next = pts[i + 1] ?? p;
      const tx = ((next.x - prev.x) * TENSION) / 6;
      const ty = ((next.y - prev.y) * TENSION) / 6;
      // at a margin: turn vertically instead of flying off-screen
      if (Math.abs(p.x - W / 2) + Math.abs(tx) > W * 0.455)
        return { x: 0, y: 1e9 };
      return { x: tx, y: ty };
    });
    const lastA = pts[pts.length - 2],
      lastB = pts[pts.length - 1];
    tan[pts.length - 1] = { x: (lastB.x - lastA.x) * 0.9, y: 0 }; // arrive level, nose first

    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1],
        b = pts[i],
        half = b.y - a.y;
      const fit = (t: { x: number; y: number }) =>
        t.y > half ? half / t.y : 1;
      const ta = i === 1 ? { x: 0, y: half } : tan[i - 1],
        tb = tan[i];
      const ka = i === 1 ? 1 : fit(ta),
        kb = fit(tb);
      d += ` C ${a.x + ta.x * ka} ${a.y + ta.y * ka}, ${b.x - tb.x * kb} ${b.y - tb.y * kb}, ${b.x} ${b.y}`;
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
    const easedU =
      u > 0.85 ? 0.85 + 0.15 * (1 - Math.pow(1 - (u - 0.85) / 0.15, 2)) : u;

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