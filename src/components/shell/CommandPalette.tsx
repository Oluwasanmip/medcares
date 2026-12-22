"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ModalDialog } from "@/components/ui/ModalDialog";
import { SEARCH_INDEX, search, type SearchItem } from "@/lib/search";

export const OPEN_SEARCH_EVENT = "medcares:open-search";

/** Ctrl/Cmd+K command palette (combobox + listbox pattern) searching pages, services, doctors, articles and FAQs. */
export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();
  const listId = useId();
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((v) => !v); }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_SEARCH_EVENT, onOpen);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener(OPEN_SEARCH_EVENT, onOpen); };
  }, []);

  useEffect(() => { if (open) { setQ(""); setActive(0); requestAnimationFrame(() => input.current?.focus()); } }, [open]);

  const results: SearchItem[] = useMemo(() => (q.trim() ? search(q) : SEARCH_INDEX.filter((i) => i.kind === "Page").slice(0, 7)), [q]);
  const go = (item: SearchItem) => { setOpen(false); router.push(item.href); };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter" && results[active]) { e.preventDefault(); go(results[active]); }
  };

  return (
    <ModalDialog open={open} onClose={() => setOpen(false)} label="Search MedCares">
      <div className="mt-[10vh] w-full max-w-xl overflow-hidden rounded-3xl border border-line bg-surface-raised text-fg shadow-lift">
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search size={20} className="text-muted" aria-hidden="true" />
          <input
            ref={input} value={q} onChange={(e) => { setQ(e.target.value); setActive(0); }} onKeyDown={onKeyDown}
            role="combobox" aria-expanded="true" aria-controls={listId} aria-autocomplete="list"
            aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
            aria-label="Search pages, services, doctors, articles and FAQs" placeholder="Search services, doctors, articles..."
            className="min-h-14 flex-1 bg-transparent text-fg outline-none placeholder:text-muted"
          />
          <kbd className="t-caption hidden rounded border border-line-strong px-1.5 py-0.5 text-muted sm:block">Esc</kbd>
        </div>
        <ul id={listId} role="listbox" aria-label="Results" className="max-h-[50dvh] overflow-y-auto p-2">
          {results.map((r, i) => (
            <li key={r.id} id={`${listId}-${i}`} role="option" aria-selected={i === active}>
              <button type="button" tabIndex={-1} onMouseEnter={() => setActive(i)} onClick={() => go(r)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left ${i === active ? "bg-accent-soft" : ""}`}>
                <span className="min-w-0"><span className="block truncate font-semibold">{r.title}</span><span className="t-caption block truncate text-muted">{r.sub}</span></span>
                <span className="t-caption shrink-0 rounded-full border border-line-strong px-2 py-0.5 text-accent-text">{r.kind}</span>
              </button>
            </li>
          ))}
          {q.trim() && results.length === 0 && (
            <li className="p-6 text-center text-muted" role="presentation">No results for &ldquo;{q}&rdquo;. Try a service, a doctor&rsquo;s name or a topic.</li>
          )}
        </ul>
        <p className="t-caption border-t border-line px-4 py-2.5 text-muted" aria-live="polite">{q.trim() ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Quick links"} · Use arrow keys and Enter</p>
      </div>
    </ModalDialog>
  );
}
