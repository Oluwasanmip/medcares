import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FaqClient } from "@/components/pages/Faq";

export const metadata: Metadata = { title: "Frequently asked questions", description: "Answers about appointments, care services and the patient workspace." };

export default function Faq() {
  return (
    <>
      <PageHeader crumbs={[{ label: "FAQ" }]} eyebrow="FAQ" title="Questions, answered plainly" lead="Search the FAQ or try the guided assistant. Neither offers medical advice." />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16"><FaqClient /></div>
    </>
  );
}
