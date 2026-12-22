import type { ComponentPropsWithoutRef } from "react";

type Variant = "flat" | "raised" | "glass";
const variants: Record<Variant, string> = {
  flat: "bg-surface border border-line",
  raised: "bg-surface-raised border border-line shadow-lift",
  glass: "glass shadow-soft",
};

export function Card({ variant = "flat", className = "", ...rest }: { variant?: Variant } & ComponentPropsWithoutRef<"div">) {
  return <div className={`rounded-2xl p-6 ${variants[variant]} ${className}`} {...rest} />;
}
