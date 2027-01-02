export type Case = {
  file: string; // results/split/{file}__before.webp
  cat: string;
  caption: string;
  doctor?: "ruchi" | "parmod";
  consent?: boolean; // false = hide (BA11 face photo)
};

export const CATS = [
  "Implants",
  "Crowns and bridges",
  "Dentures",
  "Full-mouth",
  "Veneers and gaps",
  "Whitening and cleaning",
  "Repairs",
] as const;

export const cases: Case[] = [
  { file: "ba-01-direct-veneers", cat: "Veneers and gaps", caption: "Gaps between front teeth closed with direct composite veneers, with no drilling of healthy tooth." },
  { file: "ba-02-full-mouth-rehabilitation", cat: "Full-mouth", caption: "Worn teeth rebuilt as part of a full-mouth rehabilitation." },
  { file: "ba-03-back-teeth-implant", cat: "Implants", caption: "A missing back tooth replaced with an implant crown." },
  { file: "ba-04-back-implant-teeth", cat: "Implants", caption: "Missing back teeth replaced with implants." },
  { file: "ba-05-back-teeth-implant", cat: "Implants", caption: "A missing back tooth replaced with an implant." },
  { file: "ba-06-teeth-cleaning", cat: "Whitening and cleaning", caption: "Heavy tartar and stains removed by professional cleaning." },
  { file: "ba-07-gap-filling", cat: "Veneers and gaps", caption: "A front-tooth gap closed in a single visit." },
  { file: "ba-08-teeth-whitening", cat: "Whitening and cleaning", caption: "In-clinic whitening, several shades brighter." },
  { file: "ba-09-teeth-whitening", cat: "Whitening and cleaning", caption: "Stained teeth brightened with in-clinic whitening." },
  { file: "ba-10-teeth-whitening", cat: "Whitening and cleaning", caption: "Tea and coffee stains lifted with professional whitening." },
  { file: "ba-11-complete-dentures-face", cat: "Dentures", caption: "Complete dentures for a patient with no teeth.", consent: false },
  { file: "ba-12-smile-makeover", cat: "Crowns and bridges", caption: "Broken front teeth restored to a natural shape and shade." },
  { file: "ba-13-smile-makeover", cat: "Crowns and bridges", caption: "Badly decayed upper front teeth rebuilt with ceramic crowns." },
  { file: "ba-14-dentures", cat: "Dentures", caption: "A full set of missing teeth replaced with a complete denture." },
  { file: "ba-15-front-caps", cat: "Crowns and bridges", caption: "Front teeth capped to close gaps." },
  { file: "ba-16-crowns", cat: "Crowns", caption: "Worn, uneven front teeth rebuilt with matched ceramic crowns." },
  { file: "ba-17-fixed-teeth", cat: "Veneers and gaps", caption: "Crooked front teeth aligned for an even smile." },
  { file: "ba-18-deep-cleaning-stain-removal", cat: "Cleaning", caption: "Heavy tartar and stains removed with a deep clean." },
  { file: "ba-19-stain-removal", cat: "Whitening and cleaning", caption: "Stained teeth restored to a natural shade." },
  { file: "ba-20-fixed-teeth-clinic", cat: "Veneers and gaps", caption: "Uneven teeth corrected for a natural smile." },
  { file: "ba-21-chipped-tooth-repair", cat: "Repairs", caption: "Chipped front tooth repaired with a tooth-coloured filling." },
  { file: "ba-22-full-mouth-rehabilitation", cat: "Full-mouth", caption: "Worn and broken teeth rebuilt as part of a full-mouth rehabilitation." },
  { file: "ba-23-full-mouth-rehabilitation", cat: "Full-mouth", caption: "A collapsed bite restored with crowns and implants." },
  { file: "ba-24-full-mouth-rehabilitation", cat: "Full-mouth", caption: "Worn and decayed teeth restored as part of a full-mouth rehabilitation." },
  { file: "ba-25-full-mouth-rehabilitation", cat: "Full-mouth", caption: "Missing and damaged teeth rebuilt together." },
  { file: "ba-26-full-mouth-rehabilitation", cat: "Full-mouth", caption: "Years of wear reversed with a planned rehabilitation." },
  { file: "ba-27-full-mouth-rehabilitation", cat: "Full-mouth", caption: "Broken-down teeth restored to full function." },
  { file: "ba-28-full-mouth-rehabilitation", cat: "Full-mouth", caption: "A complete smile rebuilt, tooth by tooth." },
  { file: "ba-29-teeth-implant", cat: "Implants", caption: "A single implant restores a missing tooth." },
  { file: "ba-30-dental", cat: "Repairs", caption: "Damaged front teeth repaired to a natural finish." },
  { file: "ba-31-dental", cat: "Repairs", caption: "Worn edges rebuilt with tooth-coloured materials." },
  { file: "ba-32-dental", cat: "Repairs", caption: "Chipped teeth restored in one visit." },
  { file: "ba-33-dental", cat: "Repairs", caption: "Uneven front teeth evened out." },
  // Cases 34-48: shared by the clinic with patient consent, 27-28 Dec 2026
  { file: "ba-34-teeth-whitening", cat: "Whitening and cleaning", caption: "Yellowed teeth brightened with in-clinic whitening." },
  { file: "ba-35-teeth-whitening", cat: "Whitening and cleaning", caption: "Upper and lower teeth lifted several shades with professional whitening." },
  { file: "ba-36-teeth-whitening", cat: "Whitening and cleaning", caption: "Yellow-toned front teeth whitened in the clinic." },
  { file: "ba-37-dental-implants", cat: "Implants", caption: "Several missing teeth replaced with a fixed, implant-supported bridge." },
  { file: "ba-38-dental-implants", cat: "Implants", caption: "Missing upper teeth replaced with implants and crowns." },
  { file: "ba-39-dental-implants", cat: "Implants", caption: "Gaps in the upper smile filled with implant-supported teeth." },
  { file: "ba-40-dental-implant", cat: "Implants", caption: "A missing upper tooth replaced with an implant crown matched to its neighbours." },
  { file: "ba-41-implant-supported-teeth", cat: "Implants", caption: "Missing upper teeth replaced with implant-supported fixed teeth." },
  { file: "ba-42-dental-implant", cat: "Implants", caption: "A missing upper tooth restored with an implant." },
  { file: "ba-43-front-tooth-implant", cat: "Implants", caption: "A missing front tooth replaced with an implant crown." },
  { file: "ba-44-dental-veneers", cat: "Veneers and gaps", caption: "Stained, uneven front teeth covered with veneers." },
  { file: "ba-45-dental-veneers", cat: "Veneers and gaps", caption: "Discoloured front teeth reshaped and brightened with veneers." },
  { file: "ba-46-gap-closure", cat: "Veneers and gaps", caption: "Gaps between the front teeth closed for an even smile." },
  { file: "ba-47-smile-makeover-veneers", cat: "Veneers and gaps", caption: "Stained, worn teeth rebuilt in a smile makeover with veneers." },
  { file: "ba-48-dental-veneers", cat: "Veneers and gaps", caption: "Chipped, worn and discoloured front teeth rebuilt with veneers." },
  { file: "ba-49-replaced-front-teeth", cat: "Crowns and bridges", caption: "Missing upper front teeth replaced with a fixed row of teeth." },
  { file: "ba-50-upper-crowns", cat: "Crowns and bridges", caption: "Worn, stained upper teeth replaced with a new row of crowns." },
  { file: "ba-51-front-tooth-repair", cat: "Repairs", caption: "A broken front tooth rebuilt to match its neighbours." },
  { file: "ba-52-replaced-front-teeth-smile", cat: "Crowns and bridges", caption: "The same smile before and after missing upper front teeth were replaced, seen without a retractor." },
];

export const visibleCases = cases.filter((c) => c.consent !== false);
export const casesByCat = (cat: string) => visibleCases.filter((c) => c.cat === cat);
export const caseByFile = (f: string) => cases.find((c) => c.file === f);
export const homeCases = ["ba-13-smile-makeover","ba-12-smile-makeover","ba-24-full-mouth-rehabilitation","ba-01-direct-veneers","ba-07-gap-filling","ba-03-back-teeth-implant"].map(caseByFile) as Case[];
