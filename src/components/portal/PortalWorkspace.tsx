"use client";
import { useEffect, useRef, useState, type ReactNode, type FormEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Bell, CalendarDays, Check, ChevronDown, Download, FileText, Menu, Plus, Search, Send, X, MapPin, MessageCircle, Stethoscope, ClipboardCheck } from "lucide-react";
import { DeveloperCredit } from "@/components/DeveloperCredit";
import { LabResultsWorkspace } from "./LabResultsWorkspace";
import { Emblem } from "@/components/Emblem";
import { AppearanceSegmented } from "@/components/theme/AppearanceSegmented";
import { ModalDialog } from "@/components/ui/ModalDialog";
import { DOCTORS } from "@/data/doctors";
import { SERVICES } from "@/data/services";
import { PORTAL_SECTIONS, portalHref, SAMPLE_RECORDS, SAMPLE_DOCS, INITIAL_TASKS, initialMessages, type Visit, type Message } from "./portal-data";

const motion = (n:number) => "pw-motion pw-m" + n;
type Activity = {id:string;title:string;body:string;key:string};
const initialActivity:Activity[]=[{id:"record",title:"Visit summary available",body:"A consultation summary is ready to review.",key:"records"},{id:"message",title:"Care team message",body:"Your care conversation has an update.",key:"messages"}];
const groups = ["Workspace","Health information","Administration","Account"];
const formatVisitDate=(value:string)=>{const d=new Date(value+"T12:00:00Z");return Number.isNaN(d.getTime())?value:new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}).format(d)};
const today = () => {const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")};
function download(title:string, body:string) {
 const url=URL.createObjectURL(new Blob(["MEDCARES — PORTFOLIO RECORD\n\n"+title+"\n\n"+body],{type:"text/plain"}));
 const a=document.createElement("a");a.href=url;a.download=title.toLowerCase().replace(/[^a-z0-9]+/g,"-")+".txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function Card({children,cls=""}:{children:ReactNode;cls?:string}){return <div className={"pw-card "+cls}>{children}</div>}
function Heading({eyebrow,title,detail,action}:{eyebrow:string;title:string;detail:string;action?:ReactNode}) {
 return <div className={"pw-heading "+motion(2)}><div><p className="pw-eyebrow">{eyebrow}</p><h1>{title}</h1><p>{detail}</p></div>{action}</div>;
}
function Action({children,onClick,secondary=false}:{children:ReactNode;onClick:()=>void;secondary?:boolean}){
 return <button type="button" className={"pw-button "+(secondary?"pw-secondary ":"")+motion(8)} onClick={onClick}>{children}</button>;
}
export function PortalWorkspace({children}:{children:ReactNode}) {
 const path=usePathname();
 const section=path.split("/")[2]||"overview";
 const [menu,setMenu]=useState(false);
 const [collapsed,setCollapsed]=useState(false);
 const [visits,setVisits]=useState<Visit[]>([]);
 const [ready,setReady]=useState(false);
 const [messages,setMessages]=useState<Message[]>(initialMessages);
 const [tasks,setTasks]=useState(INITIAL_TASKS);
 const [read,setRead]=useState<string[]>([]);
 const [activity,setActivity]=useState<Activity[]>(initialActivity);
 const [docs,setDocs]=useState<Array<{title:string;date:string;type:string;url?:string;fileType?:string;filename?:string}>>(SAMPLE_DOCS);
 const [profile,setProfile]=useState({name:"Alex Morgan",contact:"Email",campus:"Meridian Campus"});
 const [prefs,setPrefs]=useState({visits:true,messages:true,updates:false});
 const [invoicePaid,setInvoicePaid]=useState(false);
 const [refillRequested,setRefillRequested]=useState(false);
 const [modal,setModal]=useState<{kind:string;title:string;body?:string;id?:number}|null>(null);
 const [notice,setNotice]=useState("");
 const [query,setQuery]=useState("");
 const [filter,setFilter]=useState("All");
 const [message,setMessage]=useState("");
 const [form,setForm]=useState({service:"general-medicine",doctor:"",date:"",time:"Morning",format:"In person"});
 const [editing,setEditing]=useState<number|undefined>();
 const [draftProfile,setDraftProfile]=useState(profile);
 const [draftPrefs,setDraftPrefs]=useState(prefs);
 const [draftCoverage,setDraftCoverage]=useState("Private health plan");
 const [coverage,setCoverage]=useState("Private health plan");
 const [searchOpen,setSearchOpen]=useState(false);
 
 const urls=useRef<string[]>([]);
 useEffect(()=>()=>{urls.current.forEach(url=>URL.revokeObjectURL(url))},[]);
  useEffect(()=>{
  const d=new Date();d.setDate(d.getDate()+7);
  const date=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
  const defaults:Visit[]=[{id:1,service:"general-medicine",date,time:"Morning",format:"In person",status:"Confirmed"}];
  try {
   const raw=sessionStorage.getItem("medcares-fictional-workspace-v1");
   if(raw){const saved=JSON.parse(raw);setVisits(saved.visits??defaults);setMessages(saved.messages??initialMessages);setTasks(saved.tasks??INITIAL_TASKS);setRead(saved.read??[]);setActivity(saved.activity??initialActivity);setProfile(saved.profile??{name:"Alex Morgan",contact:"Email",campus:"Meridian Campus"});setPrefs(saved.prefs??{visits:true,messages:true,updates:false});setCoverage(saved.coverage??"Private health plan");setInvoicePaid(!!saved.invoicePaid);setRefillRequested(!!saved.refillRequested);}
   else setVisits(defaults);
  } catch {setVisits(defaults)}
  setReady(true);
 },[]);
 useEffect(()=>{
  if(!ready)return;
  try {sessionStorage.setItem("medcares-fictional-workspace-v1",JSON.stringify({visits,messages,tasks,read,activity,profile,prefs,coverage,invoicePaid,refillRequested}))} catch {}
 },[ready,visits,messages,tasks,read,activity,profile,prefs,coverage,invoicePaid,refillRequested]);
 const current=PORTAL_SECTIONS.find(s=>s.key===section);
 const unread=activity.filter(a=>!read.includes(a.id)).length;
 const recordActivity=(title:string,body:string,key:string)=>setActivity(old=>[{id:String(Date.now()),title,body,key},...old]);
 useEffect(()=>{setMenu(false);setQuery("");setFilter("All");setSearchOpen(false);setModal(null)},[path]);
 useEffect(()=>{if(!notice)return;const t=setTimeout(()=>setNotice(""),3200);return()=>clearTimeout(t)},[notice]);
 const notify=(s:string)=>setNotice(s);
 const openBooking=(v?:Visit)=>{setEditing(v?.id);setForm(v?{service:v.service,doctor:v.doctor||"",date:v.date,time:v.time,format:v.format}:{service:"general-medicine",doctor:"",date:"",time:"Morning",format:"In person"});setModal({kind:"booking",title:v?"Change appointment request":"Request an appointment"})};
 const submitBooking=(e:FormEvent)=>{e.preventDefault();if(!form.date||form.date<today())return;
  const v:Visit={...form,id:editing??Date.now(),status:"Requested"};
  setVisits(old=>editing?old.map(x=>x.id===editing?v:x):[v,...old]);setModal(null);recordActivity("Appointment request saved","Your local consultation preferences were updated.","appointments");notify("Appointment preferences saved in this tab.");};
 const sendMessage=(e:FormEvent)=>{e.preventDefault();if(!message.trim())return;setMessages(old=>[...old,{id:Date.now(),from:"patient",time:"Just now",body:message.trim()}]);setMessage("");recordActivity("Message added","Your message was added to the local conversation.","messages");notify("Message added to the local conversation.")};
 const nav=(mobile=false)=><nav aria-label="Portal sections" className={"pw-nav "+(mobile?"pw-mobile-nav":"")}>
  {groups.map(g=><div key={g} className="pw-nav-group"><p>{g}</p>{PORTAL_SECTIONS.filter(s=>s.group===g).map(({key,label,icon:Icon})=>
   <Link key={key} href={portalHref(key)} aria-current={section===key?"page":undefined} className={motion(7)} title={label}><Icon size={19}/><span>{label}</span>{key==="notifications"&&unread>0&&<b className={"pw-count "+motion(16)}>{unread}</b>}</Link>
  )}</div>)}
 </nav>;
 const link=(key:string,label:string)=><Link className={"pw-text-link "+motion(8)} href={portalHref(key)}>{label}<ArrowRight size={16}/></Link>;
 const svc=(slug:string)=>SERVICES.find(s=>s.slug===slug)?.name||slug;
 const activeVisits=visits.filter(v=>v.status!=="Cancelled").sort((a,b)=>a.date.localeCompare(b.date));
 const overview=<>
  <Heading eyebrow="PATIENT WORKSPACE" title={"Welcome, "+profile.name.split(" ")[0]+"."} detail="Your appointments, care updates and health information in one place."/>
  <div className={"pw-feature "+motion(1)}>
   <div className="pw-feature-copy"><p className="pw-eyebrow"><span className="pw-live-dot"/> YOUR NEXT STEP</p><h2>{activeVisits.length?(activeVisits[0].status==="Confirmed"?"Upcoming visit":"Appointment request"):"Plan your next visit"}</h2>
    <p>{activeVisits.length?svc(activeVisits[0].service)+" · "+formatVisitDate(activeVisits[0].date):"Choose a specialty and preferred date to prepare a consultation request."}</p>
    <Action onClick={()=>activeVisits.length?setModal({kind:"visit",title:"Visit details",id:activeVisits[0].id}):openBooking()}>{activeVisits.length?"View visit":"Request appointment"} <ArrowRight size={17}/></Action>
   </div><div className="pw-feature-image"><Image src="/images/consultation.jpg" alt="Clinical consultation photograph" fill sizes="320px"/></div>
  </div>
  <div className="pw-stats">{[
   {key:"appointments",label:"Upcoming visits",value:activeVisits.length,icon:CalendarDays},
   {key:"messages",label:"Care messages",value:messages.filter(m=>m.from==="care").length,icon:MessageCircle},
   {key:"care-plan",label:"Open care tasks",value:tasks.filter(t=>!t.done).length,icon:ClipboardCheck},
  ].map(({key,label,value,icon:Icon},i)=><Link href={portalHref(key)} key={key} className={"pw-stat "+motion(3+i)}><span className="pw-icon"><Icon size={21}/></span><strong>{value}</strong><span>{label}</span><ArrowUpRight size={17}/></Link>)}</div>
  <div className="pw-two"><Card cls={motion(4)}><div className="pw-card-head"><h2>Care checklist</h2>{link("care-plan","View plan")}</div>
   {tasks.map(t=><div className="pw-list-row" key={t.id}><span className={t.done?"pw-check done":"pw-check"}>{t.done&&<Check size={15}/>}</span><span className={t.done?"pw-done":""}>{t.title}</span></div>)}
  </Card><Card cls={motion(5)}><div className="pw-card-head"><h2>Recent updates</h2>{link("notifications","View all")}</div>
   {activity.slice(0,3).map(a=><Link key={a.id} href={portalHref(a.key)} className="pw-list-row pw-update-link"><span className="pw-icon">{a.key==="messages"?<MessageCircle size={19}/>:<FileText size={19}/>}</span><span><strong>{a.title}</strong><small>{read.includes(a.id)?"Read update":"Workspace update"}</small></span><ArrowUpRight size={16}/></Link>)}
  </Card></div>
  <Card cls={motion(6)}><div className="pw-card-head"><h2>Explore your workspace</h2></div><div className="pw-quick">
   {[["records","Visit records"],["results","Lab results"],["documents","Documents"],["billing","Billing"]].map(([k,l])=><Link key={k} href={portalHref(k)}>{l}<ArrowUpRight size={16}/></Link>)}
  </div></Card>
 </>;
 let content:ReactNode=overview;
 if(section==="appointments")content=<>
  <Heading eyebrow="VISITS" title="Appointments" detail="Review and manage consultation preferences saved in this tab." action={<Action onClick={()=>openBooking()}><Plus size={18}/> New request</Action>}/>
  <div className="pw-filter">{["All","Confirmed","Requested","Cancelled"].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div>
  {visits.filter(v=>filter==="All"||v.status===filter).length?visits.filter(v=>filter==="All"||v.status===filter).map(v=><Card key={v.id} cls={motion(11)}><div className="pw-card-head"><h2>{svc(v.service)}</h2><span className="pw-status">{v.status}</span></div><p><CalendarDays size={16} className="pw-inline"/> {v.date} · {v.time} · {v.format}</p>
   {v.status!=="Cancelled"&&<div className="pw-actions"><Action secondary onClick={()=>openBooking(v)}>Change request</Action><Action secondary onClick={()=>setModal({kind:"cancel",title:"Cancel this request?",id:v.id})}>Cancel request</Action></div>}</Card>):
   <Card cls={motion(36)}><span className="pw-icon"><CalendarDays/></span><h2>No requests here yet</h2><p>Create a request to add your consultation preferences to this list.</p><Action onClick={()=>openBooking()}>New request</Action></Card>}
 </>;
 if(section==="clinicians")content=<>
  <Heading eyebrow="CARE DIRECTORY" title="Find a clinician" detail="Search the care directory by name or specialty."/>
  <label className="pw-search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name or specialty"/></label>
  <div className="pw-two">{DOCTORS.filter(d=>(d.name+" "+svc(d.service)).toLowerCase().includes(query.toLowerCase())).map(d=><Card key={d.slug}><div className="pw-person"><span className="pw-icon"><Stethoscope size={20}/></span><div><h2>{d.name}</h2><small>{d.title}</small></div></div><p>{d.bio}</p><p className="pw-muted">Languages · {d.languages.join(", ")}</p><div className="pw-actions"><Link className="pw-text-link" href={"/doctors/"+d.slug}>Full profile <ArrowUpRight size={16}/></Link><Action onClick={()=>{openBooking();setForm({service:d.service,doctor:d.slug,date:"",time:"Morning",format:"In person"})}}>Request visit</Action></div></Card>)}</div>
  {!DOCTORS.some(d=>(d.name+" "+svc(d.service)).toLowerCase().includes(query.toLowerCase()))&&<Card>No matching clinicians.</Card>}
 </>;
 if(section==="messages")content=<>
  <Heading eyebrow="CARE COMMUNICATION" title="Care messages" detail="Review the conversation and prepare a message in this workspace."/>
  <Card><div className="pw-card-head"><div className="pw-person"><span className="pw-icon"><Stethoscope/></span><div><h2>Care coordination team</h2><small>Workspace conversation</small></div></div></div>
  <div className="pw-chat">{messages.map(m=><div key={m.id} className={"pw-bubble "+(m.from==="patient"?"mine ":"")+motion(m.from==="patient"?18:17)}><p>{m.body}</p><small>{m.time}</small></div>)}</div>
  <form className="pw-compose" onSubmit={sendMessage}><label htmlFor="message">Compose a message</label><textarea id="message" value={message} maxLength={1000} onChange={e=>setMessage(e.target.value)} placeholder="Do not enter personal or medical information" required/><button type="submit" className="pw-button" disabled={!message.trim()}><Send size={16}/> Add message</button></form></Card>
 </>;
 if(section==="care-plan")content=<><Heading eyebrow="FOLLOW-UP" title="Care plan" detail="Track the tasks associated with your visit."/>
  <Card><div className="pw-card-head"><h2>Progress</h2><strong>{tasks.filter(t=>t.done).length} of {tasks.length} complete</strong></div>
   <div className="pw-progress"><span style={{width:tasks.filter(t=>t.done).length/tasks.length*100+"%"}}/></div>
   {tasks.map(t=><label className="pw-list-row pw-task" key={t.id}><input type="checkbox" checked={t.done} onChange={()=>{setTasks(old=>old.map(x=>x.id===t.id?{...x,done:!x.done}:x));notify("Care task updated.")}}/><span><strong className={t.done?"pw-done":""}>{t.title}</strong><small>{t.detail}</small></span></label>)}
  </Card></>;
 if(section==="results")content=<LabResultsWorkspace onDownload={download}/>;
 if(section==="records"||section==="prescriptions"||section==="documents"){
  const entries=section==="records"?SAMPLE_RECORDS:section==="documents"?docs:[
   {title:"Prescription record",date:"18 February 2026",type:"Active",detail:"This entry contains no medicine or dosage information."}
  ];
  const title=current?.label||"Records";
  content=<><Heading eyebrow="HEALTH INFORMATION" title={title} detail={section==="documents"?"Browse, preview and add files in this workspace.":"Review the information available in this workspace."}/>
   <label className={"pw-search "+motion(13)}><Search size={18}/><span className="sr-only">Search {title}</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={"Search "+title.toLowerCase()}/></label>
   
   {section==="documents"&&<Action secondary onClick={()=>setModal({kind:"document",title:"Add a document"})}><Plus size={16}/> Add document</Action>}
   {entries.filter(x=>x.title.toLowerCase().includes(query.toLowerCase())).map((x,i)=><Card key={x.title} cls={motion(20)}><div className="pw-card-head"><div className="pw-person"><span className="pw-icon"><FileText size={20}/></span><div><h2>{x.title}</h2><small>{x.date}</small></div></div><span className="pw-status">Available</span></div>
    <details className={"pw-details "+motion(section==="prescriptions"?24:22)}><summary>View details <ChevronDown size={16}/></summary><p>{"detail" in x?x.detail:"A document summary is available as a text download."}</p>
     {"url" in x && x.url ? <div className="pw-actions"><Action secondary onClick={()=>setModal({kind:"preview",title:x.title,body:x.url})}>Preview file</Action><a className="pw-button pw-secondary" href={x.url} download={x.filename}><Download size={16}/> Download file</a></div> : <Action secondary onClick={()=>download(x.title,"detail" in x?x.detail:x.date)}><Download size={16}/> Download summary</Action>}{section==="prescriptions"&&<div className="pw-actions"><Action secondary onClick={()=>{setRefillRequested(true);notify("Refill preference saved locally.")}}>{refillRequested?"Refill requested":"Record refill preference"}</Action></div>}</details>
   </Card>)}
   {!entries.some(x=>x.title.toLowerCase().includes(query.toLowerCase()))&&<Card>No matching items. Try a different search.</Card>}
  </>;
 }
 if(section==="billing")content=<><Heading eyebrow="ADMINISTRATION" title="Billing" detail="Review the invoice and its status in this workspace."/>
  <Card cls={motion(25)}><div className="pw-card-head"><h2>Consultation invoice</h2><span className="pw-status">{invoicePaid?"Paid locally":"Outstanding"}</span></div>
   <p>Invoice MC-104 · General Medicine</p><dl className="pw-dl"><div><dt>Consultation</dt><dd>£120.00</dd></div><div><dt>Total</dt><dd>£120.00</dd></div></dl>
   <div className="pw-actions"><Action secondary onClick={()=>download("Consultation invoice","General Medicine consultation — £120.00. Portfolio invoice.")}><Download size={16}/> Download</Action>
   {!invoicePaid&&<Action onClick={()=>setModal({kind:"payment",title:"Update local invoice status"})}>Update local status</Action>}</div>
  </Card></>;
 if(section==="insurance")content=<><Heading eyebrow="ADMINISTRATION" title="Insurance" detail="Manage the coverage label saved in this workspace."/>
  <Card><h2>Coverage details</h2><p>{coverage}</p><p className="pw-muted">Coverage verification is not connected.</p><Action secondary onClick={()=>{setDraftCoverage(coverage);setModal({kind:"coverage",title:"Edit coverage"})}}>Edit coverage label</Action></Card></>;
 if(section==="locations")content=<><Heading eyebrow="HOSPITAL DIRECTORY" title="Locations" detail="Explore campus information and open a map for directions."/>
  <Card cls={motion(32)}><div className="pw-person"><span className="pw-icon"><MapPin/></span><div><h2>Meridian Campus</h2><small>Campus details are for portfolio presentation.</small></div></div>
   <p>For a real visit, confirm the address with your hospital before travelling.</p>
   <div className="pw-map"><iframe title="Interactive London area map" src="https://www.openstreetmap.org/export/embed.html?bbox=-0.16%2C51.49%2C-0.08%2C51.53&layer=mapnik" loading="lazy"/></div>
   <a className="pw-text-link" href="https://www.openstreetmap.org/#map=14/51.51/-0.12" target="_blank" rel="noreferrer">Open area map <ArrowUpRight size={16}/></a></Card></>;
 if(section==="notifications")content=<><Heading eyebrow="ACTIVITY" title="Notifications" detail="Keep track of updates from your workspace." action={<Action secondary onClick={()=>{setRead(activity.map(a=>a.id));notify("All notifications marked as read.")}}>Mark all read</Action>}/>
  {activity.map(n=><Card key={n.id} cls={motion(15)}><div className="pw-card-head"><h2>{n.title}</h2><span className="pw-status">{read.includes(n.id)?"Read":"Unread"}</span></div><p>{n.body}</p><div className="pw-actions">{link(n.key,"Open")} {!read.includes(n.id)&&<Action secondary onClick={()=>setRead(old=>[...old,n.id])}>Mark read</Action>}</div></Card>)}
 </>;
 if(section==="profile"||section==="settings")content=<><Heading eyebrow="ACCOUNT" title={section==="profile"?"Profile":"Preferences"} detail={section==="profile"?"Review and edit the profile stored in this tab.":"Choose which updates you prefer to see."}/>
  {section==="profile"?<Card cls={motion(27)}><h2>Personal details</h2><dl className="pw-dl"><div><dt>Display name</dt><dd>{profile.name}</dd></div><div><dt>Contact preference</dt><dd>{profile.contact}</dd></div><div><dt>Preferred campus</dt><dd>{profile.campus}</dd></div></dl>
   <Action secondary onClick={()=>{setDraftProfile(profile);setModal({kind:"profile",title:"Edit profile"})}}>Edit profile</Action></Card>:
   <Card cls={motion(38)}><h2>Notification preferences</h2>{([["visits","Appointment updates"],["messages","Care message updates"],["updates","General workspace updates"]] as const).map(([k,l])=><label className="pw-list-row pw-task" key={k}><input type="checkbox" checked={prefs[k]} onChange={e=>{setPrefs(old=>({...old,[k]:e.target.checked}));notify("Preference updated.")}}/>{l}</label>)}<div className="pw-appearance"><AppearanceSegmented/></div><div className="pw-actions"><Action secondary onClick={()=>setModal({kind:"reset",title:"Reset workspace?"})}>Reset workspace</Action></div></Card>}
 </>;
 const close=()=>setModal(null);
 const selectedVisit=visits.find(v=>v.id===modal?.id);
 return <div className={"pw-shell "+(collapsed?"is-collapsed":"")}>
  <div className="pw-top"><div className="pw-top-brand"><button className="pw-menu-button" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-label="Toggle portal navigation"><Menu size={21}/></button>
   <Link href="/" className="pw-brand-home" aria-label="MedCares hospital website"><span className="pw-brand-icon"><Emblem size={27}/></span><span><strong>MedCares</strong><small>Patient portal</small></span></Link></div>
   <div className="pw-top-actions"><Link href="/" className="pw-hospital-link">Hospital website <ArrowUpRight size={15}/></Link><button onClick={()=>setSearchOpen(!searchOpen)} aria-expanded={searchOpen} aria-label="Search portal"><Search size={20}/></button>
    <Link href="/portal/notifications" aria-label="Notifications"><Bell size={18}/>{unread>0&&<b className="pw-count">{unread}</b>}<span>Updates</span></Link>
    <Link href="/portal/profile" className="pw-avatar" aria-label="Open profile">{profile.name.split(" ").map(p=>p[0]).slice(0,2).join("")}</Link></div>
  </div>
  {searchOpen&&<div className="pw-global-search"><label className="pw-search"><Search size={18}/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search portal sections"/></label>
   <div>{PORTAL_SECTIONS.filter(s=>s.label.toLowerCase().includes(query.toLowerCase())).map(s=><Link key={s.key} href={portalHref(s.key)} onClick={()=>{setSearchOpen(false);setQuery("")}}>{s.label}</Link>)}</div></div>}
  <div className="pw-body"><aside className="pw-sidebar"><button className="pw-collapse" onClick={()=>setCollapsed(!collapsed)}>{collapsed?"Expand":"Collapse"} navigation</button>{nav()}</aside>
   <section className="pw-content"><div className="pw-breadcrumb"><Link href="/portal">Patient portal</Link><span>/</span><span>{current?.label||"Overview"}</span></div>
    <div className="pw-demo-note"><span className="pw-live-dot"/> Portfolio workspace · No hospital systems connected · Do not enter patient information</div>
    <div key={section} className={"pw-page "+motion(31)}>{ready?content:<div className="pw-loading" aria-busy="true" aria-label="Loading workspace"><span/><span/><span/></div>}</div>{children}<div className="pw-credit"><DeveloperCredit/></div>
   </section></div>
  <ModalDialog open={menu} onClose={()=>setMenu(false)} label="Portal navigation" variant="drawer" className="pw-drawer"><div className="pw-drawer-head"><strong>Patient portal</strong><button onClick={()=>setMenu(false)} aria-label="Close navigation"><X/></button></div>{nav(true)}</ModalDialog>
  <ModalDialog open={!!modal} onClose={close} label={modal?.title||"Portal dialog"} className="pw-dialog">
   {modal&&<div className={"pw-dialog-inner "+motion(30)}><div className="pw-card-head"><h2>{modal.title}</h2><button onClick={close} aria-label="Close dialog"><X size={20}/></button></div>
    {modal.kind==="booking"&&<form className="pw-form" onSubmit={submitBooking}>
     <label>Specialty<select value={form.service} onChange={e=>setForm({...form,service:e.target.value,doctor:""})}>{SERVICES.map(s=><option key={s.slug} value={s.slug}>{s.name}</option>)}</select></label>
     <label>Clinician<select value={form.doctor} onChange={e=>setForm({...form,doctor:e.target.value})}><option value="">No preference</option>{DOCTORS.filter(d=>d.service===form.service).map(d=><option key={d.slug} value={d.slug}>{d.name}</option>)}</select></label>
     <label>Preferred date<input required type="date" min={today()} value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></label>
     <label>Time<select value={form.time} onChange={e=>setForm({...form,time:e.target.value})}>{["Morning","Afternoon","No preference"].map(x=><option key={x}>{x}</option>)}</select></label>
     <label>Format<select value={form.format} onChange={e=>setForm({...form,format:e.target.value})}>{["In person","Video","Phone"].map(x=><option key={x}>{x}</option>)}</select></label>
     <p className="pw-muted">This saves preferences in this tab. No appointment is reserved.</p><button className="pw-button" type="submit">Save request</button>
    </form>}
    {modal.kind==="cancel"&&<><p>Cancel this locally saved request?</p><div className="pw-actions"><Action onClick={()=>{setVisits(old=>old.map(v=>v.id===modal.id?{...v,status:"Cancelled"}:v));close();recordActivity("Request cancelled","An appointment preference was cancelled in this tab.","appointments");notify("Request cancelled.")}}>Confirm cancellation</Action><Action secondary onClick={close}>Keep request</Action></div></>}
    {modal.kind==="visit"&&selectedVisit&&<><p>{svc(selectedVisit.service)} · {selectedVisit.date} · {selectedVisit.time}</p><p>{selectedVisit.format} · {selectedVisit.status}</p><p>Clinician · {DOCTORS.find(d=>d.slug===selectedVisit.doctor)?.name||"No preference"}</p><Action onClick={()=>openBooking(selectedVisit)}>Change request</Action></>}
    {modal.kind==="preview"&&modal.body&&<div className="pw-file-preview"><iframe title="Local document preview" sandbox="" src={modal.body}/></div>}
    {modal.kind==="reset"&&<><p>This removes workspace changes saved in this tab.</p><Action onClick={()=>{sessionStorage.removeItem("medcares-fictional-workspace-v1");window.location.assign("/portal")}}>Reset workspace</Action></>}
    {modal.kind==="payment"&&<><p>This changes the invoice status in this tab only. No money is transferred.</p><Action onClick={()=>{setInvoicePaid(true);close();notify("Invoice marked paid in this tab.")}}>Confirm local update</Action></>}
    {modal.kind==="document"&&<form className="pw-form" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);const title=String(f.get("label")||"").trim();if(!title)return;const file=f.get("file");if(!(file instanceof File)||!file.size)return;const url=URL.createObjectURL(file);urls.current.push(url);setDocs(old=>[{title,date:today(),type:"Local file",url,fileType:file.type,filename:file.name},...old]);close();notify("Document added to this tab.")}}>
     <label>Document title<input name="label" required maxLength={70} placeholder="Example: Visit preparation notes"/></label><label>File<input name="file" type="file" required accept=".txt,.pdf,.png,.jpg,.jpeg"/></label><p className="pw-muted">Use a test file without personal information. Files are cleared when this page reloads.</p><button className="pw-button" type="submit">Add document</button></form>}
    {modal.kind==="coverage"&&<form className="pw-form" onSubmit={e=>{e.preventDefault();setCoverage(draftCoverage.trim());close();notify("Coverage label updated.")}}><label>Plan name<input required value={draftCoverage} onChange={e=>setDraftCoverage(e.target.value)} maxLength={60}/></label><button className="pw-button" type="submit">Save label</button></form>}
    {modal.kind==="profile"&&<form className="pw-form" onSubmit={e=>{e.preventDefault();setProfile(draftProfile);close();notify("Profile saved in this tab.")}}>
     <label>Display name<input required maxLength={40} value={draftProfile.name} onChange={e=>setDraftProfile({...draftProfile,name:e.target.value})}/></label>
     <label>Contact preference<select value={draftProfile.contact} onChange={e=>setDraftProfile({...draftProfile,contact:e.target.value})}><option>Email</option><option>Phone</option><option>Portal</option></select></label>
     <label>Preferred campus<select value={draftProfile.campus} onChange={e=>setDraftProfile({...draftProfile,campus:e.target.value})}><option>Meridian Campus</option></select></label>
     <button className="pw-button" type="submit">Save profile</button></form>}
   </div>}
  </ModalDialog>
  {notice&&<div role="status" className={"pw-toast "+motion(40)}><Check size={18}/>{notice}</div>}
 </div>;
}






