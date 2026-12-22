import { notFound } from "next/navigation";
import { PORTAL_SECTIONS } from "@/components/portal/portal-data";
export function generateStaticParams(){return PORTAL_SECTIONS.filter(s=>s.key!=="overview").map(s=>({section:s.key}))}
export default async function PortalSection({params}:{params:Promise<{section:string}>}){
 const {section}=await params;
 if(!PORTAL_SECTIONS.some(s=>s.key===section&&s.key!=="overview")) notFound();
 return null;
}

