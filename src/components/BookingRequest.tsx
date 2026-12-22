"use client";
import { useState } from "react";
import Link from "next/link";
import { CalendarDays, Check } from "lucide-react";
import { DOCTORS } from "@/data/doctors";
import { SERVICES } from "@/data/services";
import { HOSPITAL } from "@/data/hospital";

export function BookingRequest({initialService="",initialDoctor=""}:{initialService?:string;initialDoctor?:string}) {
 const [service,setService]=useState(SERVICES.some(s=>s.slug===initialService)?initialService:"");
 const [doctor,setDoctor]=useState(DOCTORS.some(d=>d.slug===initialDoctor&&d.service===initialService)?initialDoctor:"");
 const [date,setDate]=useState("");const [time,setTime]=useState("Morning");
 const [format,setFormat]=useState("In person");const [review,setReview]=useState(false);const [done,setDone]=useState(false);
 const [today]=useState(()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")});
 const serviceName=SERVICES.find(s=>s.slug===service)?.name;
 const doctorName=DOCTORS.find(d=>d.slug===doctor)?.name || "No preference";
 const clinicians=DOCTORS.filter(d=>d.service===service);
 if(done) return <div className="visit-planner" aria-live="polite">
  <Check size={36} className="text-accent-text"/><p className="editorial-kicker">REQUEST SUMMARY</p><h2>Your request is ready</h2>
  <p>This summary stays on this device. No appointment has been booked or sent.</p>
  <dl className="planner-summary"><div><dt>Specialty</dt><dd>{serviceName}</dd></div><div><dt>Clinician</dt><dd>{doctorName}</dd></div><div><dt>Preference</dt><dd>{date} · {time}</dd></div><div><dt>Format</dt><dd>{format}</dd></div></dl>
  <button className="care-primary" onClick={()=>{setDone(false);setReview(false)}}>Start another request</button>
 </div>;
 return <div className="visit-planner">
  <p className="editorial-kicker">{review?"REVIEW REQUEST":"APPOINTMENT REQUEST"}</p><h2>{review?"Review your preferences":"Request a consultation"}</h2>
  {review ? <>
   <dl className="planner-summary"><div><dt>Specialty</dt><dd>{serviceName}</dd></div><div><dt>Clinician</dt><dd>{doctorName}</dd></div><div><dt>Preferred date</dt><dd>{date}</dd></div><div><dt>Time</dt><dd>{time}</dd></div><div><dt>Format</dt><dd>{format}</dd></div></dl>
   <p className="t-caption text-muted">This creates a local summary only. No request will be sent.</p>
   <div className="planner-actions"><button className="care-primary" onClick={()=>setDone(true)}>Confirm summary</button><button className="care-secondary" onClick={()=>setReview(false)}>Edit preferences</button></div>
  </> : <form onSubmit={e=>{e.preventDefault();setReview(true)}}>
   <label>Specialty<select required value={service} onChange={e=>{setService(e.target.value);setDoctor("")}}><option value="">Choose a specialty</option>{SERVICES.map(s=><option key={s.slug} value={s.slug}>{s.name}</option>)}</select></label>
   <label>Clinician<select value={doctor} onChange={e=>setDoctor(e.target.value)}><option value="">No preference</option>{clinicians.map(d=><option key={d.slug} value={d.slug}>{d.name}</option>)}</select></label>
   <label>Preferred date<input required type="date" min={today} value={date} onChange={e=>setDate(e.target.value)}/></label>
   <label>Preferred time<select value={time} onChange={e=>setTime(e.target.value)}>{["Morning","Afternoon","No preference"].map(t=><option key={t}>{t}</option>)}</select></label>
   <fieldset><legend>Consultation format</legend><div className="planner-options">{["In person","Video","Phone"].map(f=><label key={f}><input type="radio" name="format" checked={format===f} onChange={()=>setFormat(f)}/>{f}</label>)}</div></fieldset>
   <p className="t-caption text-muted"><CalendarDays size={16} className="inline"/> Preferred dates are not checked against a live schedule.</p>
   <button type="submit" className="care-primary">Review request →</button>
  </form>}
  <p className="t-caption text-muted mt-5">{HOSPITAL.campus} · <Link href="/locations">Location details</Link></p>
 </div>;
}
