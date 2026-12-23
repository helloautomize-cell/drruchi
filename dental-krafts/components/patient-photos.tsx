import Image from "next/image";

/** Patients photographed with Dr Ruchi Goel at the clinic reception (shared with consent, 23 Dec 2026). */
const PHOTOS = [
  { src: "/images/patients/patient-with-dr-ruchi-reception-1.webp", w: 1200, h: 1350, cls: "p1", alt: "A patient with Dr Ruchi Goel at the Dentalkrafts reception" },
  { src: "/images/patients/family-with-dr-ruchi-reception.webp", w: 1440, h: 1080, cls: "p2", alt: "A family with Dr Ruchi Goel at the Dentalkrafts reception" },
  { src: "/images/patients/patient-with-dr-ruchi-reception-2.webp", w: 1200, h: 1500, cls: "p3", alt: "A patient with Dr Ruchi Goel after his visit to Dentalkrafts" },
];

export function PatientPhotos({ caption = true }: { caption?: boolean }) {
  return (
    <div className="pts" data-r="stagger">
      {PHOTOS.map((p) => (
        <figure className={`pt ${p.cls}`} key={p.src}>
          <div className="ph"><Image sizes="(max-width: 640px) 100vw, 33vw" loading="lazy" src={p.src} width={p.w} height={p.h} alt={p.alt} /></div>
        </figure>
      ))}
      {caption && <p className="pts-cap">Patients with Dr Ruchi Goel at our reception, shared with their permission.</p>}
    </div>
  );
}
