"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

type Variant = "up" | "fade" | "left" | "right" | "scale";
const VARIANT: Record<Variant, string> = { up: "", fade: "reveal-fade", left: "reveal-left", right: "reveal-right", scale: "reveal-scale" };

/** Scroll-triggered reveal (CSS transition + one IntersectionObserver per element, disconnected after firing). */
export function Reveal({ children, variant = "up", delay = 0, as: Tag = "div", className = "" }: {
  children: ReactNode; variant?: Variant; delay?: number; as?: ElementType; className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${VARIANT[variant]} ${shown ? "is-in" : ""} ${className}`} style={{ ["--reveal-delay" as string]: `${delay}ms` }}>
      {children}
    </Tag>
  );
}
