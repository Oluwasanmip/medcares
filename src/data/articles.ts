export interface Article {
  slug: string; title: string; category: "Prevention" | "Lifestyle" | "Family" | "Skin" | "Movement";
  excerpt: string; author: string; readMinutes: number; date: string; body: string[]; references: string[];
}
export const ARTICLES: Article[] = [
  {slug:"small-habits-for-heart-health",title:"Everyday questions about heart health",category:"Prevention",author:"Patient information",readMinutes:2,date:"2026-12-21",
   excerpt:"Prepare for a conversation about heart and circulation health.",
   body:["Heart and circulation health covers a wide range of conditions. Your healthcare professional can help explain the checks that may be appropriate for your circumstances.","Before a review, make a list of medicines you take and questions about your family history or previous results. Ask what any proposed test is intended to show.","If you think you are experiencing a medical emergency, contact local emergency services immediately."],
   references:["https://www.nhs.uk/conditions/cardiovascular-disease/"]},
  {slug:"why-sleep-matters",title:"Understanding sleep difficulties",category:"Lifestyle",author:"Patient information",readMinutes:2,date:"2026-12-21",
   excerpt:"What to note when sleep is affecting your day.",
   body:["Sleep needs vary. If you regularly struggle to fall asleep or wake during the night, it may help to note your sleep and waking times.","A consistent routine and a quiet, comfortable room may help. Speak with a healthcare professional if sleep problems persist or affect daily life.","Bring a list of medicines and any questions to your appointment. Your clinician can discuss possible causes and next steps."],
   references:["https://www.nhs.uk/conditions/insomnia/"]},
  {slug:"preparing-for-a-childs-first-consultation",title:"Preparing for a child's consultation",category:"Family",author:"Patient information",readMinutes:2,date:"2026-12-21",
   excerpt:"A practical guide for parents and carers before a visit.",
   body:["Explain the visit in simple language appropriate to your child’s age. Invite them to ask questions about what will happen.","Bring any relevant health records and a list of medicines. Write down your main questions so you can return to them during the visit.","Ask the healthcare professional to explain the next steps in language your child can understand."],
   references:["https://www.nhs.uk/nhs-services/gps/what-to-ask-your-doctor/"]},
  {slug:"everyday-sun-protection",title:"Everyday sun protection",category:"Skin",author:"Patient information",readMinutes:2,date:"2026-12-21",
   excerpt:"Learn about shade, clothing and sunscreen as part of sun protection.",
   body:["Ultraviolet exposure can occur on cloudy days. Shade and clothing can help protect skin when the sun is strong.","Use sunscreen according to its label and reapply as directed. Combine it with suitable clothing and shade.","Ask a qualified healthcare professional about any new or changing skin concern."],
   references:["https://www.nhs.uk/live-well/seasonal-health/sunscreen-and-sun-safety/"]},
  {slug:"staying-active-as-you-age",title:"Movement as you get older",category:"Movement",author:"Patient information",readMinutes:2,date:"2026-12-21",
   excerpt:"Explore questions about activity, balance and movement.",
   body:["Physical activity can include walking, everyday tasks and activities that build strength or balance.","The right activity depends on your health and circumstances. If you have concerns or have been inactive for a long time, speak with a qualified professional about a suitable starting point.","A physiotherapist can discuss movement goals and help you understand what an assessment may involve."],
   references:["https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-older-adults/?tabname=how-much-exercise"]},
  {slug:"making-the-most-of-your-appointment",title:"Making the most of your appointment",category:"Prevention",author:"Patient information",readMinutes:2,date:"2026-12-21",
   excerpt:"Prepare questions and clarify the next steps in your care.",
   body:["Before a consultation, write down the questions you most want answered. Bring a list of medicines and relevant letters if you have them.","During the visit, ask for explanations in language you understand. You can ask about the purpose of a test, available options and what to expect next.","Before leaving, confirm who will communicate results and how to arrange follow-up."],
   references:["https://www.nhs.uk/nhs-services/gps/what-to-ask-your-doctor/"]},
];
export const getArticle = (slug: string) => ARTICLES.find(a=>a.slug===slug);
export const ARTICLE_CATEGORIES = ["All", ...Array.from(new Set(ARTICLES.map(a=>a.category)))] as const;
