// Patient answers: question-led pages at /answers/<slug>.
// Body blocks reuse the guide block format. Inline markup: **bold** and [label](/path).
import type { GuideBlock, DoctorKey } from "@/content/guides";

export type AnswerTopic =
  | "choosing"
  | "missing-teeth"
  | "saving-teeth"
  | "pain-emergencies"
  | "tooth-wear"
  | "checkups-gums"
  | "medical-conditions"
  | "smile-straightening"
  | "children";

export type Answer = {
  slug: string;
  topic: AnswerTopic;
  /** Icon from the sprite shown beside this answer in lists. Defaults to the topic icon. */
  icon?: string;
  /** Publish date (ISO). Defaults to ANSWERS_PUBLISHED. */
  published?: string;
  /** H1, phrased as the patient's question. */
  title: string;
  /** <title>, 60 characters or fewer. */
  seoTitle: string;
  /** Meta description, 155 characters or fewer. */
  description: string;
  /** "Who this page is for", one sentence. */
  who: string;
  /** Direct answer, 40 to 70 words. Speakable target. */
  quick: string;
  reviewer: DoctorKey;
  about: { type: string; name: string; alternateName?: string[]; sameAs?: string[] };
  /** The existing page this answer supports. */
  primary: { name: string; href: string };
  /** Optional "get help now" note shown under the direct answer. */
  urgent?: string;
  body: GuideBlock[];
  faq: { q: string; a: string }[];
  sources: { title: string; url: string; site: string }[];
  /** Slugs of related answers. */
  related: string[];
};

export const ANSWER_TOPICS: { slug: AnswerTopic; name: string; icon: string; line: string }[] = [
  { slug: "choosing", name: "Choosing a dentist and our clinics", icon: "user-heart", line: "Who the dentists are, where the clinics are, which kind of dentist you need, and planning, paying for and feeling calm about treatment." },
  { slug: "missing-teeth", name: "Missing teeth", icon: "tooth-implant", line: "Implants, bridges, dentures and fixed teeth for a full jaw." },
  { slug: "saving-teeth", name: "Saving a tooth", icon: "tooth-root", line: "Fillings, root canals and crowns, and when a tooth can be saved." },
  { slug: "pain-emergencies", name: "Pain and emergencies", icon: "tooth-alert", line: "Toothache, swelling, and broken or knocked-out teeth." },
  { slug: "tooth-wear", name: "Sensitivity, grinding and tooth wear", icon: "cracked-tooth", line: "Sensitive teeth, night grinding, daytime clenching and thin or worn enamel." },
  { slug: "checkups-gums", name: "Check-ups, cleaning and gums", icon: "dental-mirror", line: "Routine check-ups, X-rays, home care, bleeding gums, mouth ulcers and wisdom teeth." },
  { slug: "medical-conditions", name: "Dental care with medical conditions", icon: "heart", line: "Pregnancy, diabetes, blood pressure, regular medicines and dental care for older parents." },
  { slug: "smile-straightening", name: "Smile and straightening", icon: "smile", line: "Smile makeovers, veneers, whitening, aligners and braces." },
  { slug: "children", name: "Children's teeth", icon: "child", line: "First visits, milk teeth, prevention, habits, sport and children with special needs." },
];

// Block helpers keep the content files short.
export const lead = (text: string): GuideBlock => ({ type: "lead", text });
export const p = (text: string): GuideBlock => ({ type: "p", text });
export const h2 = (id: string, text: string): GuideBlock => ({ type: "h2", id, text });
export const ul = (...items: string[]): GuideBlock => ({ type: "ul", items });
export const ol = (...items: string[]): GuideBlock => ({ type: "ol", items });
export const note = (text: string): GuideBlock => ({ type: "callout", text });
export const table = (caption: string, cols: string[], rows: string[][]): GuideBlock => ({ type: "table", caption, cols, rows });

/** Emergency wording used on pain and swelling pages. */
export const URGENT =
  "Go to a hospital emergency department now, or call 112, if facial swelling is spreading, you have a fever with swelling, or you find it hard to breathe, swallow or open your mouth. The same applies after a head or jaw injury. For other dental problems during clinic hours, call Dental Krafts: Sector 53 on +91 98104 48720 or Sector 57 on +91 95992 52018. Both clinics are closed on Wednesdays.";

/** Shared sources. */
export const SRC = {
  nhsToothache: { title: "Toothache", url: "https://www.nhs.uk/conditions/toothache/", site: "NHS" },
  nhsAbscess: { title: "Dental abscess", url: "https://www.nhs.uk/conditions/dental-abscess/", site: "NHS" },
  nhsRct: { title: "Root canal treatment", url: "https://www.nhs.uk/conditions/root-canal-treatment/", site: "NHS" },
  nhsGum: { title: "Gum disease", url: "https://www.nhs.uk/conditions/gum-disease/", site: "NHS" },
  nhsWisdom: { title: "Wisdom tooth removal", url: "https://www.nhs.uk/conditions/wisdom-tooth-removal/", site: "NHS" },
  nhsDentures: { title: "Dentures (false teeth)", url: "https://www.nhs.uk/conditions/dentures/", site: "NHS" },
  nhsWhitening: { title: "Teeth whitening", url: "https://www.nhs.uk/conditions/teeth-whitening/", site: "NHS" },
  niceCg19: { title: "Dental checks: intervals between oral health reviews (CG19)", url: "https://www.nice.org.uk/guidance/cg19", site: "NICE, 2004" },
  niceTa1: { title: "Guidance on the extraction of wisdom teeth (TA1)", url: "https://www.nice.org.uk/guidance/ta1", site: "NICE, 2000" },
  cochraneWisdom: { title: "Surgical removal versus retention for the management of asymptomatic disease-free impacted wisdom teeth", url: "https://doi.org/10.1002/14651858.CD003879.pub5", site: "Cochrane Review, Ghaedi et al., 2020" },
  cochraneScale: { title: "Routine scale and polish for periodontal health in adults", url: "https://doi.org/10.1002/14651858.CD004625.pub5", site: "Cochrane Review, Lamont et al., 2018" },
  cochraneVarnish: { title: "Fluoride varnishes for preventing dental caries in children and adolescents", url: "https://doi.org/10.1002/14651858.CD002279.pub2", site: "Cochrane Review, Marinho et al., 2013" },
  cochraneSealant: { title: "Sealants for preventing dental caries in the permanent teeth", url: "https://doi.org/10.1002/14651858.CD001830.pub5", site: "Cochrane Review, Ahovuo-Saloranta et al., 2017" },
  iadtAvulsion: { title: "IADT guidelines for the management of traumatic dental injuries: 2. Avulsion of permanent teeth", url: "https://doi.org/10.1111/edt.12573", site: "Dental Traumatology, Fouad et al., 2020" },
  iadtPrimary: { title: "IADT guidelines for the management of traumatic dental injuries: 3. Injuries in the primary dentition", url: "https://doi.org/10.1111/edt.12576", site: "Dental Traumatology, Day et al., 2020" },
  iadtFractures: { title: "IADT guidelines for the management of traumatic dental injuries: 1. Fractures and luxations", url: "https://doi.org/10.1111/edt.12578", site: "Dental Traumatology, Bourguignon et al., 2020" },
  perioClass: { title: "Periodontitis: consensus report of workgroup 2 of the 2017 World Workshop", url: "https://doi.org/10.1002/JPER.17-0721", site: "Journal of Periodontology, Papapanou et al., 2018" },
  efpS3: { title: "Treatment of stage I–III periodontitis: the EFP S3 level clinical practice guideline", url: "https://doi.org/10.1111/jcpe.13290", site: "Journal of Clinical Periodontology, Sanz et al., 2020" },
  adaAntibiotics: { title: "Evidence-based clinical practice guideline on antibiotic use for the urgent management of pulpal- and periapical-related dental pain and intraoral swelling", url: "https://doi.org/10.1016/j.adaj.2019.08.020", site: "JADA, Lockhart et al., 2019" },
  euWhitening: { title: "Council Directive 2011/84/EU (tooth whitening products)", url: "https://eur-lex.europa.eu/eli/dir/2011/84/oj", site: "Official Journal of the European Union, 2011" },
  aapdPolicies: { title: "Oral health policies and recommendations (Reference Manual)", url: "https://www.aapd.org/research/oral-health-policies--recommendations/", site: "American Academy of Pediatric Dentistry" },
  aapdPerinatal: { title: "Perinatal and infant oral health care", url: "https://www.aapd.org/media/Policies_Guidelines/BP_PerinatalOralHealthCare.pdf", site: "American Academy of Pediatric Dentistry" },
  aapdBehaviour: { title: "Behavior guidance for the pediatric dental patient", url: "https://www.aapd.org/media/Policies_Guidelines/BP_BehavGuide.pdf", site: "American Academy of Pediatric Dentistry" },
  aapdShcn: { title: "Management of dental patients with special health care needs", url: "https://www.aapd.org/media/Policies_Guidelines/BP_SHCN.pdf", site: "American Academy of Pediatric Dentistry" },
  mouthHealthy: { title: "MouthHealthy: oral health information for patients", url: "https://www.mouthhealthy.org/", site: "American Dental Association" },
  aae: { title: "Patient information on root canal treatment", url: "https://www.aae.org/patients/", site: "American Association of Endodontists" },
  bos: { title: "Patient information on orthodontic treatment and retainers", url: "https://www.bos.org.uk/", site: "British Orthodontic Society" },
  aao: { title: "Orthodontic check-up by age 7", url: "https://aaoinfo.org/", site: "American Association of Orthodontists" },
  mcgill: { title: "The McGill consensus statement on overdentures", url: "https://pubmed.ncbi.nlm.nih.gov/?term=McGill+consensus+statement+on+overdentures", site: "Feine et al., 2002" },
  who2022: { title: "Global oral health status report", url: "https://www.who.int/publications/i/item/9789240061484", site: "World Health Organization, 2022" },
  aha2021: { title: "Prevention of viridans group streptococcal infective endocarditis: a scientific statement", url: "https://doi.org/10.1161/CIR.0000000000000969", site: "American Heart Association, Wilson et al., 2021" },
  iti: { title: "Education and consensus statements on dental implants", url: "https://www.iti.org/", site: "International Team for Implantology" },
  ngRct: { title: "Outcome of primary root canal treatment: systematic review of the literature, part 1", url: "https://pubmed.ncbi.nlm.nih.gov/?term=Ng+Mann+Rahbaran+Gulabivala+outcome+of+primary+root+canal+treatment+systematic+review", site: "International Endodontic Journal, Ng et al., 2007" },
} as const;
