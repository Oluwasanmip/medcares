import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ClinicalPhoto } from "@/components/ClinicalPhoto";

export function Philosophy() {
  return <section className="care-philosophy" aria-labelledby="phil-h">
    <div className="editorial-wrap philosophy-grid">
      <ClinicalPhoto src="/images/care-consult.jpg" alt="Healthcare professional seated at a consultation desk" className="philosophy-photo"/>
      <div>
        <p className="editorial-kicker">THE MEDCARES APPROACH</p>
        <h2 id="phil-h">Care built around the conversation.</h2>
        <p>Good care begins with time to listen. Explore a service, understand your options and prepare for a more informed conversation with your healthcare professional.</p>
        <div className="philosophy-points">
          <div><strong>Clear information</strong><span>Understand the focus of each specialty before you visit.</span></div>
          <div><strong>Connected care</strong><span>Explore related services and plan your next step.</span></div>
        </div>
        <Link href="/about" className="editorial-link">About MedCares <ArrowUpRight size={18}/></Link>
      </div>
    </div>
  </section>;
}
