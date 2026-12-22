import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
const items = [
  ["Before your visit", "Write down the questions you want to ask and check any preparation instructions with your provider.", "/faq"],
  ["Insurance enquiries", "Review the questions to ask your insurer about cover and authorisation.", "/insurance"],
  ["After your consultation", "Keep track of follow-up questions and discuss next steps with your clinician.", "/insights"],
];
export function Experiences() {
  return <section className="service-editorial" aria-labelledby="visit-guide"><div className="editorial-wrap">
    <div className="editorial-heading"><div><p className="editorial-kicker">PATIENT GUIDE</p><h2 id="visit-guide">Plan your visit.</h2></div></div>
    <div className="pathway-grid">{items.map(([title,text,href])=><Link className="guide-item" key={href} href={href}><strong>{title}</strong><p>{text}</p><span>Read more <ArrowUpRight size={16}/></span></Link>)}</div>
  </div></section>;
}
