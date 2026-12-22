"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { ClinicalPhoto, portraitPath } from "@/components/ClinicalPhoto";
import { DOCTORS } from "@/data/doctors";
import { SERVICES } from "@/data/services";
export function CareTeamDirectory() {
 const [query,setQuery]=useState("");const [specialty,setSpecialty]=useState("all");const [language,setLanguage]=useState("all");
 const languages=Array.from(new Set(DOCTORS.flatMap(d=>d.languages))).sort();
 const list=DOCTORS.filter(d=>(specialty==="all"||d.service===specialty)&&(language==="all"||d.languages.includes(language))&&(d.name+" "+d.title+" "+d.languages.join(" ")).toLowerCase().includes(query.toLowerCase().trim()));
 return <>
  <div className="directory-filters">
   <label><Search size={18}/><input type="search" placeholder="Search clinicians" value={query} onChange={e=>setQuery(e.target.value)}/></label>
   <select aria-label="Specialty" value={specialty} onChange={e=>setSpecialty(e.target.value)}><option value="all">All specialties</option>{SERVICES.map(s=><option key={s.slug} value={s.slug}>{s.name}</option>)}</select>
   <select aria-label="Language" value={language} onChange={e=>setLanguage(e.target.value)}><option value="all">All languages</option>{languages.map(l=><option key={l}>{l}</option>)}</select>
  </div>
  <p className="t-caption text-muted my-5" aria-live="polite">{list.length} clinicians</p>
  <div className="professional-grid">{list.map(d=><Link className="professional-link" key={d.slug} href={"/doctors/"+d.slug}>
    <ClinicalPhoto src={portraitPath(d.slug)!} alt="Stock healthcare portrait" className="professional-photo"/>
    <span className="professional-name"><strong>{d.name}</strong><ArrowUpRight size={19}/></span>
    <span>{d.title}</span><span className="block t-caption text-muted mt-1">{d.languages.join(" · ")}</span>
  </Link>)}</div>
  {!list.length && <div className="location-notice"><h2>No matching clinicians</h2><p>Try another specialty or language.</p><button className="editorial-link" onClick={()=>{setQuery("");setSpecialty("all");setLanguage("all")}}>Clear filters</button></div>}
 </>;
}
