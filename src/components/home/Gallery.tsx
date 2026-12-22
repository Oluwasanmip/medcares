"use client";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { ModalDialog } from "@/components/ui/ModalDialog";

const spaces = [
  { title: "A welcoming waiting space", src: "/images/waiting-room.jpg", alt: "Bright hospital waiting room with upholstered seating", credit: "Los Muertos Crew" },
  { title: "Clear circulation", src: "/images/corridor.jpg", alt: "Daylit hospital corridor with doors and handrails", credit: "Burçak Çubukçu" },
];

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? null : spaces[open];
  return (
    <section aria-labelledby="gal-h" className="bg-bg-alt py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="t-eyebrow text-accent-text">Healthcare environments</p>
        <h2 id="gal-h" className="t-h1 mt-3 max-w-2xl">Spaces designed to put you at ease</h2>
        <p className="t-body mt-3 max-w-2xl text-muted">Explore examples of healthcare spaces. Confirm your own clinic location before travelling.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-[1.3fr_1fr]">
          {spaces.map((space, i) => (
            <button key={space.src} type="button" onClick={() => setOpen(i)} className="group text-left">
              <span className="relative block aspect-[16/10] overflow-hidden bg-surface">
                <Image src={space.src} alt={space.alt} fill sizes="(max-width: 768px) 100vw, 55vw" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
              </span>
              <span className="mt-3 block font-semibold">{space.title} ↗</span>
              <span className="t-caption text-muted">Photography · {space.credit} / Pexels</span>
            </button>
          ))}
        </div>
      </div>
      <ModalDialog open={open !== null} onClose={() => setOpen(null)} label="Facilities gallery">
        {current && <div className="w-full max-w-4xl bg-surface p-4 text-fg">
          <div className="relative aspect-[16/10]"><Image src={current.src} alt={current.alt} fill sizes="90vw" className="object-contain" /></div>
          <p className="mt-3 font-semibold">{current.title}</p>
          <p className="t-caption text-muted">Photography · {current.credit} / Pexels</p>
          <div className="mt-4 flex gap-3">
            <button aria-label="Previous image" onClick={() => setOpen(((open ?? 0) + spaces.length - 1) % spaces.length)} className="grid size-11 place-items-center border border-line-strong"><ChevronLeft /></button>
            <button aria-label="Next image" onClick={() => setOpen(((open ?? 0) + 1) % spaces.length)} className="grid size-11 place-items-center border border-line-strong"><ChevronRight /></button>
            <button onClick={() => setOpen(null)} className="px-4">Close</button>
          </div>
        </div>}
      </ModalDialog>
    </section>
  );
}

