"use client";

import { useState } from "react";

/** Copies text to the clipboard and says "Copied" for a moment. */
export function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard
          ?.writeText(text)
          .then(() => {
            setDone(true);
            setTimeout(() => setDone(false), 1800);
          })
          .catch(() => {});
      }}
      className="cursor-pointer rounded border border-[var(--accent)] px-3 py-1 font-[family-name:var(--font-caps)] text-[10px] uppercase tracking-[0.18em] text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--on-accent)]"
    >
      {done ? "Copied" : "Copy"}
    </button>
  );
}
