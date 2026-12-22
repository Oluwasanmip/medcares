import { doctorsFor } from "@/data/doctors";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ClinicalPhoto, servicePhoto } from "@/components/ClinicalPhoto";
import { RecordView } from "@/components/pages/Tracking";
import { Accordion } from "@/components/ui/Accordion";
import { SERVICES, getService } from "@/data/services";
import { CARE_GUIDES } from "@/data/care-guides";

type P = { params: Promise<{slug:string}> };
export const generateStaticParams = () => SERVICES.map(s=>({slug:s.slug}));
export async function generateMetadata({params}:P): Promise<Metadata> {
  const s=getService((await params).slug);
  return s ? {title:s.name,description:s.summary} : {};
}
export default async function ServicePage({params}:P) {
  const s=getService((await params).slug);
  if(!s) notFound();
  const guide=CARE_GUIDES[s.slug];
  return <>
    <RecordView kind="service" slug={s.slug}/>
    <PageHeader crumbs={[{label:"Services",href:"/services"},{label:s.name}]} eyebrow="Specialty guide" title={s.name} lead={s.summary}>
      <Link href="/contact" className="editorial-link">Contact and enquiries <ArrowUpRight size={18}/></Link>
    </PageHeader>
    <div className="editorial-wrap py-10 lg:py-16">
      <ClinicalPhoto src={servicePhoto(s.slug)} alt="Healthcare setting" className="service-banner"/>
      <div className="service-detail-grid">
        <article>
          <p className="editorial-kicker">ABOUT THIS SPECIALTY</p>
          <h2>What this area of care covers</h2>
          <p>{guide?.focus ?? s.overview}</p>
          <h2>Topics to discuss</h2>
          <ul className="guide-topics">{(guide?.topics ?? []).map(t=><li key={t}>{t}</li>)}</ul>
          <h2>Preparing for a consultation</h2>
          <p>{guide?.preparation ?? "Write down your questions and confirm preparation instructions with your provider."}</p>
          <h2>Common questions</h2>
          <Accordion items={[
            {id:"prepare",title:"What should I bring?",content:<p>{guide?.preparation ?? "Ask your provider what to bring."}</p>},
            {id:"ask",title:"What can I ask during the visit?",content:<p>{guide?.question ?? "Ask about the next steps and any follow-up."}</p>},
            {id:"availability",title:"How do I confirm availability?",content:<p>Contact your healthcare provider directly to confirm the service, clinician and appointment arrangements.</p>}
          ]}/>
          {guide?.source && <p className="t-caption mt-6">Further reading <a href={guide.source} target="_blank" rel="noreferrer">NHS information ↗</a></p>}
          <p className="t-caption mt-5 text-muted">This information is educational. A qualified clinician can advise on individual circumstances.</p>
        </article>
        <aside className="service-sidebar">
          <p className="editorial-kicker">NEXT STEPS</p>
          <h2>Plan your enquiry</h2>
          <p>Request a consultation at Meridian Campus and review your preferences before confirming a summary.</p>
          <Link href={`/appointment?service=${s.slug}`} className="editorial-link">Request consultation <ArrowUpRight size={17}/></Link>
          <h3 className="t-h3 mt-8">Clinicians</h3>{doctorsFor(s.slug).map(d=><Link className="related-service" key={d.slug} href={"/doctors/"+d.slug}>{d.name}<ArrowUpRight size={16}/></Link>)}
          <h3 className="t-h3 mt-8">Related specialties</h3>
          {s.related.map(id=>{const related=getService(id);return related && <Link className="related-service" key={id} href={"/services/"+id}>{related.name}<ArrowUpRight size={16}/></Link>})}
        </aside>
      </div>
    </div>
  </>;
}

