"use client";
import { useState } from "react";
import { ArrowDownToLine, CalendarDays, Check, FileText, Search } from "lucide-react";
import { SAMPLE_RESULTS } from "./portal-data";

export function LabResultsWorkspace({onDownload}:{onDownload:(title:string,body:string)=>void}) {
 const [selected,setSelected]=useState(SAMPLE_RESULTS[1].title);
 const [query,setQuery]=useState("");
 const [order,setOrder]=useState("Newest");
 const reports=SAMPLE_RESULTS.filter(r=>r.title.toLowerCase().includes(query.toLowerCase().trim())).sort((a,b)=>{const diff=Date.parse(a.date)-Date.parse(b.date);return order==="Newest"?-diff:diff});
 const current=reports.find(r=>r.title===selected)||reports[0];
 return <>
  <div className="pw-heading"><div><p className="pw-eyebrow">HEALTH INFORMATION</p><h1>Lab results</h1><p>Review released reports and their accompanying notes.</p></div></div>
  <div className="lab-summary">
   <div className="lab-summary-icon"><FileText size={23}/></div>
   <div><span>Report library</span><strong>{SAMPLE_RESULTS.length} released reports</strong></div>
   <div className="lab-summary-tag"><Check size={15}/> Portfolio workspace</div>
  </div>
  <div className="lab-workspace">
   <section className="lab-list" aria-label="Report library">
    <div className="lab-list-head"><h2>Reports</h2><span>{reports.length} items</span></div>
    <label className="pw-search"><Search size={18}/><span className="sr-only">Search reports</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search reports"/></label>
    <div className="pw-filter" aria-label="Report order">{["Newest","Oldest"].map(s=><button key={s} aria-pressed={order===s} onClick={()=>setOrder(s)}>{s} first</button>)}</div>
    <div className="lab-items">{reports.map(r=><button key={r.title} className={"lab-item "+(current?.title===r.title?"selected":"")} aria-pressed={current?.title===r.title} onClick={()=>setSelected(r.title)}>
     <span className="lab-item-icon"><FileText size={19}/></span><span><strong>{r.title}</strong><small>{r.date}</small></span>
    </button>)}</div>
    {!reports.length&&<p className="lab-empty">No reports match your search.</p>}
   </section>
   <section className="lab-detail" aria-label="Selected report" aria-live="polite">
    {current?<><div className="lab-detail-top"><span className="pw-eyebrow">REPORT DETAILS</span><span className="pw-status"><Check size={13}/> {current.status}</span></div>
     <h2>{current.title}</h2><p className="lab-date"><CalendarDays size={16}/> Released {current.date}</p>
     <div className="lab-note"><h3>Report note</h3><p>{current.detail}</p></div>
     <div className="lab-note"><h3>About this report</h3><p>For questions about an actual result, contact the clinician who requested it. This workspace contains no clinical measurements.</p></div>
     <button className="pw-button pw-secondary" onClick={()=>onDownload(current.title,current.date+"\n"+current.detail)}><ArrowDownToLine size={17}/> Download report</button>
    </>:<p className="lab-empty">Select a report to view its details.</p>}
   </section>
  </div>
 </>;
}

