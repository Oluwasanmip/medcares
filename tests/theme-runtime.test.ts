// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest";
import { noFlashScript } from "@/lib/theme/no-flash-script";
import { STORAGE_KEYS, themeColorMap } from "@/lib/theme/tokens";

type MQ = { matches: boolean; listeners: Set<() => void> };
let dark: MQ, reduced: MQ;

function stubMatchMedia() {
  dark = { matches: false, listeners: new Set() };
  reduced = { matches: false, listeners: new Set() };
  window.matchMedia = ((q: string) => {
    const mq = q.includes("prefers-color-scheme") ? dark : reduced;
    return {
      get matches() { return mq.matches; },
      media: q,
      addEventListener: (_: string, cb: () => void) => mq.listeners.add(cb),
      removeEventListener: (_: string, cb: () => void) => mq.listeners.delete(cb),
    } as unknown as MediaQueryList;
  }) as typeof window.matchMedia;
}

const root = () => document.documentElement;
const runScript = () => new Function(noFlashScript())();

beforeEach(() => {
  localStorage.clear();
  root().removeAttribute("data-mood"); root().removeAttribute("data-appearance"); root().removeAttribute("data-preference");
  root().className = "";
  document.head.innerHTML = '<meta name="theme-color" content="#000000">';
  document.body.innerHTML = "";
  stubMatchMedia();
  vi.resetModules();
});

describe("no-flash script", () => {
  it("applies stored mood and appearance", () => {
    localStorage.setItem(STORAGE_KEYS.mood, "vitality");
    localStorage.setItem(STORAGE_KEYS.appearance, "dark");
    runScript();
    expect(root().dataset.mood).toBe("vitality");
    expect(root().dataset.appearance).toBe("dark");
    expect(root().dataset.preference).toBe("dark");
    expect(document.querySelector('meta[name="theme-color"]')!.getAttribute("content")).toBe(themeColorMap()["vitality:dark"]);
  });
  it("falls back to the system appearance when nothing is stored", () => {
    dark.matches = true;
    runScript();
    expect(root().dataset.appearance).toBe("dark");
    expect(root().dataset.preference).toBe("system");
    expect(root().dataset.mood).toBe("midnight-calm");
  });
  it("defaults to light when the system is light", () => {
    runScript();
    expect(root().dataset.appearance).toBe("light");
  });
  it("ignores invalid stored values", () => {
    localStorage.setItem(STORAGE_KEYS.mood, "<script>");
    localStorage.setItem(STORAGE_KEYS.appearance, "purple");
    runScript();
    expect(root().dataset.mood).toBe("midnight-calm");
    expect(root().dataset.preference).toBe("system");
  });
  it("still works when storage throws", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("blocked"); });
    expect(() => runScript()).not.toThrow();
    expect(root().dataset.mood).toBe("midnight-calm");
    vi.restoreAllMocks();
  });
});

describe("theme store", () => {
  it("persists mood and updates the document", async () => {
    const s = await import("@/lib/theme/store");
    s.setMood("serenity");
    expect(root().dataset.mood).toBe("serenity");
    expect(localStorage.getItem(STORAGE_KEYS.mood)).toBe("serenity");
  });
  it("persists an explicit appearance and clears it for 'system'", async () => {
    const s = await import("@/lib/theme/store");
    s.setPreference("dark");
    expect(root().dataset.appearance).toBe("dark");
    expect(localStorage.getItem(STORAGE_KEYS.appearance)).toBe("dark");
    s.setPreference("system");
    expect(localStorage.getItem(STORAGE_KEYS.appearance)).toBeNull();
    expect(root().dataset.preference).toBe("system");
  });
  it("mood and appearance are independent controls", async () => {
    const s = await import("@/lib/theme/store");
    s.setMood("focus");
    s.setPreference("dark");
    s.setMood("warm");
    expect(root().dataset.mood).toBe("warm");
    expect(root().dataset.appearance).toBe("dark");
  });
  it("follows OS changes only while preference is 'system'", async () => {
    const s = await import("@/lib/theme/store");
    s.setMood("soothe"); // initialises listeners
    dark.matches = true; dark.listeners.forEach((l) => l());
    expect(root().dataset.appearance).toBe("dark");
    s.setPreference("light");
    dark.matches = false; dark.matches = true; dark.listeners.forEach((l) => l());
    expect(root().dataset.appearance).toBe("light");
  });
  it("toggleAppearance flips the resolved appearance and records it", async () => {
    const s = await import("@/lib/theme/store");
    s.toggleAppearance();
    expect(root().dataset.appearance).toBe("dark");
    s.toggleAppearance();
    expect(root().dataset.appearance).toBe("light");
    expect(localStorage.getItem(STORAGE_KEYS.appearance)).toBe("light");
  });
  it("plays the ring and transition class, then cleans up", async () => {
    vi.useFakeTimers();
    const s = await import("@/lib/theme/store");
    const btn = document.createElement("button"); document.body.appendChild(btn);
    s.setMood("warm", btn);
    expect(root().classList.contains("theme-transition")).toBe(true);
    expect(document.querySelector(".theme-ring")).not.toBeNull();
    vi.advanceTimersByTime(1300);
    expect(root().classList.contains("theme-transition")).toBe(false);
    expect(document.querySelector(".theme-ring")).toBeNull();
    vi.useRealTimers();
  });
  it("skips ring and transition under reduced motion but still changes theme", async () => {
    reduced.matches = true;
    const s = await import("@/lib/theme/store");
    const btn = document.createElement("button"); document.body.appendChild(btn);
    s.setMood("warm", btn);
    expect(root().dataset.mood).toBe("warm");
    expect(document.querySelector(".theme-ring")).toBeNull();
    expect(root().classList.contains("theme-transition")).toBe(false);
  });
});
