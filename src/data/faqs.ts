export interface Faq { id:string; category:"Appointments"|"Care team"|"Insurance"|"Privacy"|"Patient support"; q:string; a:string }
export const FAQS:Faq[]=[
 {id:"f1",category:"Appointments",q:"How do I plan a consultation?",a:"Choose a specialty and clinician in the appointment form, select your preferred date and review your request. Preferences require confirmation."},
 {id:"f2",category:"Appointments",q:"Does the visit planner book an appointment?",a:"The form creates a simulated request summary. No actual appointment is booked or sent."},
 {id:"f3",category:"Appointments",q:"What should I bring to a consultation?",a:"Bring relevant letters, a list of medicines and the questions you want to discuss. Check for specific preparation instructions with your provider."},
 {id:"f4",category:"Care team",q:"How do I choose a specialty?",a:"Explore the specialty guides for an overview of each area. If you are unsure where to start, ask a qualified primary care professional."},
 {id:"f5",category:"Care team",q:"Where can I verify a clinician’s credentials?",a:"Ask your provider for the clinician’s full name and registration details, then check the relevant professional register."},
 {id:"f6",category:"Insurance",q:"How do I check my HMO cover?",a:"Contact your insurer to confirm the provider, service, referral requirements and any costs you may need to pay."},
 {id:"f7",category:"Insurance",q:"How can I confirm the cost of a visit?",a:"Ask the provider for an estimate and your insurer which costs your plan covers."},
 {id:"f8",category:"Patient support",q:"How do I find the clinic location?",a:"Meridian Campus is listed at 14 Meridian Court, Westbridge, London. The map shows the surrounding city for orientation."},
 {id:"f9",category:"Patient support",q:"Can I request language or accessibility support?",a:"Ask your provider about interpreter services, accessible entrances and other arrangements before your visit."},
 {id:"f10",category:"Privacy",q:"What preferences are stored on this device?",a:"Your appearance preferences, saved items and recently viewed pages may be stored in this browser."},
 {id:"f11",category:"Patient support",q:"Can this website provide a diagnosis?",a:"This site provides general information. Speak with a qualified healthcare professional for individual advice. For an emergency, contact local emergency services."},
];

