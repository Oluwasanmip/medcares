import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin, Stethoscope } from "lucide-react";

const shortcuts = [
  {href:"/doctors",label:"Find a specialist",detail:"Explore our care team",Icon:Stethoscope},
  {href:"/appointment",label:"Book a consultation",detail:"Request your preferred visit",Icon:CalendarDays},
  {href:"/locations",label:"Visit Meridian Campus",detail:"Hours and directions",Icon:MapPin},
];

export function Hero() {
 return <section className="hospital-hero" aria-labelledby="hero-h">
  <div className="hospital-hero-grid">
   <div className="hospital-hero-copy">
    <p className="hospital-eyebrow"><span/> MEDCARES HOSPITAL</p>
    <h1 id="hero-h">Specialist care,<br/><em>centred on you.</em></h1>
    <p className="hospital-hero-lead">Explore clinical specialties, meet the care team and prepare for your next consultation at MedCares.</p>
    <div className="hospital-hero-actions">
     <Link href="/appointment" className="hospital-cta">Request a consultation <ArrowUpRight size={19}/></Link>
     <Link href="/services" className="hospital-outline">Explore specialties <ArrowUpRight size={19}/></Link>
    </div>
   </div>
   <figure className="hospital-hero-visual">
    <Image src="/images/hero-consultation.jpg" alt="Healthcare professional consulting with a patient" fill priority sizes="(max-width: 900px) 100vw, 50vw"/>
    <figcaption><span className="campus-pin"><MapPin size={19}/></span><span><strong>Meridian Campus</strong><small>Westbridge, London</small></span></figcaption>
   </figure>
  </div>
  <div className="hospital-shortcuts">
   {shortcuts.map(({href,label,detail,Icon})=><Link key={href} href={href}>
    <span className="shortcut-icon"><Icon size={23}/></span><span><strong>{label}</strong><small>{detail}</small></span><ArrowUpRight className="shortcut-arrow" size={19}/>
   </Link>)}
  </div>
 </section>;
}
