import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function Hmo() {
  return <section className="service-editorial" aria-labelledby="hmo-h"><div className="editorial-wrap contact-grid">
    <div><p className="editorial-kicker">INSURANCE AND HMO</p><h2 id="hmo-h" className="t-hero">Understand your cover.</h2>
      <p className="t-lead mt-4 text-muted">Coverage varies by plan. Review your policy and confirm eligibility, authorisation and any out-of-pocket costs with your insurer before a visit.</p>
      <Link href="/insurance" className="editorial-link">Insurance information <ArrowUpRight size={18}/></Link></div>
    <div className="philosophy-points">
      {[["01","Check your plan","Review the services included in your policy."],["02","Confirm authorisation","Ask your insurer whether a referral or approval is required."],["03","Prepare questions","Confirm any costs and documentation before booking."]].map(([n,t,p])=><div key={n}><strong>{n} · {t}</strong><span>{p}</span></div>)}
    </div>
  </div></section>;
}
