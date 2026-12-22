import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { ClinicalPhoto, portraitPath } from "@/components/ClinicalPhoto";
import { DOCTORS, getDoctor } from "@/data/doctors";
import { getService } from "@/data/services";
type P={params:Promise<{slug:string}>};
export const generateStaticParams=()=>DOCTORS.map(d=>({slug:d.slug}));
export async function generateMetadata({params}:P):Promise<Metadata> {
 const d=getDoctor((await params).slug);return d?{title:d.name,description:d.bio}:{};
}
export default async function DoctorProfile({params}:P) {
 const d=getDoctor((await params).slug);if(!d) notFound();
 const service=getService(d.service)!;
 return <>
  <PageHeader crumbs={[{label:"Care team",href:"/doctors"},{label:d.name}]} eyebrow={d.title} title={d.name} lead={service.name}/>
  <div className="editorial-wrap py-12 lg:py-20">
   <div className="service-detail-grid">
    <article><p className="t-caption text-muted mb-4">Profile and portrait are provided for portfolio presentation.</p><p className="editorial-kicker">ABOUT THE CLINICIAN</p><h2>Clinical approach</h2><p>{d.bio}</p>
     <h2>Areas of interest</h2><ul className="guide-topics">{d.interests.map(x=><li key={x}>{x}</li>)}</ul>
     <h2>Qualifications</h2><ul className="guide-topics">{d.qualifications.map(x=><li key={x}>{x}</li>)}</ul>
     <h2>Consultations</h2><p>Languages: {d.languages.join(", ")}. Consultation options: {d.consult.map(x=>x.replace(" (concept)","")).join(", ")}.</p>
     <Link className="editorial-link" href={"/services/"+service.slug}>Explore {service.name} →</Link>
    </article>
    <aside className="service-sidebar"><ClinicalPhoto src={portraitPath(d.slug)!} alt="Portrait used for portfolio presentation" className="professional-photo"/>
     <h2>Request a consultation</h2><p>Choose a preferred date and consultation format.</p>
     <Link className="care-primary inline-flex mt-4 px-5 py-3" href={`/appointment?service=${d.service}&doctor=${d.slug}`}>Request appointment →</Link>
    </aside>
   </div>
  </div>
 </>;
}
