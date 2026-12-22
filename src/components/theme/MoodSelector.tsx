"use client";

import { Check } from "lucide-react";
import { useId } from "react";
import { setMood, useTheme } from "@/lib/theme/store";
import { MOOD_LIST, type Palette } from "@/lib/theme/tokens";

/** Miniature of one appearance: page background, a card, an accent pill and ambient glow. */
function Half({ p }: { p: Palette }) {
  return (
    <span
      className="relative flex flex-1 flex-col justify-end gap-1 p-1.5"
      style={{ background: `linear-gradient(160deg, ${p.gradientFrom}, ${p.bg})` }}
      aria-hidden="true"
    >
      <span className="absolute -right-2 -top-2 size-8 rounded-full blur-lg" style={{ background: `rgb(${p.glow} / 0.55)` }} />
      <span className="h-3 rounded-[4px]" style={{ background: p.surface, border: `1px solid ${p.border}` }} />
      <span className="h-1.5 w-2/3 rounded-full" style={{ background: p.accent }} />
    </span>
  );
}

/** Radiogroup of the ten moods. Native radios give arrow-key navigation and screen-reader semantics for free. */
export function MoodSelector() {
  const { mood } = useTheme();
  const group = `mood-${useId()}`;
  return (
    <fieldset>
      <legend className="t-label mb-2 text-fg">Mood</legend>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {MOOD_LIST.map((m) => (
          <label key={m.id} className="relative block">
            <input
              type="radio"
              name={group}
              value={m.id}
              checked={mood === m.id}
              onChange={(e) => setMood(m.id, e.currentTarget.closest("label"))}
              className="peer sr-only"
            />
            <span className="block cursor-pointer overflow-hidden rounded-2xl border-2 border-line bg-surface transition-[border-color,transform,box-shadow] duration-200 motion-safe:hover:-translate-y-0.5 peer-checked:border-accent peer-checked:shadow-soft peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus">
              <span className="flex h-16">
                <Half p={m.light} />
                <Half p={m.dark} />
              </span>
              <span className="flex items-start justify-between gap-1 p-2.5">
                <span>
                  <span className="t-label block leading-tight text-fg">{m.label}</span>
                  <span className="t-caption block leading-snug text-muted">{m.tagline}</span>
                </span>
                {mood === m.id && <Check size={16} className="mt-0.5 shrink-0 text-accent-text" aria-label="Selected" />}
              </span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

