"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Portrait } from "@/components/Art";
import { ClinicalPhoto, servicePhoto, articlePhoto } from "@/components/ClinicalPhoto";
import { ServiceIcon } from "@/components/ServiceIcon";
import { Button } from "@/components/ui/Button";

import { SaveDoctorButton } from "@/components/pages/Tracking";
import { ARTICLES, ARTICLE_CATEGORIES } from "@/data/articles";
import { DOCTORS } from "@/data/doctors";
import { SERVICES } from "@/data/services";
import { savedDoctors } from "@/lib/storage";

function SearchBox({ value, onChange, label, placeholder }: { value: string; onChange: (v: string) => void; label: string; placeholder: string }) {
  return (
    <label className="flex min-h-12 min-w-0 flex-1 items-center gap-3 rounded-full border-2 border-line-strong bg-surface px-4 focus-within:border-focus">
      <Search size={18} className="shrink-0 text-muted" aria-hidden="true" /><span className="sr-only">{label}</span>
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full bg-transparent text-fg outline-none placeholder:text-muted" />
    </label>
  );
}
const Chip = ({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) => (
  <button type="button" aria-pressed={on} onClick={onClick} className={`t-caption inline-flex min-h-10 items-center rounded-full border-2 px-4 font-semibold transition-colors ${on ? "border-accent bg-accent text-on-accent" : "border-line-strong text-fg hover:bg-accent-soft"}`}>{children}</button>
);
const Empty = ({ onReset, what }: { onReset: () => void; what: string }) => (
  <div className="rounded-3xl border border-dashed border-line-strong p-10 text-center"><p className="t-h3">No {what} match your search</p><p className="t-body mt-1 text-muted">Try a different word or clear the filters.</p><Button className="mt-4" variant="secondary" onClick={onReset}>Clear filters</Button></div>
);

export function ServicesDirectory() {
  const [q, setQ] = useState("");
  const list = SERVICES.filter((s) => `${s.name} ${s.summary} ${s.tagline}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div>
      <SearchBox value={q} onChange={setQ} label="Search services" placeholder="Search services" />
      <p className="t-caption mt-3 text-muted" aria-live="polite">{list.length} service{list.length === 1 ? "" : "s"}</p>
      {list.length === 0 ? <div className="mt-6"><Empty what="services" onReset={() => setQ("")} /></div> : (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => (
            <li key={s.slug}><Link href={`/services/${s.slug}`} className="group relative flex h-full flex-col overflow-hidden border border-line bg-surface pb-5 no-underline transition-shadow hover:shadow-lift">
              <ClinicalPhoto src={servicePhoto(s.slug)} alt={`Healthcare setting for ${s.name}`} className="h-44 w-full" />
              
              <span className="t-h2 relative mx-5 mt-4 text-fg">{s.name}</span><span className="t-body relative mx-5 mt-1 text-muted">{s.summary}</span>
            </Link></li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function DoctorDirectory() {
  const [q, setQ] = useState("");
  const [svc, setSvc] = useState("all");
  // Read ?service= after mount so the full list is server-rendered (no Suspense bail-out).
  useEffect(() => { const v = new URLSearchParams(window.location.search).get("service"); if (v && SERVICES.some((s) => s.slug === v)) setSvc(v); }, []);
  const [only, setOnly] = useState(false);
  const saved = savedDoctors.useList();
  const list = useMemo(() => DOCTORS.filter((d) => (svc === "all" || d.service === svc) && (!only || saved.includes(d.slug)) && `${d.name} ${d.languages.join(" ")}`.toLowerCase().includes(q.trim().toLowerCase())), [q, svc, only, saved]);
  const reset = () => { setQ(""); setSvc("all"); setOnly(false); };
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3"><SearchBox value={q} onChange={setQ} label="Search doctors by name" placeholder="Search by name or language" /><Chip on={only} onClick={() => setOnly(!only)}>Saved ({saved.length})</Chip></div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by specialty">
        <Chip on={svc === "all"} onClick={() => setSvc("all")}>All</Chip>{SERVICES.map((s) => <Chip key={s.slug} on={svc === s.slug} onClick={() => setSvc(s.slug)}>{s.name}</Chip>)}
      </div>
      <p className="t-caption mt-4 text-muted" aria-live="polite">{list.length} profile{list.length === 1 ? "" : "s"}</p>
      {list.length === 0 ? <div className="mt-6"><Empty what="professionals" onReset={reset} /></div> : (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((d) => (
            <li key={d.slug}><article className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface">
              <Portrait tone={d.tone} slug={d.slug} className="aspect-[4/5] w-full" />
              <div className="flex flex-1 flex-col p-5"><span className="t-eyebrow text-accent-text">Care team</span>
                <h2 className="t-h3 mt-2"><Link href={`/doctors/${d.slug}`} className="text-fg no-underline hover:text-accent-text">{d.name}</Link></h2>
                <p className="t-caption text-muted">{SERVICES.find((s) => s.slug === d.service)?.name} · {d.languages.join(", ")}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-4"><Button href={`/doctors/${d.slug}`} variant="secondary" size="md">Profile</Button><SaveDoctorButton slug={d.slug} name={d.name} compact /></div>
              </div></article></li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ArticleDirectory() {
  const [cat, setCat] = useState<string>("All");
  useEffect(() => { const v = new URLSearchParams(window.location.search).get("cat"); if (v && (ARTICLE_CATEGORIES as readonly string[]).includes(v)) setCat(v); }, []);
  const [q, setQ] = useState("");
  const list = ARTICLES.filter((a) => (cat === "All" || a.category === cat) && `${a.title} ${a.excerpt}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div>
      <SearchBox value={q} onChange={setQ} label="Search articles" placeholder="Search articles" />
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">{ARTICLE_CATEGORIES.map((c) => <Chip key={c} on={cat === c} onClick={() => setCat(c)}>{c}</Chip>)}</div>
      <p className="t-caption mt-4 text-muted" aria-live="polite">{list.length} article{list.length === 1 ? "" : "s"}</p>
      {list.length === 0 ? <div className="mt-6"><Empty what="articles" onReset={() => { setQ(""); setCat("All"); }} /></div> : (
        <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => (
            <li key={a.slug}><Link href={`/insights/${a.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface no-underline transition-shadow hover:shadow-lift">
              <ClinicalPhoto src={articlePhoto(a.slug)} alt="Health editorial photograph" className="h-48 w-full" />
              <span className="flex flex-1 flex-col p-5"><span className="t-eyebrow text-accent-text">{a.category}</span><span className="t-h3 mt-1 text-fg">{a.title}</span><span className="t-body mt-2 text-muted">{a.excerpt}</span><span className="t-caption mt-auto pt-4 text-muted">{a.readMinutes} min read · {a.author}</span></span>
            </Link></li>
          ))}
        </ul>
      )}
    </div>
  );
}


