import { Reveal } from "@/components/ui/Reveal";
import { JOURNEY } from "@/data/site";

/** Section 8: patient journey with sticky storytelling on large screens. */
export function Journey() {
  return (
    <section aria-labelledby="jr-h" className="bg-bg-alt py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="t-eyebrow text-accent-text">Patient journey</p>
          <h2 id="jr-h" className="t-h1 mt-3">Four simple steps</h2>
          <p className="t-lead mt-4 text-muted">A clear path from curiosity to conversation.</p>

        </div>
        <ol className="relative flex flex-col gap-10 border-l-2 border-line-strong pl-8">
          {JOURNEY.map((s, i) => (
            <Reveal as="li" key={s.title} variant="left" delay={i * 80} className="relative">
              <span className="absolute -left-[2.9rem] top-0 grid size-10 place-items-center rounded-full bg-accent font-bold text-on-accent shadow-soft" aria-hidden="true">{i + 1}</span>
              <h3 className="t-h2"><span className="sr-only">Step {i + 1}: </span>{s.title}</h3>
              <p className="t-body mt-2 max-w-lg text-muted">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

