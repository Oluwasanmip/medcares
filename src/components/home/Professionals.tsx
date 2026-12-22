import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ClinicalPhoto, portraitPath } from "@/components/ClinicalPhoto";
import { DOCTORS } from "@/data/doctors";
export function Professionals() {
 return <section className="professional-section" aria-labelledby="pro-h"><div className="editorial-wrap">
  <div className="editorial-heading"><div><p className="editorial-kicker">OUR CLINICIANS</p><h2 id="pro-h">Meet the care team.</h2></div>
   <Link href="/doctors" className="editorial-link">View all clinicians <ArrowUpRight size={18}/></Link></div>
  <div className="professional-grid">{DOCTORS.slice(0,4).map(d=><Link key={d.slug} href={"/doctors/"+d.slug} className="professional-link">
   <ClinicalPhoto src={portraitPath(d.slug)!} alt="Stock healthcare portrait" className="professional-photo"/>
   <span className="professional-name"><strong>{d.name}</strong><ArrowUpRight size={20}/></span><span>{d.title}</span>
  </Link>)}</div>
 </div></section>;
}
