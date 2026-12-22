import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ClinicalPhoto, articlePhoto } from "@/components/ClinicalPhoto";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ARTICLES, ARTICLE_CATEGORIES } from "@/data/articles";

/** Section 13: editorial insights. */
export function InsightsSection() {
  const [feature, ...rest] = ARTICLES;
  return (
    <section aria-labelledby="in-h" className="bg-bg-alt py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="t-eyebrow text-accent-text">Health insights</p><h2 id="in-h" className="t-h1 mt-3">Reading that respects your time</h2></div>
          <Button href="/insights" variant="secondary">All articles <ArrowRight size={16} aria-hidden="true" /></Button>
        </div>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Categories">
          {ARTICLE_CATEGORIES.filter((c) => c !== "All").map((c) => <li key={c}><Link href={`/insights?cat=${c}`} className="t-caption inline-flex min-h-9 items-center rounded-full border border-line-strong px-3 text-fg no-underline hover:bg-accent-soft">{c}</Link></li>)}
        </ul>
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <Link href={`/insights/${feature.slug}`} className="group relative block h-full min-h-[22rem] overflow-hidden rounded-3xl border border-line no-underline">
              <ClinicalPhoto src={articlePhoto(feature.slug)} alt="Illustrative heart health consultation" className="absolute inset-0 size-full" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-6 pt-24 text-white"><span className="t-eyebrow">Featured · {feature.category}</span><span className="t-h2 mt-2 block">{feature.title}</span><span className="t-caption mt-2 block opacity-90">{feature.readMinutes} min read</span></span>
            </Link>
          </Reveal>
          <ul className="flex flex-col gap-4">
            {rest.slice(0, 3).map((a, i) => (
              <Reveal as="li" key={a.slug} delay={i * 90}>
                <Link href={`/insights/${a.slug}`} className="block rounded-2xl border border-line bg-surface p-5 no-underline transition-shadow hover:shadow-soft">
                  <span className="t-eyebrow text-accent-text">{a.category}</span><span className="t-h3 mt-1 block text-fg">{a.title}</span><span className="t-caption mt-1 block text-muted">{a.readMinutes} min read</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}



