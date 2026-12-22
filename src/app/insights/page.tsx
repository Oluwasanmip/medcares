import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ArticleDirectory } from "@/components/pages/Directories";

export const metadata: Metadata = { title: "Health insights", description: "Health education articles and consultation preparation." };

export default function Insights() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Health Insights" }]} eyebrow="Health insights" title="Reading that respects your time" lead="Educational reading for discussion with your healthcare professional. Content has not been clinically reviewed." />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16"><ArticleDirectory /></div>
    </>
  );
}
