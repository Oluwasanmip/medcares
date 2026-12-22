import { describe, expect, it } from "vitest";
import { contrastRatio, evaluateAll, CONTRAST_PAIRS } from "@/lib/theme/contrast";
import { APPEARANCES, MOODS, MOOD_DEFINITIONS, buildThemeCss } from "@/lib/theme/tokens";

describe("contrast maths", () => {
  it("matches known WCAG reference values", () => {
    expect(contrastRatio("#000000", "#FFFFFF")).toBeCloseTo(21, 5);
    expect(contrastRatio("#777777", "#FFFFFF")).toBeCloseTo(4.48, 1);
  });
});

describe("20 theme combinations", () => {
  it("defines ten moods x two appearances", () => {
    expect(MOODS).toHaveLength(10);
    expect(APPEARANCES).toHaveLength(2);
    for (const id of MOODS) {
      expect(MOOD_DEFINITIONS[id].light).toBeDefined();
      expect(MOOD_DEFINITIONS[id].dark).toBeDefined();
    }
  });

  it("emits CSS for every combination", () => {
    const css = buildThemeCss();
    for (const m of MOODS) for (const a of APPEARANCES) {
      expect(css).toContain(`[data-mood="${m}"][data-appearance="${a}"]`);
    }
  });

  it("dark palettes are not inversions of light ones", () => {
    for (const id of MOODS) {
      const { light, dark } = MOOD_DEFINITIONS[id];
      expect(dark.bg).not.toBe(light.bg);
      expect(dark.accent).not.toBe(light.accent);
    }
  });

  for (const mood of MOODS) for (const appearance of APPEARANCES) {
    it(`${mood} / ${appearance} meets WCAG 2.2 AA for all ${CONTRAST_PAIRS.length} token pairs`, () => {
      const failures = evaluateAll()
        .filter((r) => r.mood === mood && r.appearance === appearance && !r.pass)
        .map((r) => `${r.pair.id}: ${r.ratio.toFixed(2)} (needs ${r.pair.min})`);
      expect(failures).toEqual([]);
    });
  }
});

