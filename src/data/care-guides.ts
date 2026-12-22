export type CareGuide = { focus: string; topics: string[]; preparation: string; question: string; source?: string };
export const CARE_GUIDES: Record<string, CareGuide> = {
  "general-medicine": {
    focus: "General medicine is a starting point for a broad range of health questions, routine reviews and coordination with other specialists.",
    topics: ["Routine health reviews", "New or ongoing health concerns", "Referral and follow-up questions"],
    preparation: "Bring a list of medicines and any recent results you already have. Write down the questions you want to cover.",
    question: "Would a referral to another specialty be useful?",
  },
  cardiology: {
    focus: "Cardiology focuses on the heart and circulation. A consultation can help clarify questions about an existing concern or a referral.",
    topics: ["Heart and circulation concerns", "Review of previous investigations", "Questions about ongoing follow-up"],
    preparation: "Bring any relevant referral letter and a current medicines list. Check with the clinic about preparation for any planned tests.",
    question: "What is the purpose of any tests being considered?",
  },
  paediatrics: {
    focus: "Paediatric care addresses health questions for children and young people, with space for parents and carers to share observations.",
    topics: ["Growth and development questions", "Routine child health reviews", "Follow-up after a previous visit"],
    preparation: "Bring the child’s health records if available and note the questions you and your child would like to ask.",
    question: "How can we help our child feel comfortable during the visit?",
  },
  dermatology: {
    focus: "Dermatology concerns the skin, hair and nails. A consultation usually begins with the history of the concern and an examination if appropriate.",
    topics: ["Persistent skin concerns", "Hair and nail changes", "Review of existing skin care"],
    preparation: "Note when the concern began and bring a list of products or medicines you use.",
    question: "What changes should I keep track of before follow-up?",
  },
  "women-s-health": {
    focus: "Women’s health consultations can cover reproductive health and questions arising at different life stages.",
    topics: ["Menstrual health questions", "Reproductive health reviews", "Life-stage care and follow-up"],
    preparation: "Write down your questions and tell the provider if you need an interpreter or other assistance.",
    question: "What will the consultation involve, and can I ask for a chaperone?",
  },
  orthopaedics: {
    focus: "Orthopaedics focuses on bones, joints and related structures. Consultations may explore how a concern affects everyday movement.",
    topics: ["Joint and bone concerns", "Movement after injury", "Review of previous imaging"],
    preparation: "Bring relevant reports if you have them and note which everyday activities are affected.",
    question: "What options are available for assessment and follow-up?",
  },
  neurology: {
    focus: "Neurology concerns the brain, spinal cord and nerves. An assessment may explore the history and pattern of symptoms.",
    topics: ["Headache or movement concerns", "Changes in sensation", "Review of a specialist referral"],
    preparation: "A brief timeline of your concerns and a medicines list can help guide the conversation.",
    question: "What information would help you decide on the next step?",
  },
  dentistry: {
    focus: "Dentistry focuses on the health of teeth, gums and the mouth. A routine check-up may include an examination and discussion of oral care.",
    topics: ["Routine dental checks", "Tooth or gum concerns", "Oral care questions"],
    preparation: "Note any changes since your last visit and bring questions about your oral care.",
    question: "When should my next dental review be?",
    source: "https://www.nhs.uk/Live-well/healthy-teeth-and-gums/dental-check-ups/",
  },
  ophthalmology: {
    focus: "Ophthalmology is a medical specialty concerned with eye health. The type of assessment depends on the reason for referral.",
    topics: ["Changes in vision", "Eye health referrals", "Review of previous eye care"],
    preparation: "Bring your glasses and any relevant eye reports. Ask whether you will need someone to accompany you after the visit.",
    question: "Will any planned examination affect my journey home?",
  },
  "mental-health": {
    focus: "Mental health consultations provide a private setting to discuss emotional wellbeing and options for professional support.",
    topics: ["Emotional wellbeing concerns", "Questions about talking therapies", "Review of existing support"],
    preparation: "Consider what you want to discuss and any access or communication needs. You can ask how confidentiality works before sharing details.",
    question: "What support options are available and what happens next?",
    source: "https://www.england.nhs.uk/mental-health/adults/nhs-talking-therapies/",
  },
  diagnostics: {
    focus: "Diagnostic services help clinicians investigate health questions using tests chosen for the individual situation.",
    topics: ["Understanding a test referral", "Preparation requirements", "Receiving and discussing results"],
    preparation: "Confirm the test name, location and any preparation instructions directly with the service.",
    question: "Who will explain the results and when should I expect to hear from them?",
  },
  physiotherapy: {
    focus: "Physiotherapy supports movement and function. An assessment may explore how an injury or health condition affects daily activities.",
    topics: ["Movement and mobility", "Rehabilitation after injury", "Questions about activity goals"],
    preparation: "Wear comfortable clothing and consider which activities you would like to discuss.",
    question: "How will progress be reviewed?",
    source: "https://www.uhsussex.nhs.uk/services/physiotherapy/about-physiotherapy/",
  },
  "preventive-health": {
    focus: "Preventive healthcare conversations cover routine reviews and questions about screening or immunisation appropriate to an individual.",
    topics: ["Routine health reviews", "Screening eligibility questions", "Immunisation record reviews"],
    preparation: "Bring relevant health records and ask your provider which reviews are appropriate for your circumstances.",
    question: "Which preventive checks are recommended for me and why?",
  },
};
