import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ClinicalPhoto } from "@/components/ClinicalPhoto";
export function AppointmentSection() {
 return <section id="appointment" className="care-philosophy" aria-labelledby="ap-h"><div className="editorial-wrap philosophy-grid">
  <ClinicalPhoto src="/images/hero-consultation.jpg" alt="Healthcare consultation" className="philosophy-photo"/>
  <div><p className="editorial-kicker">VISIT PLANNING</p><h2 id="ap-h" className="t-hero">Request a consultation.</h2>
   <p className="t-lead mt-4 text-muted">Choose a specialty and clinician, then review your preferred date and consultation format.</p>
   <Link href="/appointment" className="editorial-link">Request an appointment <ArrowUpRight size={18}/></Link>
  </div>
 </div></section>;
}

