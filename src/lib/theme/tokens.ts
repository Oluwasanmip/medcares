/**
 * MedCares theme tokens - the SINGLE source of truth for all colour.
 *
 * Everything else (generated CSS, the no-flash script, the selector previews,
 * the contrast tests and the design-system page) reads from this file.
 * Components never hold colour values; they use the CSS variables emitted below.
 *
 * Six moods x two appearances = 12 hand-tuned palettes. Dark palettes are
 * designed separately (own surface ladder, lighter accents), not inverted.
 */

export const MOODS = [
  "midnight-calm",
  "soothe",
  "warm",
  "focus",
  "serenity",
  "vitality",
  "coastal",
  "clinical",
  "bloom",
  "horizon",
] as const;
export type MoodId = (typeof MOODS)[number];

export const APPEARANCES = ["light", "dark"] as const;
export type Appearance = (typeof APPEARANCES)[number];
export type AppearancePreference = Appearance | "system";

export const DEFAULT_MOOD: MoodId = "midnight-calm";
export const DEFAULT_APPEARANCE: Appearance = "light";

export const STORAGE_KEYS = {
  mood: "medcares:mood",
  appearance: "medcares:appearance",
} as const;

export interface Palette {
  /** Page background. */
  bg: string;
  /** Alternate section background. */
  bgAlt: string;
  /** Cards and panels. */
  surface: string;
  /** Elevated surfaces (popovers, raised cards). */
  surfaceRaised: string;
  /** Decorative hairlines and dividers (not required to meet 3:1). */
  border: string;
  /** Input and control boundaries (meets 3:1 non-text contrast). */
  borderStrong: string;
  text: string;
  textMuted: string;
  /** Solid accent fill (buttons). */
  accent: string;
  accentHover: string;
  /** Text/icon colour placed on top of `accent`. */
  accentContrast: string;
  /** Accent used as text or icon colour on page surfaces. */
  accentText: string;
  /** Tinted accent background (chips, highlights). */
  accentSoft: string;
  /** Keyboard focus ring. */
  focus: string;
  danger: string;
  /** Ambient light colour, "r g b" so it can be used with alpha. */
  glow: string;
  /** Shadow colour, "r g b". */
  shadow: string;
  /** Atmosphere gradient stops used by hero/section backgrounds. */
  gradientFrom: string;
  gradientVia: string;
  gradientTo: string;
}

export interface Mood {
  id: MoodId;
  label: string;
  tagline: string;
  /** Short note on the atmosphere this mood is designed to create. */
  atmosphere: string;
  light: Palette;
  dark: Palette;
}

const DANGER_LIGHT = "#B3261E";
const DANGER_DARK = "#FF9A92";

const additionalMood = (
  id: MoodId, label: string, tagline: string, bg: string, alt: string,
  ink: string, muted: string, accent: string, hover: string, soft: string,
  darkBg: string, darkSurface: string, pale: string, glow: string
): Mood => ({
  id, label, tagline, atmosphere: tagline,
  light: {
    bg, bgAlt: alt, surface: "#FFFFFF", surfaceRaised: "#FFFFFF",
    border: alt, borderStrong: muted, text: ink, textMuted: muted,
    accent, accentHover: hover, accentContrast: "#FFFFFF",
    accentText: accent, accentSoft: soft, focus: accent,
    danger: DANGER_LIGHT, glow, shadow: "20 32 38",
    gradientFrom: soft, gradientVia: alt, gradientTo: bg,
  },
  dark: {
    bg: darkBg, bgAlt: darkSurface, surface: darkSurface, surfaceRaised: darkSurface,
    border: muted, borderStrong: pale, text: "#F5F5F0", textMuted: "#C5CDD0",
    accent: pale, accentHover: "#FFFFFF", accentContrast: darkBg,
    accentText: pale, accentSoft: darkSurface, focus: pale,
    danger: DANGER_DARK, glow, shadow: "4 10 15",
    gradientFrom: darkSurface, gradientVia: darkBg, gradientTo: darkBg,
  },
});

export const MOOD_DEFINITIONS: Record<MoodId, Mood> = {
  coastal: additionalMood("coastal", "Coastal", "Sea glass and deep ocean", "#F0F8F7", "#DDEEEB", "#12363C", "#41636A", "#176874", "#12535D", "#D3EBE8", "#0C232C", "#163641", "#8ED9D9", "70 170 180"),
  clinical: additionalMood("clinical", "Clinical", "Clear blue and crisp white", "#F3F7FC", "#E1EAF7", "#172E4D", "#495F7A", "#245C9F", "#19477F", "#DCE8FA", "#101D30", "#1B304C", "#A3C9FF", "85 145 225"),
  bloom: additionalMood("bloom", "Bloom", "Rose clay and plum", "#FCF3F5", "#F4E1E9", "#42243A", "#735368", "#903C67", "#742E52", "#F4DCE8", "#261522", "#402438", "#F1A8CD", "205 105 155"),
  horizon: additionalMood("horizon", "Horizon", "Amber light and slate", "#FAF5EB", "#EFE5D1", "#352D23", "#685941", "#805017", "#663D0E", "#F2E2C6", "#211B14", "#382B1D", "#F2C17F", "210 155 70"),
  "midnight-calm": {
    id: "midnight-calm",
    label: "Midnight Calm",
    tagline: "Navy, ivory and muted teal",
    atmosphere: "The MedCares signature: composed, premium, reassuring.",
    light: {
      bg: "#F5F3ED", bgAlt: "#ECE9DF", surface: "#FFFFFF", surfaceRaised: "#FFFFFF",
      border: "#DAD6C9", borderStrong: "#6F7C84",
      text: "#172D39", textMuted: "#526570",
      accent: "#2B7568", accentHover: "#225F55", accentContrast: "#FFFFFF",
      accentText: "#276E62", accentSoft: "#DCEBE5", focus: "#1B6B7A",
      danger: DANGER_LIGHT, glow: "74 154 140", shadow: "16 45 64",
      gradientFrom: "#DCEBE5", gradientVia: "#F0EFE8", gradientTo: "#F5F3ED",
    },
    dark: {
      bg: "#0B1F2D", bgAlt: "#0E2736", surface: "#12303F", surfaceRaised: "#183C4E",
      border: "#234A5C", borderStrong: "#6D8E9E",
      text: "#EAF2F1", textMuted: "#A3B9C0",
      accent: "#4FB5A4", accentHover: "#6CC8B8", accentContrast: "#06202A",
      accentText: "#6CC8B8", accentSoft: "#14403F", focus: "#7FD6C6",
      danger: DANGER_DARK, glow: "79 181 164", shadow: "2 10 16",
      gradientFrom: "#12394A", gradientVia: "#0E2B3A", gradientTo: "#0B1F2D",
    },
  },
  soothe: {
    id: "soothe",
    label: "Soothe",
    tagline: "Sage and soft moss",
    atmosphere: "Quiet, natural and restorative; a wellness-spa feel.",
    light: {
      bg: "#EEF3EE", bgAlt: "#E3EBE4", surface: "#FAFCFA", surfaceRaised: "#FFFFFF",
      border: "#CFDCD2", borderStrong: "#667A6E",
      text: "#1F332A", textMuted: "#4F6256",
      accent: "#3A7554", accentHover: "#2F6044", accentContrast: "#FFFFFF",
      accentText: "#32694B", accentSoft: "#DDEBDF", focus: "#2E6B4C",
      danger: DANGER_LIGHT, glow: "100 170 130", shadow: "31 51 42",
      gradientFrom: "#D9E9DD", gradientVia: "#E8F0E9", gradientTo: "#EEF3EE",
    },
    dark: {
      bg: "#0E1A16", bgAlt: "#12221D", surface: "#172B24", surfaceRaised: "#1E362D",
      border: "#2B4A3E", borderStrong: "#719A88",
      text: "#E6F0EA", textMuted: "#A2B8AC",
      accent: "#7CC59B", accentHover: "#96D4B0", accentContrast: "#08201A",
      accentText: "#96D4B0", accentSoft: "#1B3A2D", focus: "#A6DDBC",
      danger: DANGER_DARK, glow: "124 197 155", shadow: "2 12 8",
      gradientFrom: "#1A3A2E", gradientVia: "#12271F", gradientTo: "#0E1A16",
    },
  },
  warm: {
    id: "warm",
    label: "Warm",
    tagline: "Champagne, sand and soft gold",
    atmosphere: "Hospitable and refined, like a boutique private clinic.",
    light: {
      bg: "#FAF3E8", bgAlt: "#F2E7D6", surface: "#FFFCF7", surfaceRaised: "#FFFFFF",
      border: "#E5D6BE", borderStrong: "#80704F",
      text: "#33261A", textMuted: "#675642",
      accent: "#8F6118", accentHover: "#764F11", accentContrast: "#FFFFFF",
      accentText: "#80560F", accentSoft: "#F3E3C4", focus: "#7A5416",
      danger: DANGER_LIGHT, glow: "214 170 90", shadow: "51 38 26",
      gradientFrom: "#F3E3C4", gradientVia: "#F8EDDA", gradientTo: "#FAF3E8",
    },
    dark: {
      bg: "#1C1511", bgAlt: "#231A15", surface: "#2B2019", surfaceRaised: "#35281F",
      border: "#4A382B", borderStrong: "#A28869",
      text: "#F4E9DA", textMuted: "#C0AE97",
      accent: "#E0B25A", accentHover: "#EBC57A", accentContrast: "#261A0A",
      accentText: "#EBC57A", accentSoft: "#44331A", focus: "#F0CC85",
      danger: DANGER_DARK, glow: "224 178 90", shadow: "10 5 2",
      gradientFrom: "#40301F", gradientVia: "#2A1F17", gradientTo: "#1C1511",
    },
  },
  focus: {
    id: "focus",
    label: "Focus",
    tagline: "Crisp slate and clinical blue",
    atmosphere: "Precise and high-clarity; best for dense, task-led screens.",
    light: {
      bg: "#F2F5F9", bgAlt: "#E6EBF2", surface: "#FFFFFF", surfaceRaised: "#FFFFFF",
      border: "#D2DAE5", borderStrong: "#68758C",
      text: "#101828", textMuted: "#475467",
      accent: "#2457D6", accentHover: "#1B45B0", accentContrast: "#FFFFFF",
      accentText: "#2150C8", accentSoft: "#DCE6FB", focus: "#1D4ED8",
      danger: DANGER_LIGHT, glow: "60 110 230", shadow: "16 24 40",
      gradientFrom: "#DCE6FB", gradientVia: "#E9EFF8", gradientTo: "#F2F5F9",
    },
    dark: {
      bg: "#0D1117", bgAlt: "#11161E", surface: "#161C26", surfaceRaised: "#1D2530",
      border: "#2B3544", borderStrong: "#7384A0",
      text: "#EEF2F8", textMuted: "#A3AEC0",
      accent: "#6D9BFF", accentHover: "#8AB0FF", accentContrast: "#07122B",
      accentText: "#8AB0FF", accentSoft: "#1A2850", focus: "#9DBDFF",
      danger: DANGER_DARK, glow: "109 155 255", shadow: "0 2 8",
      gradientFrom: "#18264A", gradientVia: "#111A2C", gradientTo: "#0D1117",
    },
  },
  serenity: {
    id: "serenity",
    label: "Serenity",
    tagline: "Lavender and deep indigo",
    atmosphere: "Gentle and contemplative; calming without feeling clinical.",
    light: {
      bg: "#F6F3FB", bgAlt: "#ECE7F6", surface: "#FFFFFF", surfaceRaised: "#FFFFFF",
      border: "#DDD5EE", borderStrong: "#74698F",
      text: "#231B3A", textMuted: "#5A5073",
      accent: "#6446BE", accentHover: "#5336A6", accentContrast: "#FFFFFF",
      accentText: "#5C42B0", accentSoft: "#E6DEF8", focus: "#5A3FAE",
      danger: DANGER_LIGHT, glow: "140 110 220", shadow: "35 27 58",
      gradientFrom: "#E6DEF8", gradientVia: "#F0EBFA", gradientTo: "#F6F3FB",
    },
    dark: {
      bg: "#151228", bgAlt: "#1A1632", surface: "#211C3E", surfaceRaised: "#2A2450",
      border: "#3A3366", borderStrong: "#8F84BF",
      text: "#F0ECFA", textMuted: "#B5ADD2",
      accent: "#A992F0", accentHover: "#BCA9F5", accentContrast: "#150D30",
      accentText: "#BCA9F5", accentSoft: "#342B63", focus: "#C6B6F7",
      danger: DANGER_DARK, glow: "169 146 240", shadow: "6 4 18",
      gradientFrom: "#2E2660", gradientVia: "#1D1840", gradientTo: "#151228",
    },
  },
  vitality: {
    id: "vitality",
    label: "Vitality",
    tagline: "Coral and warm blush",
    atmosphere: "Energetic and optimistic; friendly, human and uplifting.",
    light: {
      bg: "#FFF5F1", bgAlt: "#FBE8E1", surface: "#FFFFFF", surfaceRaised: "#FFFFFF",
      border: "#F0D4CA", borderStrong: "#94665A",
      text: "#3A1D18", textMuted: "#744840",
      accent: "#BE3E27", accentHover: "#A23220", accentContrast: "#FFFFFF",
      accentText: "#AE3822", accentSoft: "#FFE0D6", focus: "#A23220",
      danger: DANGER_LIGHT, glow: "240 120 90", shadow: "58 29 24",
      gradientFrom: "#FFE0D6", gradientVia: "#FFEDE6", gradientTo: "#FFF5F1",
    },
    dark: {
      bg: "#1C1114", bgAlt: "#24161A", surface: "#2D1B20", surfaceRaised: "#392329",
      border: "#53323A", borderStrong: "#B07C87",
      text: "#FBEDEA", textMuted: "#D1AFA9",
      accent: "#FF8F73", accentHover: "#FFA790", accentContrast: "#2E0F08",
      accentText: "#FFA790", accentSoft: "#4D2820", focus: "#FFB8A4",
      danger: DANGER_DARK, glow: "255 143 115", shadow: "12 3 5",
      gradientFrom: "#4A2328", gradientVia: "#2D1A1E", gradientTo: "#1C1114",
    },
  },
};

export const MOOD_LIST: Mood[] = MOODS.map((id) => MOOD_DEFINITIONS[id]);

export function getPalette(mood: MoodId, appearance: Appearance): Palette {
  return MOOD_DEFINITIONS[mood][appearance];
}

export function isMood(value: unknown): value is MoodId {
  return typeof value === "string" && (MOODS as readonly string[]).includes(value);
}
export function isAppearance(value: unknown): value is Appearance {
  return value === "light" || value === "dark";
}
export function isPreference(value: unknown): value is AppearancePreference {
  return value === "system" || isAppearance(value);
}

/** CSS custom-property name for each palette key. */
const CSS_VAR: Record<keyof Palette, string> = {
  bg: "--bg", bgAlt: "--bg-alt", surface: "--surface", surfaceRaised: "--surface-raised",
  border: "--border", borderStrong: "--border-strong", text: "--text", textMuted: "--text-muted",
  accent: "--accent", accentHover: "--accent-hover", accentContrast: "--accent-contrast",
  accentText: "--accent-text", accentSoft: "--accent-soft", focus: "--focus", danger: "--danger",
  glow: "--glow", shadow: "--shadow", gradientFrom: "--grad-from", gradientVia: "--grad-via",
  gradientTo: "--grad-to",
};

function block(p: Palette): string {
  return (Object.keys(CSS_VAR) as (keyof Palette)[])
    .map((k) => `${CSS_VAR[k]}:${p[k]};`)
    .join("");
}

/** Fixed brand colours (not themed): used by the loader emblem. */
export const BRAND = { navy: "#102D40", deepBlue: "#183C4E", teal: "#4A9A8C", sage: "#DCEBE5", ivory: "#F5F3ED" } as const;

/** Builds the full theme stylesheet from the tokens. Rendered once in <head>. */
export function buildThemeCss(): string {
  const out: string[] = [
    `:root{--brand-navy:${BRAND.navy};--brand-deep:${BRAND.deepBlue};--brand-teal:${BRAND.teal};--brand-sage:${BRAND.sage};--brand-ivory:${BRAND.ivory};}`,
  ];
  for (const mood of MOOD_LIST) {
    for (const appearance of APPEARANCES) {
      out.push(
        `:root[data-mood="${mood.id}"][data-appearance="${appearance}"]{${block(mood[appearance])}color-scheme:${appearance};}`,
      );
    }
    // Immersive dark sections: inside .scope-dark the mood's DARK palette applies even in light appearance.
    out.push(`:root[data-mood="${mood.id}"] .scope-dark{${block(mood.dark)}color-scheme:dark;color:var(--text);}`);
  }
  return out.join("\n");
}

/** bg colour for each combination, used to keep <meta name="theme-color"> in sync. */
export function themeColorMap(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const mood of MOOD_LIST) {
    for (const a of APPEARANCES) map[`${mood.id}:${a}`] = mood[a].bg;
  }
  return map;
}

