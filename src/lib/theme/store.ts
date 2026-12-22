"use client";

import { useSyncExternalStore } from "react";
import {
  DEFAULT_APPEARANCE, DEFAULT_MOOD, STORAGE_KEYS, isAppearance, isMood, themeColorMap,
  type Appearance, type AppearancePreference, type MoodId,
} from "./tokens";

export interface ThemeState {
  mood: MoodId;
  /** What the visitor chose: an explicit appearance, or "system". */
  preference: AppearancePreference;
  /** What is actually rendered. */
  appearance: Appearance;
}

const SERVER_STATE: ThemeState = {
  mood: DEFAULT_MOOD, preference: "system", appearance: DEFAULT_APPEARANCE,
};

let state: ThemeState = SERVER_STATE;
let initialised = false;
const listeners = new Set<() => void>();

const prefersDark = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches;
export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function safeGet(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}
function safeSet(key: string, value: string | null) {
  try { if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value); } catch { /* storage unavailable: preference lasts for this visit only */ }
}

function readStored(): ThemeState {
  const m = safeGet(STORAGE_KEYS.mood);
  const p = safeGet(STORAGE_KEYS.appearance);
  const mood = isMood(m) ? m : DEFAULT_MOOD;
  const preference: AppearancePreference = isAppearance(p) ? p : "system";
  const appearance: Appearance = preference === "system" ? (prefersDark() ? "dark" : DEFAULT_APPEARANCE) : preference;
  return { mood, preference, appearance };
}

function applyToDom(s: ThemeState) {
  const root = document.documentElement;
  root.dataset.mood = s.mood;
  root.dataset.appearance = s.appearance;
  root.dataset.preference = s.preference;
  root.style.colorScheme = s.appearance;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColorMap()[`${s.mood}:${s.appearance}`]);
}

function emit() { listeners.forEach((l) => l()); }

function init() {
  if (initialised || typeof window === "undefined") return;
  initialised = true;
  state = readStored();
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (state.preference !== "system") return;
    commit({ ...state, appearance: prefersDark() ? "dark" : "light" });
  });
  // Keep tabs in sync.
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEYS.mood || e.key === STORAGE_KEYS.appearance) {
      const next = readStored();
      applyToDom(next);
      state = next;
      emit();
    }
  });
}

function commit(next: ThemeState) {
  state = next;
  applyToDom(next);
  emit();
}

/** Luminous ring that expands from the control that triggered the change. */
function playRing(origin?: HTMLElement | null) {
  if (prefersReducedMotion() || !origin) return;
  const r = origin.getBoundingClientRect();
  const ring = document.createElement("div");
  ring.className = "theme-ring";
  ring.setAttribute("aria-hidden", "true");
  ring.style.left = `${r.left + r.width / 2}px`;
  ring.style.top = `${r.top + r.height / 2}px`;
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const reach = Math.max(Math.hypot(cx, cy), Math.hypot(window.innerWidth - cx, cy), Math.hypot(cx, window.innerHeight - cy), Math.hypot(window.innerWidth - cx, window.innerHeight - cy));
  ring.style.setProperty("--ring-scale", String(Math.ceil((reach * 2) / 56)));
  document.body.appendChild(ring);
  ring.addEventListener("animationend", () => ring.remove(), { once: true });
  window.setTimeout(() => ring.remove(), 1200); // safety net
}

let transitionTimer: number | undefined;
function withTransition(fn: () => void, origin?: HTMLElement | null) {
  if (prefersReducedMotion()) { fn(); return; }
  const root = document.documentElement;
  root.classList.add("theme-transition");
  fn();
  playRing(origin);
  window.clearTimeout(transitionTimer);
  transitionTimer = window.setTimeout(() => root.classList.remove("theme-transition"), 520);
}

export function setMood(mood: MoodId, origin?: HTMLElement | null) {
  init();
  if (mood === state.mood) return;
  safeSet(STORAGE_KEYS.mood, mood);
  withTransition(() => commit({ ...state, mood }), origin);
}

export function setPreference(preference: AppearancePreference, origin?: HTMLElement | null) {
  init();
  const appearance: Appearance = preference === "system" ? (prefersDark() ? "dark" : "light") : preference;
  if (preference === state.preference && appearance === state.appearance) return;
  safeSet(STORAGE_KEYS.appearance, preference === "system" ? null : preference);
  withTransition(() => commit({ ...state, preference, appearance }), origin);
}

/** Simple light/dark flip; records an explicit preference. */
export function toggleAppearance(origin?: HTMLElement | null) {
  init();
  setPreference(state.appearance === "dark" ? "light" : "dark", origin);
}

function subscribe(listener: () => void) {
  init();
  listeners.add(listener);
  // Sync once on mount in case the store was initialised before hydration finished.
  return () => { listeners.delete(listener); };
}
const getSnapshot = () => { init(); return state; };
const getServerSnapshot = () => SERVER_STATE;

export function useTheme(): ThemeState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
