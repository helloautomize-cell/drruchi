import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { Eb } from "@/components/bits";
import { BookBand } from "@/components/guides";
import { answersByTopic, ANSWERS } from "@/content/answers";
import { JsonLd, answersHubGraph } from "@/lib/schema";

export const ensureStatic = "navigation";

export const metadata: Metadata = {
  title: { absolute: "Patient Answers: Dental Questions | Dental Krafts" },
  description: "Short, plain answers to the dental questions patients ask most, reviewed by Dr. Ruchi Goel and Dr. Parmod Gulia, Dental Krafts, Sector 53 and 57, Gurugram.",
  alternates: { canonical: "/answers" },
};

export default function AnswersHub() {
  const groups = answersByTopic();
  return (
    <>
      <section className="gd-ahero ans-hero"><div className="wrap">
        <nav className="gd-crumb" aria-label="Breadcrumb"><ol>
          <li><Link href="/">Home</Link></li>
          <li aria-current="page">Patient answers</li>
        </ol></nav>
        <div className="gd-ahero-g"><div className="gd-ahero-t">
          <Eb>Patient answers</Eb>
          <h1 className="d gd-ah1">Answers to the questions patients ask us</h1>
          <p className="lead gd-dek">{ANSWERS.length} short pages, each starting with a direct answer, reviewed by Dr. Ruchi Goel, prosthodontist, and Dr. Parmod Gulia, paediatric dentist, at Dental Krafts, Gurugram.</p>
          <ul className="ans-jump">{groups.map((g) => <li key={g.slug}><a href={`#${g.slug}`}><Icon name={g.icon} cls="ic ic-sm" />{g.name}</a></li>)}</ul>
        </div></div>
      </div></section>
      <section className="sec ans-hub"><div className="wrap">
        {groups.map((g) => (
          <section key={g.slug} id={g.slug} className="ans-group" aria-labelledby={`h-${g.slug}`}>
            <div className="ans-group-h">
              <span className="ans-badge" aria-hidden="true"><Icon name={g.icon} cls="ic" /></span>
              <div><h2 className="d gd-h2" id={`h-${g.slug}`}>{g.name}</h2><p>{g.line}</p></div>
            </div>
            <ul className="ans-cards">
              {g.items.map((a) => (
                <li key={a.slug}><Link href={`/answers/${a.slug}`}><b>{a.title}</b><span>{a.description}</span><i>Read the answer <Icon name="arrow-right" cls="ic ic-sm" /></i></Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div></section>
      <BookBand id="bk-answers" />
      <JsonLd data={answersHubGraph()} />
    </>
  );
}
