import { LayoutDashboard, Stethoscope, CalendarDays, MessagesSquare, ClipboardList, FlaskConical, Pill, FileText, CreditCard, ShieldCheck, HeartPulse, Bell, UserRound, Settings2, MapPin } from "lucide-react";
export const PORTAL_SECTIONS=[
 {key:"overview",label:"Overview",icon:LayoutDashboard,group:"Workspace"},
 {key:"appointments",label:"Appointments",icon:CalendarDays,group:"Workspace"},
 {key:"clinicians",label:"Find a clinician",icon:Stethoscope,group:"Workspace"},
 {key:"messages",label:"Care messages",icon:MessagesSquare,group:"Workspace"},
 {key:"care-plan",label:"Care plan",icon:HeartPulse,group:"Health information"},
 {key:"records",label:"Visit records",icon:ClipboardList,group:"Health information"},
 {key:"results",label:"Lab results",icon:FlaskConical,group:"Health information"},
 {key:"prescriptions",label:"Prescriptions",icon:Pill,group:"Health information"},
 {key:"documents",label:"Documents",icon:FileText,group:"Health information"},
 {key:"billing",label:"Billing",icon:CreditCard,group:"Administration"},
 {key:"insurance",label:"Insurance",icon:ShieldCheck,group:"Administration"},
 {key:"locations",label:"Locations",icon:MapPin,group:"Administration"},
 {key:"notifications",label:"Notifications",icon:Bell,group:"Account"},
 {key:"profile",label:"Profile",icon:UserRound,group:"Account"},
 {key:"settings",label:"Preferences",icon:Settings2,group:"Account"},
] as const;
export const portalHref=(key:string)=>key==="overview"?"/portal":"/portal/"+key;
export const SAMPLE_RECORDS=[
 {title:"General medicine visit summary",date:"18 February 2026",type:"Consultation",detail:"A summary of the consultation, questions discussed and follow-up arrangements."},
 {title:"Preventive care review",date:"10 October 2025",type:"Review",detail:"A review of preventive care topics and the questions to raise at the next visit."},
];
export const SAMPLE_RESULTS=[
 {title:"Screening report",date:"12 January 2026",status:"Released",detail:"An earlier report entry in the workspace history. Discuss actual results with your care team."},
 {title:"Full blood count",date:"19 February 2026",status:"Released",detail:"This entry has no clinical measurements. Please discuss actual results with your care team."},
 {title:"Routine chemistry panel",date:"19 February 2026",status:"Released",detail:"This entry contains no clinical measurements."},
];
export const SAMPLE_DOCS=[
 {title:"Consultation summary",date:"18 February 2026",type:"Visit summary"},
 {title:"Appointment preparation guide",date:"16 February 2026",type:"Patient information"},
];
export const INITIAL_TASKS=[
 {id:1,title:"Prepare questions for your next visit",detail:"Write down the topics you want to discuss.",done:false},
 {id:2,title:"Review your visit summary",detail:"Read the summary in your visit records.",done:false},
 {id:3,title:"Confirm your contact preference",detail:"Check the preferred contact method in your profile.",done:true},
];
export type Visit={id:number;service:string;doctor?:string;date:string;time:string;format:string;status:"Confirmed"|"Requested"|"Cancelled"};
export type Message={id:number;body:string;from:"care"|"patient";time:string};
export const initialMessages:Message[]=[
 {id:1,from:"care",time:"Yesterday",body:"Welcome to your care workspace. You can use this conversation to prepare questions for your care team."},
 {id:2,from:"care",time:"Today",body:"Your consultation summary is ready to review under Visit records."},
];


