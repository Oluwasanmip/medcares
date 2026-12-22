"use client";

import { Palette } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { AppearanceSegmented } from "./AppearanceSegmented";
import { CompactMoodSelector } from "./CompactMoodSelector";

/**
 * Theme popover: desktop = anchored panel, mobile = bottom sheet.
 * Esc closes and returns focus to the trigger; focus leaving the panel closes it.
 */
export function ThemeMenu() {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); trigger.current?.focus(); }
    };
    const onPointer = (e: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    // Move focus into the panel (the checked mood radio) for keyboard users.
    wrap.current?.querySelector<HTMLInputElement>('input[type="radio"]:checked')?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={wrap}
      className="relative"
      onBlur={(e) => { if (open && !e.currentTarget.contains(e.relatedTarget as Node | null) && e.relatedTarget) setOpen(false); }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-haspopup="dialog"
        onClick={() => setOpen((v) => !v)}
        className="t-button inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-line-strong px-4 text-fg transition-colors hover:bg-accent-soft"
      >
        <Palette size={18} aria-hidden="true" />
        <span>Experience</span>
      </button>
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label="Experience settings"
          className="glass shadow-lift fixed inset-x-3 bottom-3 z-50 max-h-[80dvh] overflow-y-auto rounded-3xl bg-surface-raised p-4 sm:absolute sm:inset-x-auto sm:bottom-auto sm:right-0 sm:top-[calc(100%+0.75rem)] sm:w-[23rem]"
          style={{ background: "color-mix(in srgb, var(--surface-raised) 92%, transparent)" }}
        >
          <div className="flex flex-col gap-5">
            <CompactMoodSelector />
            <AppearanceSegmented />
          </div>
        </div>
      )}
    </div>
  );
}


