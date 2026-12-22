import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
export const metadata: Metadata = { title: "Accessibility statement" };
export default function A11y() {
  return <LegalPage title="Accessibility statement" crumb="Accessibility" intro="Our aim is WCAG 2.2 AA. Here is what is in place and what has not yet been verified." sections={[
    { h: "What is in place", p: "Semantic structure, keyboard navigation, visible focus, labelled forms with clear errors, reduced-motion support, a skip link and automated colour-contrast checks across all 12 theme combinations." },
    { h: "Not yet verified", p: "Screen-reader testing and real-device testing are still to be completed. We do not claim full conformance." },
    { h: "Feedback", p: "Accessibility feedback can be prepared through the contact page. The enquiry tool currently creates a local summary." },
  ]} />;
}
