import type { ReactElement } from "react";
import { site, OG_IMAGE } from "@/content/site";
import { clinics, type Clinic } from "@/content/clinics";
import { doctorById } from "@/content/doctors";
import { ratings } from "@/data/ratings";
import { treatments, type Treatment } from "@/content/treatments";
import { GUIDE_CATEGORIES, GUIDE_AUTHORS, guidesByDate, type Guide, type DoctorKey } from "@/content/guides";
import type { Post } from "@/content/posts";
import { ANSWERS, ANSWER_TOPICS, answerPublished, answerReviewed, type Answer } from "@/content/answers";
import type { Case } from "@/content/results";

/** Stable @id anchors so the whole graph links up across pages. */
export const ID = {
  org: `${site.domain}/#org`,
  website: `${site.domain}/#website`,
  ruchi: `${site.domain}/#dr-ruchi-goel`,
  parmod: `${site.domain}/#dr-parmod-gulia`,
  clinic53: `${site.domain}/#clinic-sector-53`,
  clinic57: `${site.domain}/#clinic-sector-57`,
};

/** Date the clinical copy was last reviewed for accuracy (site build review). */
export const LAST_REVIEWED = "2026-10-29";

const GEO: Record<Clinic["id"], { latitude: number; longitude: number }> = {
  sector53: { latitude: 28.448, longitude: 77.0991 },
  sector57: { latitude: 28.4216, longitude: 77.0904 },
};

/* Google shows no star snippets for a LocalBusiness rating about itself, and
   discourages marking up ratings collected on another site, kept behind one
   flag so a Search Console warning can turn it off without touching markup. */
const INCLUDE_GOOGLE_RATING_SCHEMA = true;

const OPEN_DAYS = ["Monday", "Tuesday", "Thursday", "Friday", "Saturday", "Sunday"];

const abs = (p: string) => (p.startsWith("http") ? p : `${site.domain}${p}`);

/* Wednesday closed: simply not listed */
const hours = (closes: string) => [{
  "@type": "OpeningHoursSpecification",
  dayOfWeek: OPEN_DAYS,
  opens: "10:00", closes,
}];

const rating = (value: number, count: number) =>
  INCLUDE_GOOGLE_RATING_SCHEMA
    ? { aggregateRating: { "@type": "AggregateRating", ratingValue: value.toFixed(1), reviewCount: count, bestRating: "5", worstRating: "1" } }
    : {};

const CLINIC_META: Record<Clinic["id"], { image: string; closes: string; areaServed: string[] }> = {
  sector53: {
    image: "/images/clinic/sector-53-storefront.webp",
    closes: "20:00",
    areaServed: ["Gurugram", "Golf Course Road", "DLF Phase 5", "Sector 53"],
  },
  sector57: {
    image: "/images/clinic/sector-57-operatory.webp",
    closes: "20:30",
    areaServed: ["Gurugram", "Sushant Lok", "Sector 57", "Golf Course Extension Road"],
  },
};

function clinicGraphNode(c: Clinic) {
  const meta = CLINIC_META[c.id];
  const g = ratings.google.clinics[c.id];
  return {
    "@type": ["Dentist", "MedicalClinic"],
    "@id": c.id === "sector53" ? ID.clinic53 : ID.clinic57,
    name: c.listingName,
    parentOrganization: { "@id": ID.org },
    url: abs(c.slug),
    image: abs(meta.image),
    telephone: c.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: c.id === "sector53"
        ? "DSP-211, 2nd Floor, South Point Mall, Golf Course Road, DLF Phase 5, Sector 53"
        : "UG-12, 1st Floor, Bestech Central Square Mall, Opp. Hong Kong Bazaar Road, Block G, Sushant Lok 2, Sector 57",
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      postalCode: c.id === "sector53" ? "122002" : "122011",
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", ...GEO[c.id] },
    hasMap: c.mapsUrl,
    sameAs: [c.mapsUrl],
    openingHoursSpecification: hours(meta.closes),
    areaServed: meta.areaServed,
    medicalSpecialty: "Dentistry",
    availableService: treatments.map((t) => ({
      "@type": "MedicalProcedure",
      name: t.name,
      url: abs(`/${t.slug}`),
    })),
    employee: [{ "@id": ID.ruchi }, { "@id": ID.parmod }],
    inLanguage: "en-IN",
    ...rating(g.value, g.count),
  };
}

function physicianGraphNode(id: "ruchi" | "parmod") {
  const d = doctorById(id);
  const base = {
    "@type": ["Person", "Physician"],
    "@id": id === "ruchi" ? ID.ruchi : ID.parmod,
    name: d.name,
    honorificPrefix: "Dr",
    image: abs(d.portrait),
    url: abs(d.slug),
    identifier: { "@type": "PropertyValue", propertyID: "Delhi State Dental Council registration", value: d.reg },
    worksFor: clinics.map((c) => ({ "@id": c.id === "sector53" ? ID.clinic53 : ID.clinic57 })),
    memberOf: [{ "@id": ID.org }],
    inLanguage: "en-IN",
  };
  if (id === "ruchi") {
    return {
      ...base,
      jobTitle: "Prosthodontist",
      medicalSpecialty: "Prosthodontics",
      hasCredential: [
        { "@type": "EducationalOccupationalCredential", name: "MDS, Prosthodontics", recognizedBy: { "@type": "CollegeOrUniversity", name: "AIIMS New Delhi" } },
        { "@type": "EducationalOccupationalCredential", name: "BDS", recognizedBy: { "@type": "CollegeOrUniversity", name: "D.A.V. Centenary Dental College, Yamuna Nagar" } },
      ],
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "All India Institute of Medical Sciences, New Delhi" },
        { "@type": "CollegeOrUniversity", name: "D.A.V. Centenary Dental College, Yamuna Nagar" },
      ],
      knowsAbout: ["Dental implants", "Full mouth rehabilitation", "Crowns and bridges", "Veneers", "Dentures", "Smile makeover"],
      memberOf: [
        { "@id": ID.org },
        { "@type": "Organization", name: "Indian Dental Association" },
        { "@type": "Organization", name: "Indian Prosthodontic Society" },
      ],
      award: "National Achievers Award 2025",
      sameAs: ["https://www.practo.com/gurgaon/doctor/dr-ruchi-goel-dentist"],
    };
  }
  return {
    ...base,
    jobTitle: "Pediatric Dentist",
    alternateName: "Dr Pramod Gulia",
    medicalSpecialty: "PediatricDentistry",
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", name: "MDS, Pedodontics and Preventive Dentistry", recognizedBy: { "@type": "CollegeOrUniversity", name: "PGIMER Chandigarh" } },
      { "@type": "EducationalOccupationalCredential", name: "BDS", recognizedBy: { "@type": "CollegeOrUniversity", name: "Government Dental College, Rohtak" } },
    ],
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Post Graduate Institute of Medical Education and Research, Chandigarh" },
      { "@type": "CollegeOrUniversity", name: "Government Dental College, Rohtak" },
    ],
    knowsAbout: ["Children's dentistry", "Root canal treatment", "Wisdom tooth extraction", "Preventive dentistry", "Dental implants"],
    memberOf: [
      { "@id": ID.org },
      { "@type": "Organization", name: "Indian Dental Association" },
      { "@type": "Organization", name: "Indian Society of Pedodontics & Preventive Dentistry" },
    ],
  };
}

/* --------------------------- site-wide @graph ---------------------------- */

/** Single site-wide entity graph — rendered once in the root layout. Page-level
    schema (FAQPage, BreadcrumbList, MedicalProcedure) references these @ids. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "MedicalOrganization"],
        "@id": ID.org,
        name: site.name,
        alternateName: ["Dental Krafts Clinic", "Dentalkraft", "Dental Kraft"],
        url: site.domain,
        logo: abs("/images/brand/dk-logo-colour.svg"),
        image: abs(OG_IMAGE),
        email: site.email,
        medicalSpecialty: ["Dentistry", "Prosthodontics", "PediatricDentistry"],
        founder: [{ "@id": ID.ruchi }, { "@id": ID.parmod }],
        subOrganization: [{ "@id": ID.clinic53 }, { "@id": ID.clinic57 }],
        sameAs: [
          ratings.google.clinics.sector53.url,
          ratings.google.clinics.sector57.url,
          site.practo,
          site.justdial,
          site.instagram,
          site.facebook,
          site.youtube,
        ],
      },
      {
        "@type": "WebSite",
        "@id": ID.website,
        name: site.name,
        url: site.domain,
        inLanguage: "en-IN",
        publisher: { "@id": ID.org },
      },
      ...clinics.map(clinicGraphNode),
      physicianGraphNode("ruchi"),
      physicianGraphNode("parmod"),
    ],
  };
}

/* ------------------------------- structures ------------------------------ */

export function faqPage(faqs: { q: string; a: string }[], lang = "en-IN") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumb(items: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, url], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: abs(url),
    })),
  };
}

/* ------------------------------- treatments ------------------------------ */

export function medicalProcedure(t: Treatment) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "@id": `${site.domain}/${t.slug}#procedure`,
    name: t.name,
    alternateName: t.h1,
    description: t.sub,
    url: abs(`/${t.slug}`),
    procedureType: "https://schema.org/TherapeuticProcedure",
    bodyLocation: "Teeth, mouth and jaw",
    howPerformed: t.howText.join(" "),
    preparation: "Examination and consultation first; X-rays only if needed.",
    followup: t.aftercare.join(" "),
    status: "https://schema.org/EventScheduled",
    provider: { "@id": ID.org },
  };
}

export function medicalWebPage(t: Treatment) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": `${site.domain}/${t.slug}#webpage`,
    url: abs(`/${t.slug}`),
    name: t.metaTitle,
    description: t.metaDesc,
    inLanguage: "en-IN",
    about: { "@id": `${site.domain}/${t.slug}#procedure` },
    reviewedBy: { "@id": t.doctor === "parmod" ? ID.parmod : t.doctor === "ruchi" ? ID.ruchi : ID.org },
    lastReviewed: LAST_REVIEWED,
    dateModified: LAST_REVIEWED,
    isPartOf: { "@id": ID.website },
  };
}

export function treatmentsCollection() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${site.domain}/treatments#collection`,
    url: abs("/treatments"),
    name: "Dental treatments in Gurgaon",
    description: "All dental treatments at Dental Krafts, implants, root canals, kids' dentistry, braces, whitening and more.",
    inLanguage: "en-IN",
    isPartOf: { "@id": ID.website },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: treatments.length,
      itemListElement: treatments.map((t, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: t.name,
        url: abs(`/${t.slug}`),
      })),
    },
  };
}

/* --------------------------------- media --------------------------------- */

export type ReelLike = { file: string; title: string; poster?: string; who?: string; desc?: string; transcript?: string[] };

const DUR: Record<string, string> = {
  "reel-01.mp4": "PT60S", "reel-02.mp4": "PT41S", "reel-03.mp4": "PT43S", "reel-04.mp4": "PT62S",
  "reel-05.mp4": "PT54S", "reel-06.mp4": "PT60S", "reel-07.mp4": "PT28S", "reel-08.mp4": "PT36S",
  "reel-09.mp4": "PT2M21S", "reel-10.mp4": "PT2M3S",
};

const UPLOAD: Record<string, string> = { "reel-09.mp4": "2026-12-09", "reel-10.mp4": "2026-12-09" };

export function videoObject(r: ReelLike) {
  const poster = r.poster ?? `/images/reels/${r.file.replace(/\.mp4$/, "")}.webp`;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: r.title,
    description: r.desc ?? `${r.title}, a short explainer video from Dental Krafts, Gurgaon.`,
    thumbnailUrl: abs(poster),
    uploadDate: UPLOAD[r.file] ?? LAST_REVIEWED,
    duration: DUR[r.file] ?? "PT60S",
    contentUrl: abs(`/videos/${r.file}`),
    ...(r.transcript?.length ? { transcript: r.transcript.join(" ") } : {}),
    inLanguage: "en-IN",
    publisher: { "@id": ID.org },
  };
}

export function imageObject(c: Case) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    name: c.caption,
    caption: c.caption,
    contentUrl: abs(`/images/results/split/${c.file}__after.webp`),
    representativeOfPage: false,
    creditText: "Dental Krafts, shared with patient consent",
    creator: { "@id": ID.org },
    inLanguage: "en-IN",
  };
}

/* --------------------------------- blog ---------------------------------- */

export function articleNode(p: Post) {
  const doc = doctorById(p.author);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.excerpt,
    image: abs(p.image),
    author: { "@id": p.author === "parmod" ? ID.parmod : ID.ruchi, "@type": "Physician", name: doc.name, url: abs(doc.slug) },
    reviewedBy: { "@id": p.author === "parmod" ? ID.ruchi : ID.parmod },
    publisher: { "@id": ID.org },
    mainEntityOfPage: abs(`/blog/${p.slug}`),
    inLanguage: "en-IN",
    dateModified: LAST_REVIEWED,
  };
}

/* --------------------------------- guides -------------------------------- */

/** Person node for guide author/reviewer — links to the site-wide physician @ids. */
function guidePerson(id: DoctorKey) {
  const a = GUIDE_AUTHORS[id];
  return {
    "@type": "Person",
    "@id": id === "ruchi" ? ID.ruchi : ID.parmod,
    name: a.name,
    jobTitle: a.role,
    url: abs(a.url),
    image: abs(a.img),
    alumniOf: a.alumni.map((n) => ({ "@type": "CollegeOrUniversity", name: n })),
    worksFor: clinics.map((c) => ({ "@id": c.id === "sector53" ? ID.clinic53 : ID.clinic57 })),
  };
}

const guideListItems = (list: Guide[]) =>
  list.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/guides/${g.slug}`), name: g.title }));

/** /guides — CollectionPage + ItemList + BreadcrumbList, one @graph. */
export function guidesIndexGraph() {
  const url = abs("/guides");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "Patient guides from Dental Krafts",
        description: "Plain-language dental guides written by Dr Ruchi Goel and Dr Parmod Gulia, specialist dentists in Gurgaon.",
        isPartOf: { "@id": ID.website },
        about: { "@id": ID.org },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#list` },
        inLanguage: "en-IN",
      },
      { "@type": "ItemList", "@id": `${url}#list`, itemListElement: guideListItems(guidesByDate()) },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
          { "@type": "ListItem", position: 2, name: "Patient guides", item: url },
        ],
      },
    ],
  };
}

/** /guides/category/[category] — same shape as the index, filtered list. */
export function guideCategoryGraph(catSlug: string) {
  const cat = GUIDE_CATEGORIES.find((c) => c.slug === catSlug);
  const url = abs(`/guides/category/${catSlug}`);
  const list = guidesByDate().filter((g) => g.category === catSlug);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: `${cat?.name ?? "Guides"}, patient guides from Dental Krafts`,
        description: `Plain-language dental guides on ${(cat?.name ?? "dental care").toLowerCase()}, written and reviewed by the specialists at Dental Krafts, Gurgaon.`,
        isPartOf: { "@id": ID.website },
        about: { "@id": ID.org },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#list` },
        inLanguage: "en-IN",
      },
      { "@type": "ItemList", "@id": `${url}#list`, itemListElement: guideListItems(list) },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
          { "@type": "ListItem", position: 2, name: "Patient guides", item: abs("/guides") },
          { "@type": "ListItem", position: 3, name: cat?.name ?? catSlug, item: url },
        ],
      },
    ],
  };
}

/** /guides/[slug] — WebPage + MedicalWebPage/BlogPosting + BreadcrumbList + FAQPage. */
export function guideArticleGraph(g: Guide) {
  const url = abs(`/guides/${g.slug}`);
  const cat = GUIDE_CATEGORIES.find((c) => c.slug === g.category);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: g.title,
        description: g.dek,
        isPartOf: { "@id": ID.website },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        primaryImageOfPage: abs(g.image),
        inLanguage: "en-IN",
      },
      {
        "@type": ["MedicalWebPage", "BlogPosting"],
        "@id": `${url}#article`,
        headline: g.title,
        name: g.title,
        description: g.dek,
        url,
        mainEntityOfPage: { "@id": `${url}#webpage` },
        image: abs(g.image),
        datePublished: g.published,
        dateModified: g.modified,
        lastReviewed: g.modified,
        articleSection: cat?.name,
        wordCount: g.wordCount,
        about: { "@type": g.about.type, name: g.about.name, sameAs: g.about.sameAs },
        audience: { "@type": "PeopleAudience", audienceType: "Patient" },
        author: guidePerson(g.author),
        reviewedBy: guidePerson(g.reviewer),
        publisher: { "@id": ID.org },
        isPartOf: { "@id": ID.website },
        inLanguage: "en-IN",
        citation: g.sources.map((s) => s.url),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
          { "@type": "ListItem", position: 2, name: "Patient guides", item: abs("/guides") },
          { "@type": "ListItem", position: 3, name: cat?.name ?? g.category, item: abs(`/guides/category/${g.category}`) },
          { "@type": "ListItem", position: 4, name: g.title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: "en-IN",
        mainEntity: g.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}


/* -------------------------------- answers -------------------------------- */

/** /answers/[slug]: MedicalWebPage (speakable direct answer) + FAQPage + BreadcrumbList. */
export function answerGraph(a: Answer) {
  const url = abs(`/answers/${a.slug}`);
  const topic = ANSWER_TOPICS.find((t) => t.slug === a.topic);
  const doc = a.reviewer === "ruchi" ? ID.ruchi : ID.parmod;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${url}#webpage`,
        url,
        name: a.title,
        headline: a.title,
        description: a.description,
        abstract: a.quick,
        speakable: { "@type": "SpeakableSpecification", cssSelector: [".ans-direct"] },
        about: {
          "@type": a.about.type,
          name: a.about.name,
          ...(a.about.alternateName ? { alternateName: a.about.alternateName } : {}),
          ...(a.about.sameAs ? { sameAs: a.about.sameAs } : {}),
        },
        audience: { "@type": "PeopleAudience", audienceType: "Patient" },
        author: { "@id": ID.org },
        publisher: { "@id": ID.org },
        reviewedBy: { "@id": doc },
        datePublished: answerPublished(a),
        dateModified: answerReviewed(a),
        lastReviewed: answerReviewed(a),
        isPartOf: { "@id": ID.website },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage: "en-IN",
        citation: a.sources.map((s) => s.url),
        relatedLink: [abs(a.primary.href)],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: "en-IN",
        mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
          { "@type": "ListItem", position: 2, name: "Patient answers", item: abs("/answers") },
          { "@type": "ListItem", position: 3, name: topic?.name ?? a.topic, item: abs(`/answers#${a.topic}`) },
          { "@type": "ListItem", position: 4, name: a.title, item: url },
        ],
      },
    ],
  };
}

/** /answers hub: CollectionPage + ItemList + BreadcrumbList. */
export function answersHubGraph() {
  const url = abs("/answers");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "Patient answers from Dental Krafts",
        description: "Short, plain answers to the questions patients ask most, reviewed by Dr. Ruchi Goel and Dr. Parmod Gulia, Dental Krafts, Gurugram.",
        isPartOf: { "@id": ID.website },
        about: { "@id": ID.org },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#list` },
        inLanguage: "en-IN",
      },
      {
        "@type": "ItemList",
        "@id": `${url}#list`,
        itemListElement: ANSWERS.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/answers/${a.slug}`), name: a.title })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
          { "@type": "ListItem", position: 2, name: "Patient answers", item: url },
        ],
      },
    ],
  };
}

/* ------------------------------- rendering ------------------------------- */

export function JsonLd({ data }: { data: object | object[] }): ReactElement {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
