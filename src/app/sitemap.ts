import type { MetadataRoute } from "next";
import { ARTICLES } from "@/data/articles";
import { DOCTORS } from "@/data/doctors";
import { SERVICES } from "@/data/services";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const fixed = ["", "/about", "/services", "/doctors", "/appointment", "/portal", "/insights", "/insurance", "/contact", "/faq", "/privacy", "/terms", "/accessibility"];
  return [
    ...fixed.map((p) => ({ url: `${base}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...SERVICES.map((s) => ({ url: `${base}/services/${s.slug}`, priority: 0.6 })),
    ...DOCTORS.map((d) => ({ url: `${base}/doctors/${d.slug}`, priority: 0.5 })),
    ...ARTICLES.map((a) => ({ url: `${base}/insights/${a.slug}`, priority: 0.5 })),
  ];
}
