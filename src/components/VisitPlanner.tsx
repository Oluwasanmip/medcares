"use client";
import { useState } from "react";
import Link from "next/link";
import { CalendarDays, Check, Printer } from "lucide-react";
import { SERVICES } from "@/data/services";
import { CARE_GUIDES } from "@/data/care-guides";

export function VisitPlanner() {
  const [service,setService]=useState("");
  const [date,setDate]=useState("");
  const [format,setFormat]=useState("In person");
  const [review,setReview]=useState(false);
  const selected=SERVICES.find(s=>s.slug===service);
  return <div className="visit-planner">
    {!review ? <form onSubmit={e=>{e.preventDefault();setReview(true)}}>
      <p className="editorial-kicker">VISIT PLANNER</p><h2>Prepare for your visit</h2>
      <label>Area of care<select required value={service} onChange={e=>setService(e.target.value)}><option value="">Select a specialty</option>{SERVICES.map(s=><option key={s.slug} value={s.slug}>{s.name}</option>)}</select></label>
      <label>Preferred date<input type="date" value={date} onChange={e=>setDate(e.target.value)}/></label>
      <fieldset><legend>Preferred format</legend><div className="planner-options">{["In person","Video consultation","Phone consultation"].map(f=><label key={f}><input type="radio" name="format" checked={format===f} onChange={()=>setFormat(f)}/>{f}</label>)}</div></fieldset>
      <p className="t-caption text-muted">This planner does not check availability or book an appointment. Confirm arrangements with your healthcare provider.</p>
      <button className="care-primary" type="submit">Review visit plan →</button>
    </form> : <div aria-live="polite">
      <p className="editorial-kicker">YOUR VISIT PLAN</p><h2>Ready to discuss</h2>
      <dl className="planner-summary"><div><dt>Specialty</dt><dd>{selected?.name}</dd></div><div><dt>Preferred date</dt><dd>{date || "Not specified"}</dd></div><div><dt>Format</dt><dd>{format}</dd></div></dl>
      <h3>Preparation checklist</h3><p>{CARE_GUIDES[service]?.preparation}</p>
      <label className="planner-check"><input type="checkbox"/><Check size={17}/> Confirm availability with your provider</label>
      <div className="planner-actions"><button className="care-primary" onClick={()=>window.print()}><Printer size={17}/> Print plan</button><button className="care-secondary" onClick={()=>setReview(false)}>Edit plan</button></div>
      <p className="t-caption text-muted">No booking has been made. <Link href={"/services/"+service}>Read the specialty guide</Link></p>
    </div>}
  </div>;
}
