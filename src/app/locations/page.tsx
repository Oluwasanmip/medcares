import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Clock } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { LocationMap } from "@/components/LocationMap";
import { ClinicalPhoto } from "@/components/ClinicalPhoto";
import { HOSPITAL } from "@/data/hospital";
export const metadata:Metadata={title:"Locations and directions",description:"Explore campus information and the London area map."};
export default function Locations() {
 return <>
  <PageHeader crumbs={[{label:"Locations"}]} eyebrow="Our campus" title="Meridian Campus" lead="Review campus information and explore the surrounding area."/>
  <div className="editorial-wrap py-12 lg:py-20">
   <div className="philosophy-grid">
    <ClinicalPhoto src="/images/waiting-room.jpg" alt="Hospital waiting area with seating" className="philosophy-photo"/>
    <div><p className="editorial-kicker">LONDON · WESTBRIDGE</p><h2 className="t-h1">{HOSPITAL.campus}</h2>
     <div className="campus-details"><p><MapPin size={19}/>{HOSPITAL.address}</p><p><Clock size={19}/>{HOSPITAL.hours}</p></div>
     <Link href="/appointment" className="editorial-link">Plan a consultation →</Link>
    </div>
   </div>
   <section className="service-detail-grid"><div><p className="editorial-kicker">CAMPUS GUIDE</p><h2 className="t-h1">Finding your department</h2><ul className="guide-topics"><li>Ground floor · Reception and patient services</li><li>First floor · General medicine and specialist consultations</li><li>Second floor · Diagnostics and rehabilitation</li></ul></div><aside className="service-sidebar"><h2 className="t-h2">Before you arrive</h2><p>Check your consultation details and bring any relevant referral letters.</p></aside></section>
   <div className="mt-16"><LocationMap/></div>
   <p className="t-caption mt-5 text-muted">The map shows central London for orientation. Campus details are provided for portfolio presentation.</p>
  </div>
 </>;
}

