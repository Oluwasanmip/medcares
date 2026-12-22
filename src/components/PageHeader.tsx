import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ClinicalPhoto } from "@/components/ClinicalPhoto";

const covers: Record<string, string> = {
  "Specialties, explained clearly": "/images/care-heart.jpg",
  "Find the right professional": "/images/care-consult.jpg",
  "Request an appointment": "/images/hero-consultation.jpg",
  "Contact and enquiries": "/images/waiting-room.jpg",
  "Explore the area": "/images/corridor.jpg",
  "Reading that respects your time": "/images/insight-sleep.jpg",
  "Thoughtful care, centred on you.": "/images/care-consult.jpg",
};

export function PageHeader({ crumbs, eyebrow, title, lead, children }: {
  crumbs: { label: string; href?: string }[]; eyebrow: string; title: string; lead?: string; children?: ReactNode;
}) {
  const photo = covers[title];
  return <header className={`page-heading ${photo ? "with-photo" : ""}`}>
    <div className="editorial-wrap">
      <Breadcrumbs items={crumbs}/>
      <div className="page-heading-grid">
        <div><p className="editorial-kicker">{eyebrow}</p><h1>{title}</h1>
          {lead && <p className="page-heading-lead">{lead}</p>}{children}
        </div>
        {photo && <ClinicalPhoto src={photo} alt="Healthcare photograph" className="page-heading-photo"/>}
      </div>
    </div>
  </header>;
}

