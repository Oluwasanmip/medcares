"use client";

import { useSyncExternalStore } from "react";

/** Tiny localStorage-backed list store (non-sensitive preferences only). Safe when storage is blocked. */
function createListStore(key: string, max: number) {
  const listeners = new Set<() => void>();
  let cache: string[] | null = null;
  const EMPTY: string[] = [];
  const read = (): string[] => {
    if (cache) return cache;
    try {
      const v = JSON.parse(localStorage.getItem(key) || "[]");
      cache = Array.isArray(v) ? v.filter((x) => typeof x === "string").slice(0, max) : [];
    } catch { cache = []; }
    return cache;
  };
  const write = (next: string[]) => {
    cache = next.slice(0, max);
    try { localStorage.setItem(key, JSON.stringify(cache)); } catch { /* ignore */ }
    listeners.forEach((l) => l());
  };
  const subscribe = (l: () => void) => {
    listeners.add(l);
    const onStorage = (e: StorageEvent) => { if (e.key === key) { cache = null; l(); } };
    window.addEventListener("storage", onStorage);
    return () => { listeners.delete(l); window.removeEventListener("storage", onStorage); };
  };
  return {
    useList: () => useSyncExternalStore(subscribe, read, () => EMPTY),
    toggle: (id: string) => { const cur = read(); write(cur.includes(id) ? cur.filter((x) => x !== id) : [id, ...cur]); },
    push: (id: string) => { const cur = read(); if (cur[0] === id) return; write([id, ...cur.filter((x) => x !== id)]); },
    clear: () => write([]),
  };
}

export const savedDoctors = createListStore("medcares:saved-doctors", 24);
export const recentServices = createListStore("medcares:recent-services", 6);
export const recentArticles = createListStore("medcares:recent-articles", 6);
