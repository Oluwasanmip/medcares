"use client";

import { useEffect } from "react";
import { Emblem } from "@/components/Emblem";

/**
 * "Living Emblem" initial loader. Shown once per session (inline script sets data-loader="show").
 * It never waits for images or 3D: it hides after a fixed short beat (or on window load, whichever is later
 * than the minimum). No fake percentage: the ring is an indeterminate spinner.
 */
export function Loader() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.loader !== "show") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const min = reduced ? 500 : 1500;
    const started = performance.now();
    let done = false;
    const finish = () => {
      if (done) return; done = true;
      const wait = Math.max(0, min - (performance.now() - started));
      window.setTimeout(() => {
        root.dataset.loader = "hide";
        try { sessionStorage.setItem("medcares:loader-seen", "1"); } catch { /* ignore */ }
        window.setTimeout(() => { root.dataset.loader = "done"; }, 700);
      }, wait);
    };
    if (document.readyState === "complete") finish(); else window.addEventListener("load", finish, { once: true });
    const cap = window.setTimeout(finish, 2600); // never block longer than this
    return () => window.clearTimeout(cap);
  }, []);

  return (
    <div className="loader" role="status" aria-live="polite" aria-label="Loading MedCares">
      <div className="loader-stage">
        <svg className="loader-ring" viewBox="0 0 200 200" fill="none" aria-hidden="true">
          <circle cx="100" cy="100" r="96" stroke="var(--brand-teal)" strokeWidth="2" />
        </svg>
        <div className="loader-particles" aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => <i key={i} style={{ ["--i" as string]: i }} />)}
        </div>
        <div className="loader-emblem" style={{ color: "var(--brand-sage)" }}><Emblem size={84} /></div>
        <div className="loader-shine" aria-hidden="true" />
        <p className="loader-word">MedCares</p>
      </div>
    </div>
  );
}

/** Inline script: decides, before first paint, whether the loader should show this session. */
export const loaderScript = `(function(){try{var r=document.documentElement;if(!sessionStorage.getItem("medcares:loader-seen")){r.dataset.loader="show"}}catch(e){}})();`;
