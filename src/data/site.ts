export const NAV_PRIMARY = [
  { href: "/about", label: "About" },
  { href: "/doctors", label: "Care Team" },
  { href: "/insights", label: "Health Insights" },
  { href: "/contact", label: "Contact" },
] as const;

export const RESOURCES = [
  { href: "/locations", label: "Locations and directions", desc: "Explore the interactive area map." },
  { href: "/portal", label: "Patient Portal", desc: "A concept of a connected patient space." },
  { href: "/faq", label: "FAQ", desc: "Searchable answers and a guided assistant." },
  { href: "/insurance", label: "Insurance and HMO", desc: "How insurance enquiries could work." },
  { href: "/insights", label: "Health Insights", desc: "Educational reading." },
] as const;

export const TRUST = [
  { title: "Patient-centred care", text: "Every journey is designed around the person, not the process." },
  { title: "Professional expertise", text: "Clear profiles that help you find the right kind of specialist." },
  { title: "Convenient access", text: "A simple path from discovery to an appointment request." },
  { title: "Thoughtful experiences", text: "Calm design, plain language and respect for your time." },
] as const;

export const PILLARS = [
  { title: "Care that listens", text: "Time to explain, to ask and to be heard. The experience starts with your questions." },
  { title: "Expertise that matters", text: "Specialists presented clearly, so you can find the right professional with confidence." },
  { title: "Experiences designed around you", text: "From first search to follow-up, every step is shaped to feel clear and calm." },
] as const;

export const JOURNEY = [
  { title: "Discover a service", text: "Browse specialties and understand what each service is about." },
  { title: "Find a suitable professional", text: "Compare profiles by specialty, language and consultation type." },
  { title: "Plan your visit", text: "Prepare your preferred date and questions to discuss with your provider." },
  { title: "Receive further communication", text: "Confirm the appointment details and follow-up arrangements directly with your provider." },
] as const;

export const FACILITIES = [
  { id: "reception", title: "Reception", note: "A calm arrival space", kind: "reception" },
  { id: "consult", title: "Consultation room", note: "Private and unhurried", kind: "consult" },
  { id: "waiting", title: "Waiting area", note: "Comfortable and quiet", kind: "waiting" },
  { id: "corridor", title: "Light-filled corridor", note: "Easy to navigate", kind: "corridor" },
  { id: "family", title: "Family space", note: "Room for loved ones", kind: "family" },
] as const;

export const EXPERIENCES = [
  { quote: "I could find the right specialist and understand what to expect in a few minutes.", who: "Illustrative example: first-time visitor" },
  { quote: "The request form was short and told me clearly what would happen next.", who: "Illustrative example: busy professional" },
  { quote: "Everything was explained in plain language, which put me at ease.", who: "Illustrative example: parent" },
] as const;

export const CONTACT_DEMO = {
  address: "Demonstration address not provided",
  phone: "Demonstration phone number not provided",
  hours: "Demonstration hours not provided",
  email: "No email provided (demonstration)",
} as const;

export const SLOT_TIMES = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"] as const;



