/** All content here is ILLUSTRATIVE DEMONSTRATION DATA for the fictional MedCares portfolio project. */
export type ConsultType = "In person" | "Video consultation (concept)" | "Phone call (concept)";

export interface Service {
  slug: string;
  name: string;
  icon: "Stethoscope" | "HeartPulse" | "Baby" | "Sparkles" | "Flower2" | "Bone";
  tagline: string;
  summary: string;
  overview: string;
  expect: string[];
  consultTypes: ConsultType[];
  faqs: { q: string; a: string }[];
  related: string[];
}

export const SERVICES: Service[] = [
  {
    slug: "general-medicine", name: "General Medicine", icon: "Stethoscope",
    tagline: "A trusted first point of contact",
    summary: "Whole-person consultations, routine check-ups and coordination of further care.",
    overview: "General medicine is the starting point for most healthcare journeys. In this illustrative service, a consultation focuses on listening, understanding your history and agreeing sensible next steps, including referral to a specialist where appropriate.",
    expect: ["A relaxed, unhurried conversation about your health goals", "Clear explanation of any suggested next steps", "Help understanding when a specialist referral may be useful"],
    consultTypes: ["In person", "Video consultation (concept)"],
    faqs: [{ q: "Do I need a referral?", a: "In this demonstration, no referral is needed to request an appointment. A real provider would state its own policy." }, { q: "What should I prepare?", a: "A short list of questions and any medicines you currently take is usually helpful." }],
    related: ["cardiology", "dermatology"],
  },
  {
    slug: "cardiology", name: "Cardiology", icon: "HeartPulse",
    tagline: "Heart health, explained clearly",
    summary: "Consultations focused on heart and circulation health, prevention and ongoing care.",
    overview: "Cardiology services in this concept focus on prevention, clear communication and coordinated follow-up. The aim of the experience is to help patients understand their care plan in plain language.",
    expect: ["A structured discussion of your heart-health questions", "Plain-language explanations", "Shared planning for follow-up"],
    consultTypes: ["In person", "Phone call (concept)"],
    faqs: [{ q: "Can this service diagnose me online?", a: "No. This website is a demonstration and offers no diagnosis or treatment. Seek a qualified clinician for any health concern." }],
    related: ["general-medicine", "orthopaedics"],
  },
  {
    slug: "paediatrics", name: "Paediatrics", icon: "Baby",
    tagline: "Gentle care for growing families",
    summary: "Child-friendly consultations that put families at ease at every stage.",
    overview: "Paediatric care in this concept is designed around comfort for children and clarity for parents and carers, with time to ask questions and plan follow-up together.",
    expect: ["A child-friendly consultation environment", "Time for parents and carers to ask questions", "Clear guidance on follow-up"],
    consultTypes: ["In person", "Video consultation (concept)"],
    faqs: [{ q: "Can a parent attend?", a: "Yes. Parents and carers are part of every paediatric consultation in this concept." }],
    related: ["general-medicine", "women-s-health"],
  },
  {
    slug: "dermatology", name: "Dermatology", icon: "Sparkles",
    tagline: "Skin, hair and nail care",
    summary: "Consultations for common skin, hair and nail questions, with calm, practical guidance.",
    overview: "Dermatology services in this concept combine careful assessment with practical everyday-care guidance, helping you understand what to expect from care over time.",
    expect: ["A careful review of your concerns", "Practical day-to-day care guidance", "A clear follow-up plan"],
    consultTypes: ["In person", "Video consultation (concept)"],
    faqs: [{ q: "Should I bring photos?", a: "Photos can help a consultation, but this demonstration does not collect any images or health information." }],
    related: ["general-medicine", "women-s-health"],
  },
  {
    slug: "women-s-health", name: "Women's Health", icon: "Flower2",
    tagline: "Respectful, informed care",
    summary: "Supportive consultations across life stages, with privacy and clarity at the centre.",
    overview: "Women's health in this concept is built on privacy, respect and plain-language communication, supporting informed decisions at each life stage.",
    expect: ["A private, respectful consultation", "Space to ask any question", "Clear information on options and next steps"],
    consultTypes: ["In person", "Phone call (concept)"],
    faqs: [{ q: "Is the consultation private?", a: "Privacy is a design principle of this concept. As a demonstration, no real consultations take place." }],
    related: ["general-medicine", "paediatrics"],
  },
  {
    slug: "orthopaedics", name: "Orthopaedics", icon: "Bone",
    tagline: "Movement, joints and recovery",
    summary: "Consultations for bone, joint and muscle concerns, with a focus on staying active.",
    overview: "Orthopaedic services in this concept focus on understanding how you move, what you want to get back to, and planning a realistic path with the right support.",
    expect: ["A discussion of your movement and activity goals", "Clear explanation of options", "A practical recovery-oriented plan"],
    consultTypes: ["In person"],
    faqs: [{ q: "Do you offer surgery?", a: "This demonstration offers no clinical services of any kind." }],
    related: ["cardiology", "general-medicine"],
  },
  ...[
    ["neurology", "Neurology", "Stethoscope", "Explore concerns involving the brain and nervous system.", "A neurology consultation may cover the history and pattern of symptoms, previous investigations and questions about next steps."],
    ["dentistry", "Dentistry", "Sparkles", "Oral health consultations and preventive care.", "Dental consultations provide an opportunity to discuss oral health, routine examinations and concerns about teeth or gums."],
    ["ophthalmology", "Ophthalmology", "Stethoscope", "Specialist assessment of eye health and vision concerns.", "An eye consultation may include a discussion of changes in vision and an examination chosen by the clinician."],
    ["mental-health", "Mental Health", "Flower2", "A private space to discuss emotional wellbeing.", "A mental health consultation offers time to discuss concerns, preferences and suitable sources of professional support."],
    ["diagnostics", "Diagnostic Services", "Stethoscope", "Understand the role of tests in a care pathway.", "Diagnostic services support clinical decisions. The tests needed depend on an assessment by a qualified professional."],
    ["physiotherapy", "Physiotherapy", "Bone", "Movement-focused support and rehabilitation planning.", "A physiotherapy consultation explores movement, everyday activities and goals to help plan appropriate support."],
    ["preventive-health", "Preventive Healthcare", "HeartPulse", "Explore routine checks and preventive health conversations.", "Preventive care discussions consider individual circumstances and questions about appropriate screening and routine care."],
  ].map(([slug, name, icon, summary, overview]): Service => ({
    slug, name, icon: icon as Service["icon"], summary, overview,
    tagline: name + " consultations",
    expect: ["Time to describe your questions and priorities", "An explanation of the consultation process", "Discussion of appropriate next steps with a qualified clinician"],
    consultTypes: ["In person"],
    faqs: [{ q: "How should I prepare?", a: "Write down questions you want to ask and check preparation instructions with your chosen healthcare provider." }],
    related: ["general-medicine", "cardiology"],
  })),
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

