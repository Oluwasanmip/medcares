import Link from "next/link";
import { ArrowRight, CalendarDays, FileText, MessageCircle } from "lucide-react";
export function PortalInvite() {
 return <section className="portal-invite" aria-labelledby="portal-invite-title">
  <div className="portal-invite-inner">
   <div><p className="editorial-kicker">PATIENT PORTAL</p><h2 id="portal-invite-title">Your care, organised.</h2>
    <p>Open the patient workspace to organise visit preferences, review reports and keep track of care updates.</p>
    <Link href="/portal" className="hospital-cta">Open patient portal <ArrowRight size={18}/></Link>
   </div>
   <div className="portal-invite-list">
    {[[CalendarDays,"Appointments","Plan and manage requests"],[FileText,"Visit records","Review visit summaries"],[MessageCircle,"Care messages","Explore the conversation workspace"]].map(([Icon,title,detail])=>{
     const Symbol=Icon as typeof CalendarDays;
     return <div key={String(title)}><span><Symbol size={21}/></span><div><strong>{String(title)}</strong><small>{String(detail)}</small></div></div>;
    })}
   </div>
  </div>
 </section>;
}

