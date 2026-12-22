"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AppearanceSegmented } from "@/components/theme/AppearanceSegmented";
import { MoodSelector } from "@/components/theme/MoodSelector";
import { Button } from "@/components/ui/Button";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { useToast } from "@/components/ui/Toast";
import { ARTICLES } from "@/data/articles";
import { DOCTORS } from "@/data/doctors";
import { SERVICES } from "@/data/services";
import { recentArticles, recentServices, savedDoctors } from "@/lib/storage";

const TABS = ["Overview", "Appointments", "Saved professionals", "Resources", "Preferences"] as const;
const SAMPLE = [
  { id: "a1", title: "General Medicine consultation", when: "Sample entry: 12 March", status: "Illustrative" },
  { id: "a2", title: "Follow-up conversation", when: "Sample entry: 2 April", status: "Illustrative" },
];

/** Demonstration patient portal concept. Holds no real records; saved items live in this browser only. */
export function PortalTabs() {
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const saved = savedDoctors.useList();
  const rs = recentServices.useList();
  const ra = recentArticles.useList();
  const toast = useToast();
  const onKey = (e: React.KeyboardEvent) => {
    const n = e.key === "ArrowRight" ? (i + 1) % TABS.length : e.key === "ArrowLeft" ? (i + TABS.length - 1) % TABS.length : e.key === "Home" ? 0 : e.key === "End" ? TABS.length - 1 : -1;
    if (n >= 0) { e.preventDefault(); setI(n); refs.current[n]?.focus(); }
  };
  const card = "rounded-2xl border border-line bg-surface p-5";
  return (
    <div>
      <div role="tablist" aria-label="Portal sections" onKeyDown={onKey} className="flex gap-1 overflow-x-auto border-b border-line">
        {TABS.map((t, n) => (
          <button key={t} ref={(el) => { refs.current[n] = el; }} role="tab" id={`pt-${n}`} aria-selected={n === i} aria-controls={`pp-${n}`} tabIndex={n === i ? 0 : -1} onClick={() => setI(n)}
            className={`t-nav relative min-h-12 shrink-0 px-4 ${n === i ? "text-fg" : "text-muted hover:text-fg"}`}>{t}
            <span className={`absolute inset-x-3 bottom-0 h-0.5 origin-left bg-accent transition-transform duration-300 ${n === i ? "scale-x-100" : "scale-x-0"}`} />
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`pp-${i}`} aria-labelledby={`pt-${i}`} tabIndex={0} className="py-8">
        {i === 0 && (
          <div className="grid gap-4 md:grid-cols-3">
            <div className={card}><p className="t-eyebrow text-accent-text">Welcome</p><p className="t-h3 mt-1">Hello, demo visitor</p><p className="t-body mt-1 text-muted">This is a concept of a calm, connected patient space.</p></div>
            <div className={card}><p className="t-eyebrow text-accent-text">Saved professionals</p><p className="font-display mt-1 text-5xl">{saved.length}</p><p className="t-caption text-muted">Stored on this device only</p></div>
            <div className={card}><p className="t-eyebrow text-accent-text">Next step</p><p className="t-body mt-1 text-muted">Start a demonstration request.</p><Button href="/appointment" className="mt-3">Request an appointment</Button></div>
          </div>
        )}
        {i === 1 && (
          <ul className="flex flex-col gap-3">{SAMPLE.map((s) => <li key={s.id} className={`${card} flex flex-wrap items-center justify-between gap-3`}><div><p className="font-semibold">{s.title}</p><p className="t-caption text-muted">{s.when}</p></div><DemoBadge>{s.status}</DemoBadge></li>)}
            <li className="t-caption text-muted">Sample entries only. No real appointments exist.</li></ul>
        )}
        {i === 2 && (saved.length ? (
          <ul className="grid gap-3 sm:grid-cols-2">{saved.map((slug) => { const d = DOCTORS.find((x) => x.slug === slug); return d ? <li key={slug} className={`${card} flex items-center justify-between gap-3`}><div><Link href={`/doctors/${d.slug}`} className="font-semibold text-fg">{d.name}</Link><p className="t-caption text-muted">Demo profile</p></div><Button variant="ghost" onClick={() => savedDoctors.toggle(slug)}>Remove</Button></li> : null; })}</ul>
        ) : <p className="rounded-2xl border border-dashed border-line-strong p-8 text-center text-muted">No saved professionals yet. <Link href="/doctors">Browse the directory</Link> and choose Save.</p>)}
        {i === 3 && (
          <div className="grid gap-4 md:grid-cols-2">
            <div className={card}><p className="t-h3">Recently viewed services</p><ul className="mt-2 space-y-1">{rs.length ? rs.map((s) => { const v = SERVICES.find((x) => x.slug === s); return v ? <li key={s}><Link href={`/services/${s}`}>{v.name}</Link></li> : null; }) : <li className="text-muted">None yet.</li>}</ul></div>
            <div className={card}><p className="t-h3">Recently viewed articles</p><ul className="mt-2 space-y-1">{ra.length ? ra.map((s) => { const v = ARTICLES.find((x) => x.slug === s); return v ? <li key={s}><Link href={`/insights/${s}`}>{v.title}</Link></li> : null; }) : <li className="text-muted">None yet.</li>}</ul></div>
            <div className={`${card} md:col-span-2`}><p className="t-body">More: <Link href="/faq">FAQ</Link> · <Link href="/insurance">Insurance and HMO</Link> · <Link href="/contact">Contact options</Link></p></div>
          </div>
        )}
        {i === 4 && (
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div className="flex flex-col gap-6"><MoodSelector /><AppearanceSegmented /></div>
            <div className={card}><p className="t-h3">Your data on this device</p><p className="t-body mt-1 text-muted">Saved professionals and recently viewed items are stored only in this browser.</p>
              <Button className="mt-4" variant="secondary" onClick={() => { savedDoctors.clear(); recentServices.clear(); recentArticles.clear(); toast("Saved and recent items cleared.", "success"); }}>Clear saved and recent items</Button></div>
          </div>
        )}
      </div>
    </div>
  );
}
