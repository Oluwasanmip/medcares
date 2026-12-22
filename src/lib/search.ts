import { ARTICLES } from "@/data/articles";
import { DOCTORS } from "@/data/doctors";
import { FAQS } from "@/data/faqs";
import { SERVICES } from "@/data/services";

export type SearchKind = "Page" | "Service" | "Doctor" | "Article" | "FAQ";
export interface SearchItem { id: string; kind: SearchKind; title: string; sub: string; href: string; haystack: string }

const PAGES: [string, string, string][] = [
  ["Home", "/", "homepage start"], ["About MedCares", "/about", "about brand philosophy"],
  ["Services", "/services", "specialties directory"], ["Care Team", "/doctors", "specialty finder clinicians"],
  ["Visit Planner", "/appointment", "plan consultation appointment"], ["Patient Portal", "/portal", "portal patient access"],
  ["Health Insights", "/insights", "articles blog"], ["Insurance and HMO", "/insurance", "insurance hmo enquiry"],
  ["Contact", "/contact", "contact locations whatsapp"], ["FAQ", "/faq", "questions answers help"],
  ["Locations", "/locations", "map directions"],
  ["Privacy", "/privacy", "privacy data"], ["Terms", "/terms", "terms legal"], ["Accessibility statement", "/accessibility", "accessibility wcag"],
];

export const SEARCH_INDEX: SearchItem[] = [
  ...PAGES.map(([title, href, kw]) => ({ id: `p:${href}`, kind: "Page" as const, title, sub: "Page", href, haystack: `${title} ${kw}`.toLowerCase() })),
  ...SERVICES.map((s) => ({ id: `s:${s.slug}`, kind: "Service" as const, title: s.name, sub: s.tagline, href: `/services/${s.slug}`, haystack: `${s.name} ${s.summary} ${s.tagline}`.toLowerCase() })),
  ...DOCTORS.map((d) => ({ id: `d:${d.slug}`, kind: "Doctor" as const, title: d.name, sub: d.title, href: `/doctors/${d.slug}`, haystack: `${d.name} ${d.title} ${d.languages.join(" ")} ${d.interests.join(" ")}`.toLowerCase() })),
  ...ARTICLES.map((a) => ({ id: `a:${a.slug}`, kind: "Article" as const, title: a.title, sub: `${a.category} - ${a.readMinutes} min read`, href: `/insights/${a.slug}`, haystack: `${a.title} ${a.excerpt} ${a.category}`.toLowerCase() })),
  ...FAQS.map((f) => ({ id: `f:${f.id}`, kind: "FAQ" as const, title: f.q, sub: f.category, href: `/faq?q=${encodeURIComponent(f.q)}`, haystack: `${f.q} ${f.a}`.toLowerCase() })),
];

/** Token-based scoring: every query token must match; title hits and prefix hits score higher. */
export function search(query: string, limit = 12, index: SearchItem[] = SEARCH_INDEX): SearchItem[] {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!tokens.length) return [];
  const scored: { item: SearchItem; score: number }[] = [];
  for (const item of index) {
    let score = 0;
    let ok = true;
    const title = item.title.toLowerCase();
    for (const t of tokens) {
      if (!item.haystack.includes(t)) { ok = false; break; }
      score += 1;
      if (title.includes(t)) score += 3;
      if (title.startsWith(t)) score += 2;
    }
    if (ok) scored.push({ item, score });
  }
  return scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title)).slice(0, limit).map((s) => s.item);
}

