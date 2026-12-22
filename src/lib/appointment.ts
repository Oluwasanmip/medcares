import { SERVICES } from "@/data/services";
import { DOCTORS } from "@/data/doctors";

export interface AppointmentDraft {
  service: string; doctor: string; consult: string; date: string; time: string; name: string; contact: string; note: string;
}
export const EMPTY_DRAFT: AppointmentDraft = { service: "", doctor: "any", consult: "", date: "", time: "", name: "", contact: "", note: "" };

export const STEPS = ["Service", "Professional", "Type", "Date and time", "Your details", "Review"] as const;
export type StepErrors = Partial<Record<keyof AppointmentDraft, string>>;

const todayISO = (now = new Date()) => `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s().-]{7,20}$/;

/** Validates one step; returns field errors (empty object = valid). */
export function validateStep(step: number, d: AppointmentDraft, now = new Date()): StepErrors {
  const e: StepErrors = {};
  if (step === 0 && !SERVICES.some((s) => s.slug === d.service)) e.service = "Choose a service to continue.";
  if (step === 1 && d.doctor !== "any" && !DOCTORS.some((x) => x.slug === d.doctor && x.service === d.service)) e.doctor = "Choose a professional or select no preference.";
  if (step === 2 && !d.consult) e.consult = "Choose a consultation type.";
  if (step === 3) {
    if (!d.date) e.date = "Choose a preferred date.";
    else if (d.date < todayISO(now)) e.date = "Choose a date that is today or later.";
    if (!d.time) e.time = "Choose a preferred time.";
  }
  if (step === 4) {
    if (d.name.trim().length < 2) e.name = "Enter your name (at least 2 characters).";
    const c = d.contact.trim();
    if (!c) e.contact = "Enter an email address or phone number.";
    else if (!EMAIL.test(c) && !PHONE.test(c)) e.contact = "Enter a valid email address or phone number.";
    if (d.note.length > 200) e.note = "Keep notes under 200 characters.";
  }
  return e;
}

/** WhatsApp message: deliberately excludes contact details and any health information. */
export function buildAppointmentMessage(d: AppointmentDraft): string {
  const svc = SERVICES.find((s) => s.slug === d.service)?.name ?? "a service";
  const doc = d.doctor === "any" ? "no preference of professional" : DOCTORS.find((x) => x.slug === d.doctor)?.name ?? "a professional";
  return `Hello MedCares, I would like to enquire about ${svc} (${d.consult || "consultation type to be confirmed"}), with ${doc}, around ${d.date || "a date to be agreed"} ${d.time || ""}. (MedCares is a portfolio demonstration, not a real healthcare provider.)`.replace(/\s+/g, " ").trim();
}

export function nextDays(count = 14, now = new Date()): { iso: string; label: string; weekday: string }[] {
  const out = [];
  for (let i = 0; i < count; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    out.push({ iso: todayISO(d), label: d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }), weekday: d.toLocaleDateString("en-GB", { weekday: "short" }) });
  }
  return out;
}
