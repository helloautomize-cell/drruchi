/* Patient video stories. Consent held by the clinic; patients are never named (NMC).
   Transcripts: English translation of what the patient says on camera, lightly edited for clarity. */

export type PatientVideo = {
  file: string;
  title: string;
  poster: string;
  posterSq: string;
  who: string;
  desc: string;
  summary: string;
  transcript?: string[];
  slugs: string[]; // treatment pages that show this video
};

export const patientVideos: PatientVideo[] = [
  {
    file: "reel-09.mp4",
    title: "A broken upper denture, finally fixed",
    poster: "/videos/reel-09.webp",
    posterSq: "/images/reels/reel-09-patient-sq.webp",
    who: "Patient of Dr Ruchi Goel · 2:21",
    desc: "A patient who moved from Bangalore to Gurgaon talks about getting a new upper denture, root canal treatment and fillings at Dental Krafts with Dr Ruchi Goel.",
    summary: "He moved from Bangalore to Gurgaon and broke his upper denture. Three local dentists could not get it to fit. At Dental Krafts he had a new denture made, along with root canal treatment and fillings, and his wife had a dental implant here.",
    transcript: [
      "I moved from Bangalore to Gurgaon. My upper denture fell and broke, so I looked for a dentist to fix it.",
      "First I went to a doctor recommended in our society, but the work was not done. The denture did not fit properly. I went to a second and a third dentist. They fixed the upper denture, but not properly, and within two or three days it became loose and I could not use it.",
      "For many days I was without my upper denture. The lower one, made in Bangalore, was perfect. I carried on with my work, but I was in a lot of trouble.",
      "I searched on Google for a good dentist here and found Dental Krafts. I looked at Dr Ruchi Goel's and Dr Parmod's qualifications and at patient reviews, and so I came here.",
      "Here, the teeth that needed root canal treatment had it, the fillings were done, and my denture was made. My wife's dental implant was also done here. One crown is still to be fitted, in February.",
      "Dr Ruchi is technically very sound and very polite. She does not tell you about problems you don't have. It is not about earning money. Both are real professionals, and I recommend them.",
      "Dentists are found everywhere, but good dentists are hard to find. Come and see for yourself.",
    ],
    slugs: ["dentures", "root-canal-treatment"],
  },
  {
    file: "reel-10.mp4",
    title: "A patient on her experience at the clinic",
    poster: "/videos/reel-10.webp",
    posterSq: "/images/reels/reel-10-patient-sq.webp",
    who: "Patient of Dr Ruchi Goel · 2:03",
    desc: "A patient of Dental Krafts, Gurgaon, describes her treatment with Dr Ruchi Goel and her experience at the clinic.",
    summary: "",
    slugs: [],
  },
];

export const videosForSlug = (slug: string) => patientVideos.filter((v) => v.slugs.includes(slug));
