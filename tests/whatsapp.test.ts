import { describe, expect, it } from "vitest";
import { buildWhatsAppUrl, getConfiguredNumber, normalizeWhatsAppNumber, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

describe("normalizeWhatsAppNumber", () => {
  it("converts Nigerian local format using the default country code", () => {
    expect(normalizeWhatsAppNumber("0801 234 5678")).toBe("2348012345678");
    expect(normalizeWhatsAppNumber("0801-234-5678")).toBe("2348012345678");
  });
  it("accepts international formats", () => {
    expect(normalizeWhatsAppNumber("+234 801 234 5678")).toBe("2348012345678");
    expect(normalizeWhatsAppNumber("002348012345678")).toBe("2348012345678");
    expect(normalizeWhatsAppNumber("2348012345678")).toBe("2348012345678");
    expect(normalizeWhatsAppNumber("+44 7911 123456")).toBe("447911123456");
  });
  it("honours a different default country code", () => {
    expect(normalizeWhatsAppNumber("07911 123456", "44")).toBe("447911123456");
  });
  it("rejects invalid or empty values", () => {
    for (const bad of ["", undefined, null, "abc", "12", "+0123456789", "080123", "1".repeat(16), "08012x45678"]) {
      expect(normalizeWhatsAppNumber(bad as string)).toBeNull();
    }
  });
});

describe("links", () => {
  it("builds an encoded wa.me URL", () => {
    const url = buildWhatsAppUrl("2348012345678", "Hello & welcome");
    expect(url).toBe("https://wa.me/2348012345678?text=Hello%20%26%20welcome");
  });
  it("returns null when not configured", () => {
    expect(getConfiguredNumber({ number: "" })).toBeNull();
    expect(getConfiguredNumber({ number: undefined })).toBeNull();
  });
  it("has transparent demo wording in every context message", () => {
    for (const m of Object.values(WHATSAPP_MESSAGES)) expect(m).toContain("portfolio demonstration");
  });
});
