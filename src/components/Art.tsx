import Image from "next/image";
import { ClinicalPhoto, portraitPath } from "@/components/ClinicalPhoto";
import { PHOTOS } from "@/data/images";

export function Portrait({slug,className=""}:{slug?:string;tone?:number;className?:string}) {
 const configured=slug?PHOTOS["doctor-"+slug]:undefined;
 if(configured?.src)return <span className={"relative block overflow-hidden "+className}><Image src={configured.src} alt={configured.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover"/></span>;
 const src=portraitPath(slug);
 return src ? <ClinicalPhoto src={src} alt="Clinician profile photograph" className={className}/> : null;
}

