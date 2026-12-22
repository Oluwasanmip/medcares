"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

export interface AccordionItem { id: string; title: ReactNode; content: ReactNode }

/** Accessible single-open accordion (button + region, aria-expanded). */
export function Accordion({ items, defaultOpen }: { items: AccordionItem[]; defaultOpen?: string }) {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);
  const base = useId();
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-surface">
      {items.map((it) => {
        const isOpen = open === it.id;
        return (
          <div key={it.id}>
            <h3>
              <button
                type="button" aria-expanded={isOpen} aria-controls={`${base}-${it.id}`}
                onClick={() => setOpen(isOpen ? null : it.id)}
                className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-fg"
              >
                <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{it.title}</span>
                <ChevronDown size={20} aria-hidden="true" className={`shrink-0 text-accent-text transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
              </button>
            </h3>
            <div id={`${base}-${it.id}`} role="region" hidden={!isOpen} className="px-5 pb-5 text-muted">{it.content}</div>
          </div>
        );
      })}
    </div>
  );
}
