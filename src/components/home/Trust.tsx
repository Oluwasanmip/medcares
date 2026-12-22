import { Reveal } from "@/components/ui/Reveal";
import { TRUST } from "@/data/site";

/** Section 3: principles, expressed as a ruled editorial strip rather than cards. No invented statistics. */
export function Trust() {
  return (
    <section id="trust" aria-label="Our principles" className="border-b border-line bg-bg">
      <div className="mx-auto grid max-w-7xl gap-px px-4 py-10 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:py-14">
        {TRUST.map((t, i) => (
          <Reveal key={t.title} delay={i * 90} className="border-line py-5 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0">
            <p className="t-eyebrow text-accent-text">0{i + 1}</p>
            <h2 className="t-h3 mt-2">{t.title}</h2>
            <p className="t-body mt-2 text-muted">{t.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
