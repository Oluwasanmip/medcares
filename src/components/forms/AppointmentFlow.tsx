"use client";

import { Check, CheckCircle2 } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { DOCTORS } from "@/data/doctors";
import { SERVICES } from "@/data/services";
import { SLOT_TIMES } from "@/data/site";
import { track } from "@/lib/analytics";
import { EMPTY_DRAFT, STEPS, buildAppointmentMessage, nextDays, validateStep, type AppointmentDraft, type StepErrors } from "@/lib/appointment";

function Choice({ name, value, checked, onChange, title, sub, className = "" }: {
  name: string; value: string; checked: boolean; onChange: (v: string) => void; title: string; sub?: string; className?: string;
}) {
  return (
    <label className={`relative block ${className}`}>
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onChange(value)} className="peer sr-only" />
      <span className="flex h-full min-h-14 cursor-pointer flex-col justify-center rounded-2xl border-2 border-line-strong bg-surface px-4 py-3 text-fg transition-[border-color,background-color,transform] motion-safe:hover:-translate-y-0.5 peer-checked:border-accent peer-checked:bg-accent-soft peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus">
        <span className="font-semibold">{title}</span>
        {sub && <span className="t-caption text-muted">{sub}</span>}
      </span>
    </label>
  );
}

/** Six-step demonstration appointment REQUEST. Nothing is sent anywhere; a WhatsApp handoff is optional. */
export function AppointmentFlow({ initialService = "", initialDoctor = "any", compact = false }: { initialService?: string; initialDoctor?: string; compact?: boolean }) {
  const group = useId();
  const toast = useToast();
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<AppointmentDraft>({ ...EMPTY_DRAFT, service: initialService, doctor: initialDoctor });
  const [errors, setErrors] = useState<StepErrors>({});
  const [ack, setAck] = useState(false);
  const [ackErr, setAckErr] = useState("");
  const [done, setDone] = useState(false);
  const [days, setDays] = useState<ReturnType<typeof nextDays>>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);

  useEffect(() => { setDays(nextDays(14)); }, []);
  useEffect(() => { if (started.current) heading.current?.focus(); }, [step, done]);

  const set = <K extends keyof AppointmentDraft>(k: K, v: AppointmentDraft[K]) => {
    if (!started.current) { started.current = true; track("appointment_start"); }
    setDraft((d) => ({ ...d, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };
  const service = SERVICES.find((s) => s.slug === draft.service);
  const docs = DOCTORS.filter((d) => d.service === draft.service);
  const chosenDoc = DOCTORS.find((d) => d.slug === draft.doctor);
  const consults = (service?.consultTypes ?? []).filter((c) => !chosenDoc || chosenDoc.consult.includes(c));

  const next = () => {
    const e = validateStep(step, draft);
    setErrors(e);
    if (Object.keys(e).length) return;
    track("appointment_step_complete", { step: step + 1 });
    setStep((s) => s + 1);
  };
  const back = () => setStep((s) => Math.max(0, s - 1));
  const submit = () => {
    if (!ack) { setAckErr("Please confirm that you understand this is a demonstration."); return; }
    track("appointment_request_submit", { service: draft.service });
    setDone(true);
    toast("Demonstration request summary created. Nothing was sent to any provider.", "success");
  };
  const reset = () => { setDraft(EMPTY_DRAFT); setStep(0); setDone(false); setAck(false); started.current = false; };

  const err = (m?: string) => m && <p role="alert" className="t-caption mt-2 font-semibold text-danger">Error: {m}</p>;

  if (done) {
    return (
      <div className="rounded-3xl border border-line bg-surface-raised p-6 shadow-lift sm:p-10" aria-live="polite">
        <svg className="check-draw mb-4 size-14 text-accent-text" viewBox="0 0 56 56" fill="none" aria-hidden="true"><circle cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="2.5" /><path d="M16 29l8 8 16-17" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <h2 ref={heading} tabIndex={-1} className="t-h1 outline-none">Demonstration request summary</h2>
        <p className="t-lead mt-3 max-w-2xl text-muted"><strong className="text-fg">This was not sent and no appointment has been booked.</strong> MedCares is a portfolio demonstration with no real clinic behind it. Here is what a request would have contained:</p>
        <dl className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {[["Service", service?.name], ["Professional", chosenDoc ? `${chosenDoc.name} (illustrative)` : "No preference"], ["Consultation type", draft.consult], ["Preferred date and time", `${draft.date} at ${draft.time}`]].map(([k, v]) => (
            <div key={k}><dt className="t-caption text-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <WhatsAppButton context="appointment" message={buildAppointmentMessage(draft)} label="Open a WhatsApp enquiry" fallback="demo" variant="primary" />
          <Button variant="secondary" onClick={reset}>Start a new demonstration request</Button>
        </div>
        <p className="t-caption mt-4 max-w-xl text-muted">A WhatsApp enquiry (if configured) goes to the demonstration owner&rsquo;s own number, not to a hospital. Your name, contact details and notes are never included in the message.</p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-line bg-surface-raised p-5 shadow-lift sm:p-8">
      <div className="mb-6">
        <ol className="flex gap-1.5" aria-label="Progress">
          {STEPS.map((label, i) => (
            <li key={label} className="flex-1" aria-current={i === step ? "step" : undefined}>
              <div className={`h-1.5 rounded-full transition-colors duration-500 ${i <= step ? "bg-accent" : "bg-line"}`} />
              <span className={`t-caption mt-1.5 hidden sm:block ${i === step ? "font-semibold text-fg" : "text-muted"}`}>{label}</span>
            </li>
          ))}
        </ol>
        <p className="t-caption mt-2 text-muted sm:hidden">Step {step + 1} of {STEPS.length}: {STEPS[step]}</p>
      </div>

      <h2 ref={heading} tabIndex={-1} className={`${compact ? "t-h2" : "t-h1"} outline-none`}>
        {["Which service are you interested in?", "Choose a professional", "How would you like to be seen?", "Pick a preferred date and time", "Your contact details", "Review your request"][step]}
      </h2>
      <p className="t-caption mt-2 rounded-lg bg-accent-soft px-3 py-2 text-accent-text">Demonstration only: nothing is sent, no appointment is booked, and no medical information is collected.</p>

      <div className="mt-6 min-h-[16rem]">
        {step === 0 && (
          <fieldset><legend className="sr-only">Service</legend>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{SERVICES.map((s) => <Choice key={s.slug} name={`${group}-svc`} value={s.slug} checked={draft.service === s.slug} onChange={(v) => setDraft((d) => ({ ...d, service: v, doctor: "any", consult: "" }))} title={s.name} sub={s.tagline} />)}</div>
            {err(errors.service)}
          </fieldset>
        )}
        {step === 1 && (
          <fieldset><legend className="sr-only">Professional</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              <Choice name={`${group}-doc`} value="any" checked={draft.doctor === "any"} onChange={(v) => set("doctor", v)} title="No preference" sub="Any available illustrative professional" />
              {docs.map((d) => <Choice key={d.slug} name={`${group}-doc`} value={d.slug} checked={draft.doctor === d.slug} onChange={(v) => { set("doctor", v); set("consult", ""); }} title={d.name} sub={`${d.languages.join(", ")} · demo profile`} />)}
            </div>
            {err(errors.doctor)}
          </fieldset>
        )}
        {step === 2 && (
          <fieldset><legend className="sr-only">Consultation type</legend>
            <div className="grid gap-3 sm:grid-cols-2">{consults.map((c) => <Choice key={c} name={`${group}-type`} value={c} checked={draft.consult === c} onChange={(v) => set("consult", v)} title={c} sub={c.includes("concept") ? "Concept only in this demo" : "Illustrative"} />)}</div>
            {err(errors.consult)}
          </fieldset>
        )}
        {step === 3 && (
          <div className="flex flex-col gap-6">
            <fieldset><legend className="t-label mb-2">Preferred date</legend>
              {days.length === 0 ? <div className="skeleton h-40" aria-label="Loading dates" /> : (
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">{days.map((d) => (
                  <label key={d.iso} className="relative block"><input type="radio" name={`${group}-date`} value={d.iso} checked={draft.date === d.iso} onChange={() => set("date", d.iso)} className="peer sr-only" />
                    <span className="flex min-h-16 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-line-strong bg-surface text-fg peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus"><span className="t-caption">{d.weekday}</span><span className="font-semibold">{d.label}</span></span></label>
                ))}</div>)}
              {err(errors.date)}
            </fieldset>
            <fieldset><legend className="t-label mb-2">Preferred time <span className="font-normal text-muted">(illustrative, not real availability)</span></legend>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">{SLOT_TIMES.map((t) => (
                <label key={t} className="relative block"><input type="radio" name={`${group}-time`} value={t} checked={draft.time === t} onChange={() => set("time", t)} className="peer sr-only" />
                  <span className="flex min-h-12 cursor-pointer items-center justify-center rounded-xl border-2 border-line-strong bg-surface font-semibold text-fg peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus">{t}</span></label>
              ))}</div>
              {err(errors.time)}
            </fieldset>
          </div>
        )}
        {step === 4 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" value={draft.name} onChange={(e) => set("name", e.target.value)} error={errors.name} autoComplete="name" />
            <Field label="Email or phone number" value={draft.contact} onChange={(e) => set("contact", e.target.value)} error={errors.contact} autoComplete="email" hint="Used only to show your summary. Not sent anywhere." />
            <div className="sm:col-span-2"><Field label="Note (optional)" value={draft.note} onChange={(e) => set("note", e.target.value)} error={errors.note} hint="Please do not enter any medical information." maxLength={220} /></div>
          </div>
        )}
        {step === 5 && (
          <div>
            <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {[["Service", service?.name], ["Professional", chosenDoc ? `${chosenDoc.name} (illustrative)` : "No preference"], ["Type", draft.consult], ["When", `${draft.date} at ${draft.time}`], ["Name", draft.name], ["Contact", draft.contact]].map(([k, v]) => (
                <div key={k}><dt className="t-caption text-muted">{k}</dt><dd className="break-words font-semibold">{v}</dd></div>
              ))}
            </dl>
            <label className="mt-6 flex cursor-pointer items-start gap-3">
              <input type="checkbox" checked={ack} onChange={(e) => { setAck(e.target.checked); setAckErr(""); }} className="mt-1 size-5 accent-[var(--accent)]" aria-describedby={ackErr ? "ack-err" : undefined} />
              <span className="t-body">I understand this is a portfolio demonstration. No request is sent and no appointment is booked.</span>
            </label>
            {ackErr && <p id="ack-err" role="alert" className="t-caption mt-2 font-semibold text-danger">Error: {ackErr}</p>}
          </div>
        )}
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <Button variant="ghost" onClick={back} disabled={step === 0}>Back</Button>
        {step < 5 ? <Button onClick={next}>Continue</Button> : <Button onClick={submit}><Check size={18} aria-hidden="true" /> Create request summary</Button>}
      </div>
    </div>
  );
}
