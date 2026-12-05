"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
const io = new IntersectionObserver(([e]) => setShow(e.isIntersecting), {
  threshold: 0.1,
});
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: show ? `${delay}s` : "0s" }}
className={`transition-[opacity,transform] duration-[1600ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] ${
  show ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
} ${className}`}
    >
      {children}
    </div>
  );
}