"use client";

import { Bookmark, BookmarkCheck, Check, Link2, Minus, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useToast } from "@/components/ui/Toast";
import { track, type EventName } from "@/lib/analytics";
import { recentArticles, recentServices, savedDoctors } from "@/lib/storage";

/** Records a view: analytics event (slug only) and a recently-viewed entry in local storage. */
export function RecordView({ kind, slug }: { kind: "service" | "article" | "doctor"; slug: string }) {
  useEffect(() => {
    const ev: Partial<Record<typeof kind, EventName>> = { service: "service_view", doctor: "doctor_profile_view" };
    const e = ev[kind]; if (e) track(e, { slug });
    if (kind === "service") recentServices.push(slug);
    if (kind === "article") recentArticles.push(slug);
  }, [kind, slug]);
  return null;
}

export function SaveDoctorButton({ slug, name, compact = false }: { slug: string; name: string; compact?: boolean }) {
  const saved = savedDoctors.useList().includes(slug);
  const toast = useToast();
  return (
    <button type="button" aria-pressed={saved} onClick={() => { savedDoctors.toggle(slug); toast(saved ? `${name} removed from saved.` : `${name} saved on this device only.`, "info"); }}
      className={`t-button inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-line-strong px-4 text-fg transition-colors hover:bg-accent-soft ${saved ? "bg-accent-soft" : ""}`}>
      {saved ? <BookmarkCheck size={18} aria-hidden="true" className="text-accent-text" /> : <Bookmark size={18} aria-hidden="true" />}
      {compact ? (saved ? "Saved" : "Save") : saved ? "Saved" : "Save profile"}
    </button>
  );
}

/** Reading progress bar + text-size and share controls for articles. */
export function ArticleTools({ title }: { title: string }) {
  const [p, setP] = useState(0);
  const [size, setSize] = useState(0);
  const [copied, setCopied] = useState(false);
  const toast = useToast();
  useEffect(() => {
    const on = () => { const h = document.documentElement; const max = h.scrollHeight - h.clientHeight; setP(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0); };
    on(); window.addEventListener("scroll", on, { passive: true }); return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { document.documentElement.style.setProperty("--article-scale", String(1 + size * 0.1)); return () => { document.documentElement.style.removeProperty("--article-scale"); }; }, [size]);
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title, url }); else { await navigator.clipboard.writeText(url); setCopied(true); toast("Link copied.", "success"); window.setTimeout(() => setCopied(false), 2000); }
    } catch { /* user cancelled */ }
  };
  const btn = "grid size-11 place-items-center rounded-full border-2 border-line-strong text-fg hover:bg-accent-soft disabled:opacity-40";
  return (
    <>
      <div className="fixed inset-x-0 top-[4.5rem] z-30 h-1 bg-transparent" role="progressbar" aria-label="Reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(p)}>
        <div className="h-full bg-accent transition-[width] duration-100" style={{ width: `${p}%` }} />
      </div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Reading tools">
        <button type="button" className={btn} aria-label="Decrease text size" disabled={size <= -1} onClick={() => setSize((s) => s - 1)}><Minus size={16} /></button>
        <button type="button" className={btn} aria-label="Increase text size" disabled={size >= 3} onClick={() => setSize((s) => s + 1)}><Plus size={16} /></button>
        <button type="button" onClick={share} className="t-button inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-line-strong px-4 hover:bg-accent-soft">{copied ? <Check size={16} /> : <Link2 size={16} />} Share</button>
      </div>
    </>
  );
}
