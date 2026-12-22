"use client";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
      className="t-button inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-line-strong px-4 text-fg hover:bg-accent-soft">
      <ArrowUp size={16} aria-hidden="true" /> Back to top
    </button>
  );
}
