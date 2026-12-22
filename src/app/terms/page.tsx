import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
export const metadata: Metadata={title:"Terms of use"};
export default function Terms() {
 return <LegalPage title="Terms of use" crumb="Terms" intro="Please read this information before using the site." sections={[
  {h:"Health information",p:"The content is for general education. It does not provide a diagnosis or individual medical advice. Speak with a qualified healthcare professional about your circumstances."},
  {h:"Visit planning",p:"The planner helps organise questions and preferences. It does not confirm availability or book appointments. Confirm arrangements directly with your provider."},
  {h:"Urgent help",p:"For a medical emergency, contact local emergency services immediately."},
  {h:"Maps and external resources",p:"External resources are provided by their respective organisations. Confirm the location and details of any healthcare service directly before travelling."}
 ]}/>;
}
