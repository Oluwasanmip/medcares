import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { ClinicalPhoto } from "@/components/ClinicalPhoto";
export function ContactSection() {
  return <section className="care-philosophy" aria-labelledby="ct-h">
    <div className="editorial-wrap philosophy-grid">
      <div><p className="editorial-kicker">CONTACT AND LOCATIONS</p><h2 id="ct-h" className="t-hero">Plan your visit.</h2>
        <p className="t-lead mt-4 text-muted">Explore the area map, review appointment information and find answers to common questions before your visit.</p>
        <div className="philosophy-points">
          <div><strong><MapPin size={17} className="inline"/> Directions</strong><Link href="/locations">Open interactive map ↗</Link></div>
          <div><strong>Patient support</strong><Link href="/contact">Contact and enquiries ↗</Link></div>
        </div>
        <Link href="/appointment" className="editorial-link">Request an appointment <ArrowUpRight size={18}/></Link>
      </div>
      <ClinicalPhoto src="/images/waiting-room.jpg" alt="Illustrative bright healthcare waiting area" className="philosophy-photo"/>
    </div>
  </section>;
}
