"use client";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, ClipboardList, MessageCircle } from "lucide-react";

const steps = [
  { title: "Explore your options", text: "Browse specialties and learn what a consultation may involve.", href: "/services", Icon: ClipboardList },
  { title: "Find a professional", text: "Explore profiles, languages and consultation options.", href: "/doctors", Icon: MessageCircle },
  { title: "Plan your visit", text: "Review the steps in an appointment request.", href: "/appointment", Icon: CalendarDays },
];
export function Innovation() {
  return <section className="care-pathway" aria-labelledby="pathway-h">
    <div className="editorial-wrap">
      <p className="editorial-kicker">YOUR CARE JOURNEY</p>
      <h2 id="pathway-h">A clear path to care.</h2>
      <div className="pathway-grid">{steps.map(({ title, text, href, Icon }, i) =>
        <Link key={href} href={href} className="pathway-step">
          <span className="pathway-index">0{i + 1} <Icon size={21} aria-hidden/></span>
          <strong>{title}</strong><span>{text}</span><ArrowUpRight size={19} aria-hidden/>
        </Link>
      )}</div>
    </div>
  </section>;
}
