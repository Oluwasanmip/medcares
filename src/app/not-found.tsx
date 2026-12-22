import { Emblem } from "@/components/Emblem";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="atmosphere grid min-h-[70dvh] place-items-center px-4 py-20 text-center">
      <div className="max-w-xl">
        <span className="float-slow inline-block text-accent-text"><Emblem size={64} /></span>
        <p className="t-eyebrow mt-4 text-accent-text">Error 404</p>
        <h1 className="t-hero mt-2">This page could not be found</h1>
        <p className="t-lead mt-4 text-muted">The page may have moved or never existed. Try one of these instead.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Button href="/">Go home</Button><Button href="/services" variant="secondary">Browse services</Button><Button href="/doctors" variant="ghost">Find a doctor</Button></div>
      </div>
    </section>
  );
}
