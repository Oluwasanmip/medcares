import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ServicesDirectory } from "@/components/pages/Directories";

export const metadata: Metadata = { title: "Medical services", description: "Explore specialty guides and consultation preparation." };

export default function Services() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Services" }]} eyebrow="Services" title="Specialties, explained clearly" lead="Explore the focus of each specialty, common discussion topics and how to prepare for a consultation." />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16"><ServicesDirectory /></div>
    </>
  );
}

