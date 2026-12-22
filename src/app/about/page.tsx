import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ClinicalPhoto } from "@/components/ClinicalPhoto";
import { HOSPITAL } from "@/data/hospital";
export const metadata:Metadata={title:"About MedCares Hospital",description:"Discover the MedCares approach and Meridian Campus."};
export default function About() {
 return <>
  <PageHeader crumbs={[{label:"About"}]} eyebrow="MedCares Hospital" title="Thoughtful care, centred on you." lead="Our Meridian Campus brings specialist consultations, patient information and coordinated follow-up together."/>
  <section className="care-philosophy"><div className="editorial-wrap philosophy-grid">
   <ClinicalPhoto src="/images/hero-consultation.jpg" alt="Healthcare consultation stock photograph" className="philosophy-photo"/>
   <div><p className="editorial-kicker">OUR APPROACH</p><h2 className="t-hero">Care begins with listening.</h2>
    <p className="t-lead mt-4 text-muted">At MedCares, a consultation starts with understanding the questions that matter to you. Our approach brings clear explanations, specialist input and follow-up planning into one patient journey.</p>
    <Link href="/services" className="editorial-link">Explore services →</Link>
   </div>
  </div></section>
  <section className="editorial-wrap py-16 lg:py-24"><p className="editorial-kicker">MERIDIAN CAMPUS</p><h2 className="t-h1">{HOSPITAL.address}</h2>
   <div className="pathway-grid">
    {[["Patient services","The reception desk helps with visit planning, directions and general enquiries."],["Specialist consultations","Explore clinical interests and consultation options through the care team directory."],["Follow-up planning","Discuss next steps and how results will be communicated during your consultation."]].map(([t,p])=><div className="guide-item" key={t}><strong>{t}</strong><p>{p}</p></div>)}
   </div>
   <Link className="editorial-link" href="/locations">Campus information and directions →</Link>
  </section>
 </>;
}
