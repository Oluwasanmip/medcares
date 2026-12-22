import { describe, expect, it } from "vitest";
import { search } from "@/lib/search";
import { sanitizeProps } from "@/lib/analytics";
import { EMPTY_DRAFT, buildAppointmentMessage, nextDays, validateStep } from "@/lib/appointment";
import { DOCTORS } from "@/data/doctors";
import { SERVICES } from "@/data/services";
import { ARTICLES } from "@/data/articles";

describe("search", () => {
  it("finds doctors, services, articles and FAQs", () => {
    expect(search("cardio").some((r) => r.kind === "Service" && r.href === "/services/cardiology")).toBe(true);
    expect(search("paediatrics").some(r => r.href === "/services/paediatrics")).toBe(true);
    expect(search("sleep").some((r) => r.kind === "Article")).toBe(true);
    expect(search("HMO cover").some((r) => r.kind === "FAQ")).toBe(true);
  });
  it("returns nothing for empty or unmatched queries", () => {
    expect(search("")).toEqual([]);
    expect(search("zzzzqqq")).toEqual([]);
  });
});

describe("analytics sanitising", () => {
  it("drops personal or unknown properties", () => {
    expect(sanitizeProps({ slug: "cardiology", name: "Ada", email: "a@b.co", condition: "x", step: 2 })).toEqual({ slug: "cardiology", step: 2 });
  });
});

describe("appointment validation", () => {
  const now = new Date(2026, 11, 21);
  it("requires each step's fields", () => {
    expect(validateStep(0, EMPTY_DRAFT, now).service).toBeTruthy();
    expect(validateStep(2, EMPTY_DRAFT, now).consult).toBeTruthy();
    expect(validateStep(3, EMPTY_DRAFT, now).date).toBeTruthy();
    expect(validateStep(3, { ...EMPTY_DRAFT, date: "2026-12-20", time: "09:00" }, now).date).toMatch(/today or later/);
    expect(validateStep(3, { ...EMPTY_DRAFT, date: "2026-12-21", time: "09:00" }, now)).toEqual({});
  });
  it("validates contact details", () => {
    const base = { ...EMPTY_DRAFT, name: "Ada" };
    expect(validateStep(4, { ...base, contact: "nope" }, now).contact).toBeTruthy();
    expect(validateStep(4, { ...base, contact: "ada@example.com" }, now)).toEqual({});
    expect(validateStep(4, { ...base, contact: "0801 234 5678" }, now)).toEqual({});
    expect(validateStep(4, { ...base, name: "A", contact: "ada@example.com" }, now).name).toBeTruthy();
  });
  it("rejects unverified professionals", () => {
    expect(validateStep(1, { ...EMPTY_DRAFT, service: "cardiology", doctor: "unverified" }, now).doctor).toBeTruthy();
    expect(validateStep(1, { ...EMPTY_DRAFT, service: "cardiology", doctor: "any" }, now)).toEqual({});
  });
  it("WhatsApp message excludes contact details", () => {
    const msg = buildAppointmentMessage({ ...EMPTY_DRAFT, service: "cardiology", consult: "In person", date: "2026-12-22", time: "10:30", name: "Ada", contact: "ada@example.com", note: "private" });
    expect(msg).toContain("Cardiology");
    expect(msg).not.toContain("ada@example.com");
    expect(msg).not.toContain("private");
    expect(msg).toContain("portfolio demonstration");
  });
  it("lists consecutive days starting today", () => {
    const days = nextDays(3, now);
    expect(days.map((d) => d.iso)).toEqual(["2026-12-21", "2026-12-22", "2026-12-23"]);
  });
});

describe("content integrity", () => {
  it("every doctor maps to a service and every related service exists", () => {
    for (const d of DOCTORS) expect(SERVICES.some((s) => s.slug === d.service)).toBe(true);
    for (const s of SERVICES) for (const r of s.related) expect(SERVICES.some((x) => x.slug === r)).toBe(true);
  });
  it("every article links to a source", () => {
    for (const a of ARTICLES) { expect(a.references.length).toBeGreaterThan(0); expect(a.references[0]).toMatch(/^https:\/\//); }
  });
  it("slugs are unique", () => {
    for (const list of [DOCTORS, SERVICES, ARTICLES]) expect(new Set(list.map((x) => x.slug)).size).toBe(list.length);
  });
});

