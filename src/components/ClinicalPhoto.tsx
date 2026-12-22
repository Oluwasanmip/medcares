import Image from "next/image";
import { DOCTORS } from "@/data/doctors";
import { SERVICES } from "@/data/services";

const portraits = [1, 2, 3, 4, 5, 7, 6, 8];
const scenes = ["care-consult", "care-heart", "care-child", "care-consult", "care-physio", "waiting-room", "corridor"];

export function portraitPath(slug?: string) {
  const index = DOCTORS.findIndex(d => d.slug === slug);
  return index < 0 ? null : "/images/portrait-" + portraits[index] + ".jpg";
}

export function servicePhoto(slug: string) {
  const index = SERVICES.findIndex(s => s.slug === slug);
  if (slug === "cardiology") return "/images/care-heart.jpg";
  if (slug === "paediatrics") return "/images/care-child.jpg";
  if (slug === "physiotherapy" || slug === "orthopaedics") return "/images/care-physio.jpg";
  return "/images/" + scenes[Math.max(0, index) % scenes.length] + ".jpg";
}

export function ClinicalPhoto({ src, alt = "Healthcare photograph", className = "" }: { src: string; alt?: string; className?: string }) {
  return <span className={`relative block overflow-hidden bg-surface ${className}`}>
    <Image src={src} alt={alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
  </span>;
}

export function articlePhoto(slug: string) {
  if (slug.includes("sleep")) return "/images/insight-sleep.jpg";
  if (slug.includes("heart")) return "/images/care-heart.jpg";
  if (slug.includes("child")) return "/images/care-child.jpg";
  if (slug.includes("active")) return "/images/insight-movement.jpg";
  if (slug.includes("sun")) return "/images/insight-food.jpg";
  return "/images/care-consult.jpg";
}
