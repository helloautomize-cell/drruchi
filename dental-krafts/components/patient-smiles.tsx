import Image from "next/image";

/** Patients smiling after treatment, photographed in the clinic (shared with consent, 27 Dec 2026). Anonymous. */
const SMILES = [
  { src: "/images/patients/patient-smile-after-fixed-front-teeth.webp", w: 960, h: 1200, alt: "A patient smiling after her missing upper front teeth were replaced at Dentalkrafts" },
  { src: "/images/patients/patient-smile-after-new-crowns.webp", w: 900, h: 1200, alt: "A patient smiling with his new row of upper crowns" },
  { src: "/images/patients/patient-laughing-after-new-crowns.webp", w: 900, h: 1200, alt: "A patient laughing in the dental chair after getting new upper crowns" },
];

export function PatientSmiles({ caption = true }: { caption?: boolean }) {
  return (
    <div className="pts pts-sm" data-r="stagger">
      {SMILES.map((p) => (
        <figure className="pt" key={p.src}>
          <div className="ph"><Image sizes="(max-width: 640px) 100vw, 33vw" loading="lazy" src={p.src} width={p.w} height={p.h} alt={p.alt} /></div>
        </figure>
      ))}
      {caption && <p className="pts-cap">Patients after their treatment at Dentalkrafts, shared with their permission.</p>}
    </div>
  );
}
