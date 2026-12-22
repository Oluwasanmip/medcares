import { PageHeader } from "@/components/PageHeader";

export function LegalPage({ title, crumb, intro, sections }: { title: string; crumb: string; intro: string; sections: { h: string; p: string }[] }) {
  return (
    <>
      <PageHeader crumbs={[{ label: crumb }]} eyebrow="Legal" title={title} lead={intro} />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">{sections.map((s) => <section key={s.h} className="mb-8"><h2 className="t-h2">{s.h}</h2><p className="t-body mt-2 text-muted">{s.p}</p></section>)}
        <p className="t-caption text-muted">This information describes the portfolio website. A hospital must review its own policies before launch.</p></div>
    </>
  );
}
