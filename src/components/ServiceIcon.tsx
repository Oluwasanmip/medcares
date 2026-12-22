import { Baby, Bone, Flower2, HeartPulse, Sparkles, Stethoscope } from "lucide-react";
import type { Service } from "@/data/services";

const MAP = { Stethoscope, HeartPulse, Baby, Sparkles, Flower2, Bone };
export function ServiceIcon({ name, size = 24, className = "" }: { name: Service["icon"]; size?: number; className?: string }) {
  const I = MAP[name];
  return <I size={size} className={className} aria-hidden="true" />;
}
