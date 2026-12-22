/**
 * Photo slots. Every slot starts as `src: null` and renders the built-in illustration.
 * To use a photo: save the optimised file under /public/images/..., fill in ALL fields below
 * (the build fails if licence details are missing), and add a row to docs/ASSET_CREDITS.md.
 * Stock photographs of models must stay labelled as illustrative: they never depict real MedCares staff or sites.
 */
export interface PhotoMeta {
  /** Path under /public, e.g. "/images/doctors/dr-adaeze-nwosu.webp". null = use illustration. */
  src: string | null;
  alt: string;
  width: number;
  height: number;
  /** Original page URL where the image was obtained. */
  source?: string;
  author?: string;
  /** e.g. "Unsplash License", "Pexels License", "Pixabay Content License", "CC0". */
  licence?: string;
  /** ISO date the licence was checked. */
  checked?: string;
}

const doctor = (name: string): PhotoMeta => ({ src: null, alt: `Illustrative stock portrait for the demonstration profile of ${name}. Not a real doctor.`, width: 800, height: 1000 });
const facility = (name: string): PhotoMeta => ({ src: null, alt: `Illustrative stock photograph of a ${name}. Not a real MedCares facility.`, width: 1600, height: 1000 });

export const PHOTOS: Record<string, PhotoMeta> = {
  "doctor-dr-adaeze-nwosu": doctor("Dr. Adaeze Nwosu"),
  "doctor-dr-tunde-balogun": doctor("Dr. Tunde Balogun"),
  "doctor-dr-amina-yusuf": doctor("Dr. Amina Yusuf"),
  "doctor-dr-chidi-okeke": doctor("Dr. Chidi Okeke"),
  "doctor-dr-funke-adeyemi": doctor("Dr. Funke Adeyemi"),
  "doctor-dr-ngozi-eze": doctor("Dr. Ngozi Eze"),
  "doctor-dr-ibrahim-musa": doctor("Dr. Ibrahim Musa"),
  "doctor-dr-bola-ogunleye": doctor("Dr. Bola Ogunleye"),
  "facility-reception": facility("reception area"),
  "facility-consult": facility("consultation room"),
  "facility-waiting": facility("waiting area"),
  "facility-corridor": facility("bright corridor"),
  "facility-family": facility("family space"),
};
