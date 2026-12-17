/* Video testimonials recorded at the clinic, December 2026.
   Every patient here gave consent to the clinic for their video and photo to be shared.
   Transcripts are lightly edited for length only. Cost remarks are left out of the
   written text on purpose (site rule: no prices or costs anywhere). */

export type TmClip = {
  /** file stem under /videos/testimonials and /images/testimonials */
  file: string;
  /** 5 s muted loop shown on hover */
  loop: string;
  length: string;
  lang: "English" | "Hindi";
};

export type Testimonial = {
  id: string;
  name: string;
  /** short line under the name */
  about: string;
  doctor?: "ruchi" | "parmod";
  treatment: string;
  /** treatment page slugs where this story is shown */
  cats: string[];
  /** extra pages (non-treatment) where this story is shown */
  pages?: string[];
  headline: string;
  quote: string;
  /** short factual summary of what the patient says */
  story: string;
  transcript: string[];
  /** set when the transcript is a translation */
  translatedFrom?: "Hindi";
  clips: TmClip[];
  recorded: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "imtiyaz-ahmed",
    name: "Imtiyaz Ahmed",
    about: "Retired government officer",
    doctor: "ruchi",
    treatment: "Bridge redone after a failed cantilever bridge",
    cats: ["dental-crowns", "full-mouth-rehabilitation"],
    headline: "A second opinion, and a bridge done right.",
    quote: "I was very confident, because she is from AIIMS. I will visit this dentist again and again.",
    story:
      "Mr Ahmed had a cantilever bridge made elsewhere that later failed. He came to Dr Ruchi Goel for a second opinion and had the work redone here.",
    transcript: [
      "I am Imtiyaz Ahmed, a retired government officer.",
      "I was with another dentist earlier, who made a bridge with a cantilever. Unfortunately, it failed, as Dr Goel found when I came to her as my second dentist.",
      "I was very confident, because she is from AIIMS, and AIIMS is the top institute in its category, at least in India.",
      "Our family has ties with the States as well, so we could relate well. I appreciate it a lot, and I will try to visit this dentist again and again.",
      "Thank you. Have a happy and very merry Christmas, and a happy New Year.",
    ],
    clips: [{ file: "tm-imtiyaz-ahmed", loop: "tm-imtiyaz-ahmed-loop", length: "1:15", lang: "English" }],
    recorded: "December 2026",
  },
  {
    id: "usa-visitor",
    name: "Visiting from the USA",
    about: "Dental tourist",
    treatment: "Dental care on a visit to India",
    cats: ["general-dentistry"],
    pages: ["medical-tourism"],
    headline: "Very gentle, very thorough, outstanding quality.",
    quote: "Very gentle, very thorough, and very good quality. I recommend many medical tourists do this, because the quality here is outstanding.",
    story:
      "He travelled from the United States to India for dental care, chose Dental Krafts after reading about the dentists' training online, and recommends it to other medical tourists.",
    transcript: [
      "My testimonial: very gentle, very thorough, and it was very good quality, honestly.",
      "I came to India primarily to get very, very good quality dental health care.",
      "I heard online that this dentist is one of the best in Delhi, and came from India's best medical school, the equivalent, I'd say, of Johns Hopkins.",
      "[…]",
      "So that's my testimonial. I recommend many, many tourists do this, medical tourists I should say, because the quality here is outstanding.",
    ],
    clips: [{ file: "tm-usa-visitor", loop: "tm-usa-visitor-loop", length: "1:00", lang: "English" }],
    recorded: "December 2026",
  },
  {
    id: "implant-patient",
    name: "Implant patient",
    about: "Upper and lower front teeth",
    doctor: "parmod",
    treatment: "Fixed dental implants instead of a removable denture",
    cats: ["dental-implants", "full-mouth-rehabilitation"],
    headline: "From keeping her distance to smiling again.",
    quote: "I used to keep my distance from people. Today I'm very happy, and the implant was completely painless.",
    story:
      "She lost a tooth and knew her upper and lower front teeth were in poor shape. She expected a removable denture; Dr Parmod Gulia planned fixed implants instead. She recorded this on the day of her implant surgery.",
    transcript: [
      "I lost a tooth and came in for an implant. I knew my front teeth, upper and lower, were in very bad shape.",
      "I asked whether I'd have to get a removable set. Dr Parmod said, why would you? We'll try to do it properly. And they gave me a smile, and today I'm very happy.",
      "I used to keep my distance from people, worrying about how I'd talk to them. I used mouth freshener all day and still didn't feel right.",
      "I get scared, so I was nervous about the process, but otherwise it was fine. I never had to call the doctor back with a complaint.",
      "I had my implant surgery today, and it wasn't painful. It was completely painless.",
    ],
    translatedFrom: "Hindi",
    clips: [
      { file: "tm-implant-patient", loop: "tm-implant-patient-loop", length: "2:03", lang: "Hindi" },
      { file: "tm-implant-patient-2", loop: "tm-implant-patient-2-loop", length: "0:53", lang: "Hindi" },
    ],
    recorded: "December 2026",
  },
];

/** Photos patients took with the doctors after their visit (consent given). */
export const tmPhotos = [
  { src: "/images/testimonials/photo-family-dr-ruchi.webp", w: 1600, h: 1200, alt: "A family with Dr Ruchi Goel at the Dental Krafts reception", cap: "A family visit, with Dr Ruchi Goel" },
  { src: "/images/testimonials/photo-imtiyaz-ahmed-dr-ruchi.webp", w: 1050, h: 1400, alt: "Imtiyaz Ahmed with Dr Ruchi Goel after his treatment", cap: "Imtiyaz Ahmed with Dr Ruchi Goel" },
  { src: "/images/testimonials/photo-patient-dr-ruchi-reception.webp", w: 1050, h: 1400, alt: "A patient with Dr Ruchi Goel at the clinic reception", cap: "At the front desk, with Dr Ruchi Goel" },
  { src: "/images/testimonials/photo-imtiyaz-ahmed-dr-ruchi-2.webp", w: 1050, h: 1400, alt: "Imtiyaz Ahmed and Dr Ruchi Goel at the clinic", cap: "Imtiyaz Ahmed, after his second opinion" },
];

export const tmPoster = (c: TmClip) => `/images/testimonials/${c.file}.webp`;
export const tmVideo = (c: TmClip) => `/videos/testimonials/${c.file}.mp4`;
export const tmLoop = (c: TmClip) => `/videos/testimonials/${c.loop}.mp4`;

export const testimonialsFor = (slug: string) =>
  testimonials.filter((t) => t.cats.includes(slug) || t.pages?.includes(slug));
