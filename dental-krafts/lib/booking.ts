import { site } from "@/content/site";
import { waUrl } from "./whatsapp";

const DOMAIN = site.domain.replace(/^https?:\/\//, "");

export const NAME_ERR = "Please enter your name.";
export const PHONE_ERR = "Please enter a 10-digit mobile number.";

/** The validation rules the booking forms have always used. Returns the error text or "". */
export function validateBooking({ name, phone }: { name: string; phone: string }): string {
  if (!name.trim()) return NAME_ERR;
  if (phone.replace(/\D/g, "").length !== 10) return PHONE_ERR;
  return "";
}

/** Trims, collapses whitespace, removes line breaks and WhatsApp markup chars, caps at 200. */
const clean = (v: string) =>
  v.replace(/[\r\n*_~`]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 200);

/**
 * Builds the wa.me link for a booking request. `lines` are [visible label, value]
 * pairs in form order; empty values are dropped. Whole message is capped at 1,500.
 */
export function bookingWhatsappUrl(lines: [string, string][]): string {
  const body = lines
    .map(([l, v]) => [l.replace(/\?$/, ""), clean(v)] as const)
    .filter(([, v]) => v)
    .map(([l, v]) => `*${l}:* ${v}`);
  const msg = [
    `Hello ${site.name}, I would like to request an appointment.`,
    "",
    ...body,
    "",
    `Sent from ${DOMAIN}`,
  ]
    .join("\n")
    .slice(0, 1500);
  return waUrl(msg);
}

/**
 * Opens WhatsApp. Call synchronously inside a submit/click handler so the user
 * gesture survives: on touch/small screens the app opens in place, elsewhere a
 * new tab; falls back to a same-tab navigation if the popup is blocked.
 */
export function openWhatsApp(url: string) {
  if (window.matchMedia("(pointer: coarse)").matches) {
    window.location.href = url;
  } else {
    const w = window.open(url, "_blank", "noopener,noreferrer");
    if (!w) window.location.href = url;
  }
}
