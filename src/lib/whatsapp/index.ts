/**
 * WhatsApp click-to-chat helper.
 *
 * - The number comes from NEXT_PUBLIC_WHATSAPP_NUMBER; it is never hardcoded.
 * - Accepts international (+234..., 00234...) or local (0801...) formats.
 * - Returns null (and the UI hides or labels the CTA) when no valid number is set.
 * - Next.js inlines NEXT_PUBLIC_* values into the client bundle, which is
 *   inherent to click-to-chat: the number is visible to anyone who clicks it.
 */

export type WhatsAppContext = "appointment" | "general" | "hmo";

const DEMO_NOTICE = "(MedCares is a portfolio demonstration, not a real healthcare provider.)";

export const WHATSAPP_MESSAGES: Record<WhatsAppContext, string> = {
  appointment: `Hello MedCares, I would like to enquire about requesting an appointment. ${DEMO_NOTICE}`,
  general: `Hello MedCares, I have a general enquiry. ${DEMO_NOTICE}`,
  hmo: `Hello MedCares, I would like to ask about insurance and HMO information. ${DEMO_NOTICE}`,
};

/**
 * Normalises a phone number to E.164 digits (no "+"), or returns null if it is
 * not plausible. A single leading 0 is treated as a national prefix and replaced
 * by `defaultCountryCode`.
 */
export function normalizeWhatsAppNumber(raw: string | undefined | null, defaultCountryCode = "234"): string | null {
  if (!raw) return null;
  let s = raw.trim();
  if (!/^[+\d][\d\s().-]*$/.test(s)) return null;
  const hadPlus = s.startsWith("+");
  s = s.replace(/[^\d]/g, "");
  if (!s) return null;
  if (!hadPlus && s.startsWith("00")) s = s.slice(2);
  else if (!hadPlus && s.startsWith("0")) s = defaultCountryCode.replace(/\D/g, "") + s.slice(1);
  // E.164: max 15 digits, country code never starts with 0.
  if (!/^[1-9]\d{7,14}$/.test(s)) return null;
  // Nigerian numbers are always +234 followed by 10 digits.
  if (s.startsWith("234") && s.length !== 13) return null;
  return s;
}

export function buildWhatsAppUrl(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Returns the configured, validated number, or null. */
export function getConfiguredNumber(env: { number?: string; countryCode?: string } = {
  number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  countryCode: process.env.NEXT_PUBLIC_DEFAULT_COUNTRY_CODE,
}): string | null {
  return normalizeWhatsAppNumber(env.number, env.countryCode || "234");
}

/** Link for a context, or null when WhatsApp is not configured. */
export function getWhatsAppLink(context: WhatsAppContext, customMessage?: string): string | null {
  const number = getConfiguredNumber();
  if (!number) return null;
  return buildWhatsAppUrl(number, customMessage ?? WHATSAPP_MESSAGES[context]);
}
