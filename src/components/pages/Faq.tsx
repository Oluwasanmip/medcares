"use client";

import { Bot, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { FAQS, type Faq } from "@/data/faqs";

const CATS = ["All", ...Array.from(new Set(FAQS.map((f) => f.category)))];
/** Words that signal a personal health question: the assistant must not answer these. */
const HEALTH = /\b(symptom|pain|diagnos|treat|medicat|medicine|dose|dosage|prescri|sick|ill|fever|bleed|chest|breath|pregnan|cancer|diabet|infect|rash|emergency|suicid|overdose)/i;

export function answerFaq(question: string): { kind: "health" | "match" | "none"; faqs: Faq[] } {
  if (HEALTH.test(question)) return { kind: "health", faqs: [] };
  const tokens = question.toLowerCase().split(/\W+/).filter((t) => t.length > 2);
  const scored = FAQS.map((f) => ({ f, s: tokens.filter((t) => `${f.q} ${f.a}`.toLowerCase().includes(t)).length })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s);
  return scored.length ? { kind: "match", faqs: scored.slice(0, 2).map((x) => x.f) } : { kind: "none", faqs: [] };
}

function Assistant() {
  const [q, setQ] = useState("");
  const [res, setRes] = useState<ReturnType<typeof answerFaq> | null>(null);
  const ask = (text: string) => { setQ(text); setRes(answerFaq(text)); };
  return (
    <section aria-labelledby="asst-h" className="rounded-3xl border border-line bg-surface-raised p-5 shadow-soft sm:p-7">
      <h2 id="asst-h" className="t-h3 flex items-center gap-2"><Bot size={20} className="text-accent-text" aria-hidden="true" /> Guided FAQ assistant</h2>
      <p className="t-caption mt-1 text-muted">Answers questions about this website only, using the FAQ. It cannot diagnose, advise on treatment or replace a healthcare professional.</p>
      <div className="mt-4 flex flex-wrap gap-2">{["How do appointments work?", "What should I bring?", "How do I check my HMO cover?", "How do I find the clinic location?"].map((s) => <button key={s} type="button" onClick={() => ask(s)} className="faq-suggestion t-caption min-h-10 rounded-full border-2 border-line-strong px-3 font-semibold hover:bg-accent-soft">{s}</button>)}</div>
      <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); ask(q); }}>
        <label className="sr-only" htmlFor="asst-q">Ask about this website</label>
        <input id="asst-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask about this website" className="min-h-11 min-w-0 flex-1 rounded-full border-2 border-line-strong bg-surface px-4 text-fg" />
        <Button type="submit">Ask</Button>
      </form>
      <div aria-live="polite" className="mt-4">
        {res?.kind === "health" && <p className="rounded-xl border-2 border-danger p-4 text-fg"><strong>I can&rsquo;t help with health questions.</strong> This assistant cannot give medical advice. Please speak to a qualified healthcare professional. In an emergency, contact your local emergency services.</p>}
        {res?.kind === "none" && <p className="rounded-xl bg-accent-soft p-4">I couldn&rsquo;t find that in the FAQ. Try the search below, or the contact page.</p>}
        {res?.kind === "match" && res.faqs.map((f) => <div key={f.id} className="mb-2 rounded-xl bg-accent-soft p-4"><p className="font-semibold">{f.q}</p><p className="t-body mt-1">{f.a}</p></div>)}
      </div>
    </section>
  );
}

export function FaqClient() {
  const [q, setQ] = useState("");
  useEffect(() => { const v = new URLSearchParams(window.location.search).get("q"); if (v) setQ(v.slice(0, 120)); }, []);
  const [cat, setCat] = useState("All");
  const list = FAQS.filter((f) => (cat === "All" || f.category === cat) && `${f.q} ${f.a}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
      <div>
        <label className="faq-search flex min-h-12 min-w-0 items-center gap-3 rounded-full border-2 border-line-strong bg-surface px-4 focus-within:border-focus"><Search size={18} className="shrink-0 text-muted" aria-hidden="true" /><span className="sr-only">Search the FAQ</span><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions" className="min-w-0 flex-1 bg-transparent text-fg outline-none placeholder:text-muted" /></label>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="FAQ categories">{CATS.map((c) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`t-caption min-h-10 rounded-full border-2 px-4 font-semibold ${cat === c ? "border-accent bg-accent text-on-accent" : "border-line-strong text-fg hover:bg-accent-soft"}`}>{c}</button>)}</div>
        <p className="t-caption my-4 text-muted" aria-live="polite">{list.length} question{list.length === 1 ? "" : "s"}</p>
        {list.length ? <Accordion key={`${q}-${cat}`} items={list.map((f) => ({ id: f.id, title: f.q, content: <p>{f.a}</p> }))} defaultOpen={q && list.length ? list[0].id : undefined} /> : <p className="rounded-3xl border border-dashed border-line-strong p-8 text-center text-muted">No questions match. Try different words.</p>}
      </div>
      <Assistant />
    </div>
  );
}

