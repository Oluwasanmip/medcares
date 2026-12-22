import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { HOSPITAL } from "@/data/hospital";

export const metadata:Metadata={title:"Contact MedCares",description:"Prepare a patient services enquiry and find campus information."};
export default function Contact() {
 return <>
  <PageHeader crumbs={[{label:"Contact"}]} eyebrow="Patient services" title="Contact and enquiries" lead="Prepare an enquiry or explore information about visits, coverage and campus directions."/>
  <div className="editorial-wrap py-12 lg:py-20">
   <div className="contact-grid">
    <section><p className="editorial-kicker">PATIENT SERVICES</p><h2 className="t-h1">{HOSPITAL.campus}</h2>
     <div className="campus-details"><p><MapPin size={19}/>{HOSPITAL.address}</p><p><Clock size={19}/>{HOSPITAL.hours}</p></div>
    </section>
    <nav className="contact-links" aria-label="Patient support"><h2 className="t-h2">Helpful links</h2>
     {[["/appointment","Plan a consultation"],["/insurance","Insurance and HMO information"],["/faq","Frequently asked questions"],["/locations","Campus directions"]].map(([href,label])=><Link href={href} key={href}>{label} <ArrowUpRight size={16} className="inline"/></Link>)}
    </nav>
   </div>
   <section className="mt-16"><p className="editorial-kicker">ENQUIRY PLANNER</p><h2 className="t-h1 mb-3">Prepare an enquiry</h2>
    <p className="t-body text-muted mb-6">Create a summary in your browser. This tool does not send messages. Do not include medical information.</p>
    <EnquiryForm kind="contact"/>
   </section>
   <p className="t-caption mt-8 text-muted">For urgent medical needs, contact your local emergency services.</p>
  </div>
 </>;
}


