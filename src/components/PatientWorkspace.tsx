"use client";
import { useState } from "react";
import Link from "next/link";
import { CalendarDays, Bookmark, Bell, UserRound } from "lucide-react";
import { ARTICLES } from "@/data/articles";
const tabs=[["Overview",CalendarDays],["Saved reading",Bookmark],["Notifications",Bell],["Profile",UserRound]] as const;
export function PatientWorkspace() {
 const [tab,setTab]=useState<string>("Overview");
 const [saved,setSaved]=useState<string[]>([ARTICLES[0].slug]);
 const [read,setRead]=useState(false);
 return <div className="patient-workspace">
  <nav aria-label="Patient workspace">{tabs.map(([name,Icon])=><button key={name} aria-current={tab===name?"page":undefined} onClick={()=>setTab(name)}><Icon size={18}/>{name}</button>)}</nav>
  <section>
   {tab==="Overview"&&<><p className="editorial-kicker">PATIENT WORKSPACE</p><h2>Visit overview</h2>
    <div className="workspace-card"><p className="editorial-kicker">SAMPLE VISIT</p><h3>General Medicine consultation</h3><p>Meridian Campus · In person</p><p className="t-caption text-muted">Illustrative appointment. No visit is booked.</p></div>
    <Link className="editorial-link" href="/appointment">Create an appointment request →</Link></>}
   {tab==="Saved reading"&&<><h2>Saved reading</h2>{ARTICLES.map(a=><div className="workspace-row" key={a.slug}><Link href={"/insights/"+a.slug}>{a.title}</Link><button onClick={()=>setSaved(x=>x.includes(a.slug)?x.filter(s=>s!==a.slug):[...x,a.slug])}>{saved.includes(a.slug)?"Remove":"Save"}</button></div>)}</>}
   {tab==="Notifications"&&<><h2>Notifications</h2>{!read?<div className="workspace-card"><h3>Preparing for your visit</h3><p>Review the consultation checklist before your next appointment.</p><button className="editorial-link" onClick={()=>setRead(true)}>Mark as read</button></div>:<p>All notifications are read.</p>}</>}
   {tab==="Profile"&&<><h2>Profile</h2><div className="workspace-card"><h3>Sample patient account</h3><p>Communication preference: Email</p><p>Preferred campus: Meridian Campus</p></div></>}
  </section>
  <p className="t-caption text-muted workspace-note">This workspace contains sample content. No patient accounts or medical records are connected.</p>
 </div>;
}
