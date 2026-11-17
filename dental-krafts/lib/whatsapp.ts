import { site } from "@/content/site";

/** International digits only — derived from the single configured contact
    number so components never carry a typed copy of it. */
export const WA_NUMBER = site.whatsapp.replace(/\D/g, "");

/** wa.me link with a prefilled message. */
export function waUrl(text: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}
