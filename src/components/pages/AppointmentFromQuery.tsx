"use client";

import { useSearchParams } from "next/navigation";
import { AppointmentFlow } from "@/components/forms/AppointmentFlow";
import { DOCTORS } from "@/data/doctors";
import { SERVICES } from "@/data/services";

/** Reads ?service= and ?doctor= (validated against known slugs) to prefill the request. */
export function AppointmentFromQuery() {
  const p = useSearchParams();
  const svc = p.get("service") ?? "";
  const doc = p.get("doctor") ?? "any";
  const service = SERVICES.some((s) => s.slug === svc) ? svc : "";
  const doctor = DOCTORS.some((d) => d.slug === doc && d.service === service) ? doc : "any";
  return <AppointmentFlow initialService={service} initialDoctor={doctor} key={`${service}-${doctor}`} />;
}
