import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Accordion } from "@/components/ui/Accordion";
export const metadata:Metadata={title:"Insurance and HMO",description:"Coverage and payment enquiry information for Meridian Campus."};
export default function Insurance() {
 return <>
  <PageHeader crumbs={[{label:"Insurance and HMO"}]} eyebrow="Patient services" title="Understand your cover" lead="Our patient services team can help you prepare an enquiry about cover, authorisation and consultation costs."/>
  <div className="editorial-wrap py-12 lg:py-20 service-detail-grid">
   <article><p className="editorial-kicker">COVERAGE OPTIONS</p><h2>Planning your consultation</h2>
    <p>MedCares offers self-pay consultations and an enquiry pathway for patients using an HMO or private health plan. For individual and family policies, confirm the services covered and any approval requirements with your insurer. External insurer coverage depends on the policy and authorisation.</p>
    <ul className="guide-topics">
     <li><strong>Self-pay</strong> — Request an estimate for the consultation and ask which additional tests are charged separately.</li>
     <li><strong>HMO plans</strong> — Confirm network eligibility and any referral or authorisation requirements with your plan.</li>
     <li><strong>Private insurance</strong> — Keep your policy reference available when requesting an estimate.</li>
    </ul>
    <h2>Common questions</h2>
    <Accordion items={[
     {id:"approval",title:"Do I need approval?",content:<p>Some plans require authorisation before a visit. Ask your insurer to confirm the requirements for the specialty.</p>},
     {id:"cost",title:"How can I confirm costs?",content:<p>Ask for a consultation estimate and check your insurer’s contribution and any co-payment.</p>},
     {id:"details",title:"What should I have ready?",content:<p>Have the name of your insurer, plan reference and any referral letter available.</p>}
    ]}/>
   </article>
   <aside className="service-sidebar"><h2>Patient services</h2><p>For enquiries about cover, contact the Meridian Campus patient services desk.</p><Link href="/contact" className="editorial-link">Contact patient services →</Link></aside>
  </div>
 </>;
}

