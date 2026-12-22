import Link from "next/link";
import { DeveloperCredit } from "@/components/DeveloperCredit";
import { Emblem } from "@/components/Emblem";
import { SERVICES } from "@/data/services";
import { BackToTop } from "./BackToTop";

export function Footer() {
  const heading = "t-eyebrow mb-3 text-accent-text";
  const link = "block py-1 text-muted no-underline hover:text-fg";
  return <footer className="scope-dark relative bg-bg pb-20 pt-16 text-fg lg:pb-10">
    <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
      <div><p className="inline-flex items-center gap-2 font-display text-3xl"><Emblem size={32}/> MedCares</p>
        <p className="t-body mt-4 max-w-sm text-muted">Thoughtful healthcare. Clear information. A more personal approach to exploring care.</p>
      </div>
      <nav aria-label="Specialties"><p className={heading}>Specialties</p>{SERVICES.slice(0, 7).map(s=><Link key={s.slug} className={link} href={"/services/"+s.slug}>{s.name}</Link>)}<Link className={link} href="/services">All services →</Link></nav>
      <nav aria-label="Explore"><p className={heading}>Explore</p>{[["/about","About MedCares"],["/doctors","Find a Doctor"],["/appointment","Appointments"],["/insights","Health Insights"],["/insurance","Insurance and HMO"],["/portal","Patient portal"],["/faq","FAQ"]].map(([href,label])=><Link key={href} className={link} href={href}>{label}</Link>)}</nav>
      <nav aria-label="Patient support"><p className={heading}>Patient support</p>{[["/contact","Contact and enquiries"],["/locations","Locations and directions"],["/accessibility","Accessibility"],["/privacy","Privacy"],["/terms","Terms"]].map(([href,label])=><Link key={href} className={link} href={href}>{label}</Link>)}</nav>
    </div>
    <div className="relative mx-auto mt-12 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-line px-4 pt-6 sm:px-6">
      <p className="t-caption text-muted">© 2026 MedCares Hospital · Portfolio project. Hospital details and profiles are invented. No hospital services are connected.</p><DeveloperCredit/><BackToTop/>
    </div>
  </footer>;
}


