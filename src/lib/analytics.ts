/**
 * Analytics-ready event dispatcher. No service is connected: events go to a dev console log and an optional
 * `window` CustomEvent so a free, privacy-safe tool can be attached later.
 * Only allow-listed event names and primitive, non-personal properties are accepted.
 */
export const EVENTS = [
  "hero_cta_click", "service_view", "doctor_profile_view", "appointment_start", "appointment_step_complete",
  "appointment_request_submit", "whatsapp_click", "phone_click", "hmo_enquiry", "contact_submit",
] as const;
export type EventName = (typeof EVENTS)[number];

/** Property keys that are safe to send (identifiers of content, never user-entered data). */
const SAFE_KEYS = new Set(["slug", "step", "context", "location", "service"]);

export function sanitizeProps(props: Record<string, unknown> = {}): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(props)) {
    if (!SAFE_KEYS.has(k)) continue;
    if (typeof v === "string") out[k] = v.slice(0, 60);
    else if (typeof v === "number" || typeof v === "boolean") out[k] = v;
  }
  return out;
}

export function track(name: EventName, props?: Record<string, unknown>) {
  if (typeof window === "undefined" || !(EVENTS as readonly string[]).includes(name)) return;
  const detail = { name, props: sanitizeProps(props) };
  window.dispatchEvent(new CustomEvent("medcares:event", { detail }));
  if (process.env.NODE_ENV !== "production") console.debug("[analytics]", detail);
}
