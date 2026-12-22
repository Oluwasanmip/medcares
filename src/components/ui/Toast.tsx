"use client";

import { CheckCircle2, Info, X } from "lucide-react";
import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

interface ToastItem { id: number; message: string; tone: "success" | "info" }
const Ctx = createContext<(message: string, tone?: ToastItem["tone"]) => void>(() => {});
export const useToast = () => useContext(Ctx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const push = useCallback((message: string, tone: ToastItem["tone"] = "info") => {
    const id = Date.now() + Math.random();
    setItems((cur) => [...cur.slice(-2), { id, message, tone }]);
    window.setTimeout(() => setItems((cur) => cur.filter((t) => t.id !== id)), 5000);
  }, []);
  return (
    <Ctx.Provider value={push}>
      {children}
      <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-3 bottom-20 z-[60] flex flex-col items-end gap-2 sm:bottom-6 sm:right-6 sm:left-auto">
        {items.map((t) => (
          <div key={t.id} className="toast-in glass shadow-lift pointer-events-auto flex max-w-sm items-start gap-3 rounded-2xl bg-surface-raised p-4 text-fg" style={{ background: "color-mix(in srgb, var(--surface-raised) 94%, transparent)" }}>
            {t.tone === "success" ? <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-accent-text" aria-hidden="true" /> : <Info size={20} className="mt-0.5 shrink-0 text-accent-text" aria-hidden="true" />}
            <p className="t-body flex-1">{t.message}</p>
            <button type="button" aria-label="Dismiss notification" onClick={() => setItems((c) => c.filter((x) => x.id !== t.id))} className="rounded-full p-1 text-muted hover:text-fg"><X size={16} /></button>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
