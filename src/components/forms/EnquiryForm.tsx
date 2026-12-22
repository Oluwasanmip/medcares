"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { track } from "@/lib/analytics";
import type { WhatsAppContext } from "@/lib/whatsapp";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s().-]{7,20}$/;

export function validateEnquiry(v: { name: string; contact: string; message: string; ack: boolean }) {
  const e: Record<string, string> = {};
  if (v.name.trim().length < 2) e.name = "Enter your name (at least 2 characters).";
  const c = v.contact.trim();
  if (!c) e.contact = "Enter an email address or phone number.";
  else if (!EMAIL.test(c) && !PHONE.test(c)) e.contact = "Enter a valid email address or phone number.";
  if (v.message.trim().length < 10) e.message = "Write a short message (at least 10 characters).";
  if (v.message.length > 500) e.message = "Keep your message under 500 characters.";
  if (!v.ack) e.ack = "Confirm that you understand this summary will not be sent.";
  return e;
}

/** Shared contact / HMO enquiry form. Validates locally and shows a transparent "not sent" state. */
export function EnquiryForm({ kind }: { kind: "contact" | "hmo" }) {
  const toast = useToast();
  const [v, setV] = useState({ name: "", contact: "", topic: kind === "hmo" ? "Individual plan" : "General enquiry", message: "", ack: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const topics = kind === "hmo" ? ["Individual plan", "Family plan", "Corporate scheme", "Not sure yet"] : ["General enquiry", "Appointments", "Feedback", "Partnerships"];
  const ctx: WhatsAppContext = kind === "hmo" ? "hmo" : "general";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateEnquiry(v);
    setErrors(errs);
    if (Object.keys(errs).length) { document.getElementById("enquiry-form")?.querySelector<HTMLElement>("[aria-invalid='true'], #ack")?.focus(); return; }
    track(kind === "hmo" ? "hmo_enquiry" : "contact_submit");
    setDone(true);
    toast("Enquiry summary created. Nothing was sent.", "success");
  };

  if (done) {
    return (
      <div className="enquiry-summary rounded-3xl border border-line bg-surface-raised p-5 shadow-soft sm:p-8" aria-live="polite">
        <h3 className="t-h2">Enquiry summary</h3>
        <p className="t-body mt-3 text-muted"><strong className="text-fg">Nothing was sent.</strong> This summary is available in your browser only.</p>
        <p className="t-body mt-3 rounded-xl bg-accent-soft p-4"><span className="font-semibold">{v.topic}:</span> {v.message}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button variant="primary" onClick={async()=>{try{await navigator.clipboard.writeText(v.topic+"\n"+v.message);toast("Enquiry copied.","success")}catch{toast("Copy is unavailable in this browser.","info")}}}>Copy enquiry</Button>
          <Button variant="secondary" onClick={() => { setDone(false); setV({ ...v, message: "", ack: false }); }}>Write another</Button>
        </div>
      </div>
    );
  }
  return (
    <form id="enquiry-form" onSubmit={submit} noValidate className="enquiry-form grid gap-5 rounded-3xl border border-line bg-surface-raised p-4 shadow-soft sm:grid-cols-2 sm:p-8">
      <Field label="Full name" value={v.name} error={errors.name} autoComplete="name" onChange={(e) => setV({ ...v, name: e.target.value })} />
      <Field label="Email or phone number" value={v.contact} error={errors.contact} autoComplete="email" onChange={(e) => setV({ ...v, contact: e.target.value })} />
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor={`${kind}-topic`} className="t-label">{kind === "hmo" ? "Type of plan" : "Topic"}</label>
        <select id={`${kind}-topic`} value={v.topic} onChange={(e) => setV({ ...v, topic: e.target.value })} className="min-h-11 rounded-xl border-2 border-line-strong bg-surface px-4 text-fg">{topics.map((t) => <option key={t}>{t}</option>)}</select>
      </div>
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor={`${kind}-msg`} className="t-label">Message</label>
        <textarea id={`${kind}-msg`} rows={4} maxLength={500} value={v.message} aria-invalid={errors.message ? true : undefined} aria-describedby={`${kind}-msg-h`} onChange={(e) => setV({ ...v, message: e.target.value })}
          className={`rounded-xl border-2 bg-surface px-4 py-3 text-fg ${errors.message ? "border-danger" : "border-line-strong"}`} />
        <p id={`${kind}-msg-h`} className={`t-caption ${errors.message ? "font-semibold text-danger" : "text-muted"}`}>{errors.message ? `Error: ${errors.message}` : "Please do not include medical or sensitive information."}</p>
      </div>
      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3"><input id="ack" type="checkbox" checked={v.ack} onChange={(e) => setV({ ...v, ack: e.target.checked })} className="mt-1 size-5 accent-[var(--accent)]" aria-invalid={errors.ack ? true : undefined} /><span className="t-body">I understand this summary stays in my browser and is not sent.</span></label>
        {errors.ack && <p role="alert" className="t-caption mt-2 font-semibold text-danger">Error: {errors.ack}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2"><Button type="submit">Create enquiry summary</Button><WhatsAppButton context={ctx} /></div>
    </form>
  );
}
