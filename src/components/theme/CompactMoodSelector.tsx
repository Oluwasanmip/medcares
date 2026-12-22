"use client";
import { Check } from "lucide-react";
import { useId } from "react";
import { setMood, useTheme } from "@/lib/theme/store";
import { MOOD_LIST } from "@/lib/theme/tokens";

export function CompactMoodSelector() {
  const { mood } = useTheme();
  const group = useId();
  return <fieldset className="compact-moods">
    <legend>Colour mood</legend>
    <div className="compact-mood-grid">{MOOD_LIST.map(m => <label key={m.id} className={mood === m.id ? "selected" : ""}>
      <input className="sr-only" type="radio" name={group} checked={mood === m.id} onChange={e => setMood(m.id, e.currentTarget.closest("label"))}/>
      <span className="mood-swatch" style={{background: `linear-gradient(135deg,${m.light.bg} 0 45%,${m.light.accent} 45% 70%,${m.dark.bg} 70%)`}}/>
      <span>{m.label}</span>{mood === m.id && <Check size={14} aria-hidden/>}
    </label>)}</div>
  </fieldset>;
}
