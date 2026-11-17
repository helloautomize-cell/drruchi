import Link from "next/link";
import { Icon } from "./icons";
import { ANSWER_TOPICS, type Answer } from "@/content/answers";

/** "Patient answers" link block for treatment, guide and profile pages. Server component. */
export function PatientAnswers({ items, heading = "Patient answers", id = "patient-answers" }: { items: Answer[]; heading?: string; id?: string }) {
  if (!items.length) return null;
  return (
    <section className="ans-pa" aria-labelledby={id}>
      <h2 id={id} className="gd-bh2 gd-small-h">{heading}</h2>
      <ul className="gd-rel ans-rel">
        {items.map((a) => (
          <li key={a.slug}><Icon name={ANSWER_TOPICS.find((t) => t.slug === a.topic)!.icon} cls="ic ic-sm" /><Link href={`/answers/${a.slug}`}>{a.title}</Link></li>
        ))}
        <li><Icon name="arrow-right" cls="ic ic-sm" /><Link href="/answers">All patient answers</Link></li>
      </ul>
    </section>
  );
}
