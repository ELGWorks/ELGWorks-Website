"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";

/**
 * Tap to enlarge. `children` is what shows in the page, `big` is what shows full screen.
 * Closes on tap, on the close button, or with Escape.
 */
export function Zoom({ children, big, label, className = "", style }: { children: ReactNode; big: ReactNode; label: string; className?: string; style?: CSSProperties }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={label} style={style} className={`block cursor-zoom-in ${className}`}>
        {children}
      </button>
      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={label}
            onClick={() => setOpen(false)}
            data-lenis-prevent
            className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            {big}
            <button
              type="button"
              aria-label="Close"
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-xl text-white"
            >
              ✕
            </button>
          </div>,
          document.body,
        )}
    </>
  );
}
