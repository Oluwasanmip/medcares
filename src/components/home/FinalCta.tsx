import Link from "next/link";
import { Button } from "@/components/ui/Button";
export function FinalCta() {
 return <section className="care-pathway"><div className="editorial-wrap">
  <p className="editorial-kicker">NEXT STEPS</p><h2>Plan your next consultation.</h2>
  <p className="t-lead mt-4 max-w-2xl">Explore a specialty and prepare the questions you want to discuss with your healthcare provider.</p>
  <div className="mt-8 flex flex-wrap gap-4"><Button href="/appointment">Plan a visit</Button><Link className="editorial-link" href="/services">Explore specialties →</Link></div>
 </div></section>;
}
