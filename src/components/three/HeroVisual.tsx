"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { Emblem } from "@/components/Emblem";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

class Boundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function canRun3D(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return false;
  if ((nav.deviceMemory ?? 8) <= 2 || (nav.hardwareConcurrency ?? 8) <= 2) return false;
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; }
}

/** Static SVG/CSS poster that is always present; the WebGL scene mounts after idle and fades in over it. */
export function HeroVisual() {
  const [enable, setEnable] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const [small, setSmall] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canRun3D()) return;
    setSmall(window.innerWidth < 768);
    const start = () => setEnable(true);
    // Let the headline and CTAs paint first; the scene is optional.
    const id = globalThis.setTimeout(start, 700);
    return () => globalThis.clearTimeout(id);
  }, []);

  useEffect(() => {
    const el = box.current; if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    const onVis = () => setVisible(!document.hidden && el.getBoundingClientRect().bottom > 0);
    document.addEventListener("visibilitychange", onVis);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", onVis); };
  }, []);

  return (
    <div ref={box} className="relative mx-auto aspect-square w-full max-w-[34rem]" role="img" aria-label="Decorative abstract medical-inspired sculpture">
      <div className={`absolute inset-0 grid place-items-center transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-100"}`} aria-hidden="true">
        <div className="orb inset-[12%]" />
        <svg viewBox="0 0 400 400" className="float-slow absolute inset-0 size-full text-accent-text" fill="none">
          {[170, 135, 100].map((r, i) => <circle key={r} cx="200" cy="200" r={r} stroke="currentColor" strokeOpacity={0.55 - i * 0.12} strokeWidth="1.5" strokeDasharray={i === 1 ? "6 10" : undefined} />)}
          <circle cx="200" cy="200" r="64" fill="var(--accent)" fillOpacity="0.22" stroke="currentColor" strokeOpacity="0.7" />
          <path d="M200 160v80M160 200h80" stroke="var(--text)" strokeWidth="10" strokeLinecap="round" />
        </svg>
      </div>
      {enable && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`} aria-hidden="true">
          <Boundary onError={() => setEnable(false)}><HeroScene visible={visible} small={small} onReady={() => setReady(true)} /></Boundary>
        </div>
      )}
      <span className="sr-only"><Emblem /></span>
    </div>
  );
}
