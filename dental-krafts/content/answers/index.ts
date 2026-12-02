import { A1 } from "./a1-choosing";
import { A2 } from "./a2-missing";
import { A3 } from "./a3-saving";
import { A4 } from "./a4-pain";
import { A5 } from "./a5-gums";
import { A6 } from "./a6-smile";
import { A7 } from "./a7-children";
import { A8 } from "./a8-november-1";
import { A9 } from "./a9-november-2";
import { A10 } from "./a10-november-3";
import { ANSWER_TOPICS, type Answer } from "./types";

export * from "./types";

export const ANSWERS: Answer[] = [...A1, ...A2, ...A3, ...A4, ...A5, ...A6, ...A7, ...A8, ...A9, ...A10];

/** Date the doctors approved the text. Set on approval; drives datePublished. */
export const ANSWERS_PUBLISHED = "2026-11-17";
/** Date of the last medical review. */
export const ANSWERS_REVIEWED = "2026-11-17";

/** Publish and review dates for one answer: its own date if set, else the batch dates. */
export const answerPublished = (a: Answer) => a.published ?? ANSWERS_PUBLISHED;
export const answerReviewed = (a: Answer) => a.published ?? ANSWERS_REVIEWED;

/** Icon for an answer in lists: its own icon if set, else its topic icon. */
export const answerIcon = (a: Answer) => a.icon ?? ANSWER_TOPICS.find((t) => t.slug === a.topic)!.icon;

export const getAnswer = (slug: string) => ANSWERS.find((a) => a.slug === slug);
export const answersByTopic = () =>
  ANSWER_TOPICS.map((t) => ({ ...t, items: ANSWERS.filter((a) => a.topic === t.slug) }));

/** Treatment pages with no answer of their own borrow a close one. */
const ALIAS: Record<string, string> = { "/cosmetic-dentistry": "/smile-makeover", "/full-mouth-rehabilitation": "/full-mouth-rehabilitation" };

/** Answers that support a given site path (treatment page, guide or profile), max 4:
 *  answers whose primary page it is, then their related answers. */
export function answersFor(path: string, max = 4): Answer[] {
  const p = ALIAS[path] ?? path;
  const direct = ANSWERS.filter((a) => a.primary.href === p);
  const out = [...direct];
  for (const a of direct) for (const r of a.related) {
    const x = getAnswer(r);
    if (x && !out.includes(x)) out.push(x);
  }
  return out.slice(0, max);
}

/** Answers reviewed by a doctor, for the profile pages. */
export const answersReviewedBy = (k: Answer["reviewer"]) => ANSWERS.filter((a) => a.reviewer === k);

/** Plain-text version of an answer for llms-full.txt. */
const strip = (t: string) => t.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
export function answerPlainText(a: Answer): string {
  const out: string[] = [`Short answer: ${a.quick}`];
  if (a.urgent) out.push(`When to get urgent help: ${a.urgent}`);
  for (const b of a.body) {
    if (b.type === "h2") out.push(`\n### ${b.text}`);
    else if (b.type === "ul" || b.type === "ol") out.push(b.items.map((i) => `- ${strip(i)}`).join("\n"));
    else if (b.type === "table") out.push([b.cols.join(" | "), ...b.rows.map((r) => r.map(strip).join(" | "))].join("\n"));
    else if ("text" in b) out.push(strip(b.text));
  }
  out.push("\n### Common questions");
  for (const f of a.faq) out.push(`- Q: ${f.q}\n  A: ${f.a}`);
  return out.join("\n");
}
