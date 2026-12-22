import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CareTeamDirectory } from "@/components/pages/CareTeamDirectory";
export const metadata:Metadata={title:"Care team",description:"Explore MedCares clinicians by specialty and language."};
export default function Doctors() {
 return <>
  <PageHeader crumbs={[{label:"Care team"}]} eyebrow="Our clinicians" title="Meet the care team" lead="Explore clinician profiles, clinical interests and consultation languages at Meridian Campus."/>
  <div className="editorial-wrap py-12 lg:py-20"><CareTeamDirectory/></div>
 </>;
}
