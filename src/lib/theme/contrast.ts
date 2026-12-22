import { APPEARANCES, MOOD_LIST, type Appearance, type MoodId, type Palette } from "./tokens";

/** WCAG 2.x relative luminance and contrast ratio (the basis of WCAG 2.2 AA). */
export function luminance(hex: string): number {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) throw new Error(`Expected #RRGGBB colour, received "${hex}"`);
  const n = parseInt(m[1], 16);
  const lin = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

export function contrastRatio(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export interface ContrastPair {
  id: string;
  label: string;
  fg: keyof Palette;
  bg: keyof Palette;
  /** 4.5 = WCAG 1.4.3 text; 3 = WCAG 1.4.11 non-text / focus appearance. */
  min: 4.5 | 3;
}

export const CONTRAST_PAIRS: ContrastPair[] = [
  { id: "text-bg", label: "Text on page", fg: "text", bg: "bg", min: 4.5 },
  { id: "text-bgAlt", label: "Text on alt section", fg: "text", bg: "bgAlt", min: 4.5 },
  { id: "text-surface", label: "Text on card", fg: "text", bg: "surface", min: 4.5 },
  { id: "text-raised", label: "Text on raised surface", fg: "text", bg: "surfaceRaised", min: 4.5 },
  { id: "muted-bg", label: "Muted text on page", fg: "textMuted", bg: "bg", min: 4.5 },
  { id: "muted-bgAlt", label: "Muted text on alt section", fg: "textMuted", bg: "bgAlt", min: 4.5 },
  { id: "muted-surface", label: "Muted text on card", fg: "textMuted", bg: "surface", min: 4.5 },
  { id: "muted-raised", label: "Muted text on raised surface", fg: "textMuted", bg: "surfaceRaised", min: 4.5 },
  { id: "onaccent", label: "Button text on accent", fg: "accentContrast", bg: "accent", min: 4.5 },
  { id: "onaccent-hover", label: "Button text on accent (hover)", fg: "accentContrast", bg: "accentHover", min: 4.5 },
  { id: "accenttext-bg", label: "Accent text on page", fg: "accentText", bg: "bg", min: 4.5 },
  { id: "accenttext-surface", label: "Accent text on card", fg: "accentText", bg: "surface", min: 4.5 },
  { id: "accenttext-soft", label: "Accent text on soft tint", fg: "accentText", bg: "accentSoft", min: 4.5 },
  { id: "danger-bg", label: "Error text on page", fg: "danger", bg: "bg", min: 4.5 },
  { id: "danger-surface", label: "Error text on card", fg: "danger", bg: "surface", min: 4.5 },
  { id: "focus-bg", label: "Focus ring on page", fg: "focus", bg: "bg", min: 3 },
  { id: "focus-surface", label: "Focus ring on card", fg: "focus", bg: "surface", min: 3 },
  { id: "border-bg", label: "Control border on page", fg: "borderStrong", bg: "bg", min: 3 },
  { id: "border-surface", label: "Control border on card", fg: "borderStrong", bg: "surface", min: 3 },
];

export interface ContrastResult {
  mood: MoodId;
  appearance: Appearance;
  pair: ContrastPair;
  ratio: number;
  pass: boolean;
}

export function evaluateAll(): ContrastResult[] {
  const results: ContrastResult[] = [];
  for (const mood of MOOD_LIST) {
    for (const appearance of APPEARANCES) {
      const palette = mood[appearance];
      for (const pair of CONTRAST_PAIRS) {
        const ratio = contrastRatio(palette[pair.fg], palette[pair.bg]);
        results.push({ mood: mood.id, appearance, pair, ratio, pass: ratio >= pair.min });
      }
    }
  }
  return results;
}
