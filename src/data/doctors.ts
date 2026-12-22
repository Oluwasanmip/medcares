export interface Doctor {
  slug: string; name: string; service: string; title: string; languages: string[];
  consult: ("In person" | "Video consultation (concept)" | "Phone call (concept)")[];
  bio: string; interests: string[]; tone: 0|1|2|3; qualifications: string[];
}
export const DOCTORS: Doctor[] = [
 {slug:"dr-adaeze-nwosu",name:"Dr. Adaeze Nwosu",service:"general-medicine",title:"Consultant in General Medicine",languages:["English","Igbo"],consult:["In person","Video consultation (concept)"],tone:0,
  qualifications:["MBBS","Postgraduate training in general medicine"],interests:["Preventive care","Long-term health reviews","Care coordination"],
  bio:"Dr. Nwosu takes a broad view of primary care, helping patients organise health questions and understand when specialist input may be useful. Her consultation style centres on listening, clear explanations and a practical follow-up plan."},
 {slug:"dr-tunde-balogun",name:"Dr. Tunde Balogun",service:"cardiology",title:"Consultant Cardiologist",languages:["English","Yoruba"],consult:["In person","Phone call (concept)"],tone:1,
  qualifications:["MBBS","Specialist training in cardiology"],interests:["Heart health reviews","Cardiovascular prevention","Follow-up consultations"],
  bio:"Dr. Balogun focuses on helping patients understand the heart and circulation, including the purpose of investigations and the questions to ask about follow-up. He encourages patients to bring prior reports to their consultation."},
 {slug:"dr-amina-yusuf",name:"Dr. Amina Yusuf",service:"paediatrics",title:"Consultant Paediatrician",languages:["English","Hausa"],consult:["In person","Video consultation (concept)"],tone:2,
  qualifications:["MBBS","Specialist training in paediatrics"],interests:["Child development","Family-centred care","Routine child health"],
  bio:"Dr. Yusuf supports children and their families through clear, age-appropriate conversations. She makes space for parents and carers to share observations and for children to ask questions in their own words."},
 {slug:"dr-chidi-okeke",name:"Dr. Chidi Okeke",service:"orthopaedics",title:"Consultant Orthopaedic Specialist",languages:["English","Igbo"],consult:["In person"],tone:3,
  qualifications:["MBBS","Specialist training in orthopaedics"],interests:["Joint health","Movement after injury","Rehabilitation planning"],
  bio:"Dr. Okeke discusses bone and joint concerns with an emphasis on everyday function. His consultations explore how movement affects a patient's goals and what information may help guide the next assessment."},
 {slug:"dr-funke-adeyemi",name:"Dr. Funke Adeyemi",service:"dermatology",title:"Consultant Dermatologist",languages:["English","Yoruba"],consult:["In person","Video consultation (concept)"],tone:1,
  qualifications:["MBBS","Specialist training in dermatology"],interests:["Skin health","Hair and nail concerns","Patient education"],
  bio:"Dr. Adeyemi helps patients describe skin, hair and nail concerns and understand the questions that may guide an assessment. She values practical explanations and a clear plan for reviewing progress."},
 {slug:"dr-ngozi-eze",name:"Dr. Ngozi Eze",service:"women-s-health",title:"Consultant in Women's Health",languages:["English","Igbo"],consult:["In person","Phone call (concept)"],tone:2,
  qualifications:["MBBS","Specialist training in women's health"],interests:["Reproductive health","Life-stage care","Consultation planning"],
  bio:"Dr. Eze supports respectful, confidential conversations about women's health. Her approach gives patients time to explain their priorities and ask about examination options, chaperones and follow-up."},
 {slug:"dr-ibrahim-musa",name:"Dr. Ibrahim Musa",service:"general-medicine",title:"Physician, General Medicine",languages:["English","Hausa"],consult:["In person","Phone call (concept)"],tone:3,
  qualifications:["MBBS","Postgraduate training in general medicine"],interests:["Routine reviews","Patient communication","Referral coordination"],
  bio:"Dr. Musa focuses on helping patients prepare for routine reviews and understand the steps after a consultation. He encourages questions about medicines, previous results and referrals."},
 {slug:"dr-bola-ogunleye",name:"Dr. Bola Ogunleye",service:"cardiology",title:"Physician, Cardiology",languages:["English","Yoruba"],consult:["In person","Video consultation (concept)"],tone:0,
  qualifications:["MBBS","Postgraduate training in cardiovascular medicine"],interests:["Follow-up planning","Heart health education","Preventive reviews"],
  bio:"Dr. Ogunleye concentrates on continuity of cardiovascular care. She helps patients prepare for follow-up conversations and understand which questions to raise about their existing care plan."},
];
export const getDoctor=(slug:string)=>DOCTORS.find(d=>d.slug===slug);
export const doctorsFor=(service:string)=>DOCTORS.filter(d=>d.service===service);
