import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { BookingRequest } from "@/components/BookingRequest";
export const metadata:Metadata={title:"Request an appointment",description:"Choose a specialty, clinician and preferred consultation date."};
export default async function Appointment({searchParams}:{searchParams:Promise<{service?:string;doctor?:string}>}) {
 const q=await searchParams;
 return <>
  <PageHeader crumbs={[{label:"Appointments"}]} eyebrow="Patient appointments" title="Request a consultation" lead="Choose an area of care and your preferred date. Review your preferences before creating a request summary."/>
  <div className="editorial-wrap py-12 lg:py-20"><BookingRequest initialService={q.service} initialDoctor={q.doctor}/></div>
 </>;
}
