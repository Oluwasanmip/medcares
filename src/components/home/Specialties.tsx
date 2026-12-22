"use client";
import { ArrowUpRight, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ClinicalPhoto, servicePhoto } from "@/components/ClinicalPhoto";
import { SERVICES } from "@/data/services";

export function Specialties() {
  const [query, setQuery] = useState("");
  const matches = SERVICES.filter(s => (s.name + " " + s.summary).toLowerCase().includes(query.toLowerCase().trim()));
  const visible = query ? matches : SERVICES.slice(0, 4);
  return <section className="service-editorial" aria-labelledby="spec-h">
    <div className="editorial-wrap">
      <div className="editorial-heading">
        <div><p className="editorial-kicker">CARE SPECIALTIES</p><h2 id="spec-h">Find the right care.</h2></div>
        <p>Explore our specialties and learn what to expect from your consultation.</p>
      </div>
      <label className="service-search"><Search size={20} aria-hidden/><span className="sr-only">Search specialties</span>
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search a specialty" />
      </label>
      <div className="service-photo-grid">
        {visible.map((s, i) => <Link key={s.slug} href={`/services/${s.slug}`} className="service-photo-link">
          <ClinicalPhoto src={servicePhoto(s.slug)} alt={`Healthcare setting for ${s.name}`} className="service-photo"/>
          <span className="service-photo-text"><span className="service-number">{String(i + 1).padStart(2, "0")}</span>
            <span><strong>{s.name}</strong><small>{s.summary}</small></span><ArrowUpRight size={21} aria-hidden/>
          </span>
        </Link>)}
      </div>
      {!visible.length && <p role="status">No specialties match your search. Try another term.</p>}
      <Link href="/services" className="editorial-link">Explore all specialties <ArrowUpRight size={18} aria-hidden/></Link>
    </div>
  </section>;
}
