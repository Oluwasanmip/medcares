"use client";

import { Button } from "@/components/ui/Button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="atmosphere grid min-h-[60dvh] place-items-center px-4 py-20 text-center">
      <div className="max-w-xl">
        <p className="t-eyebrow text-accent-text">Something went wrong</p>
        <h1 className="t-hero mt-2">We could not load this page</h1>
        <p className="t-lead mt-4 text-muted">Please try again. If it keeps happening, return to the homepage.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Button onClick={reset}>Try again</Button><Button href="/" variant="secondary">Go home</Button></div>
      </div>
    </section>
  );
}
