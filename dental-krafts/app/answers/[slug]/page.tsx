import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { GuideBlocks, BookBand, Inline, fmtLong } from "@/components/guides";
import { GuideToc, ShareButtons } from "@/components/guides-client";
import { GUIDE_AUTHORS } from "@/content/guides";
import { ANSWERS, ANSWER_TOPICS, answerPublished, answerReviewed, answerIcon, getAnswer } from "@/content/answers";
import { site } from "@/content/site";
import { JsonLd, answerGraph } from "@/lib/schema";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return ANSWERS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getAnswer(slug);
  if (!a) notFound();
  return { title: { absolute: a.seoTitle }, description: a.description, alternates: { canonical: `/answers/${a.slug}` } };
}

const words = (s: string) => s.split(/\s+/).length;

export default async function AnswerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getAnswer(slug);
  if (!a) notFound();

  const topic = ANSWER_TOPICS.find((t) => t.slug === a.topic)!;
  const rev = GUIDE_AUTHORS[a.reviewer];
  const published = answerPublished(a);
  const reviewed = answerReviewed(a);
  const url = `${site.domain}/answers/${a.slug}`;
  const related = a.related.map(getAnswer).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const sameTopic = ANSWERS.filter((x) => x.topic === a.topic && x.slug !== a.slug && !a.related.includes(x.slug)).slice(0, 3);
  const total = words(a.quick) + a.body.reduce((n, b) => n + ("text" in b ? words(b.text) : "items" in b ? words(b.items.join(" ")) : 0), 0) + a.faq.reduce((n, f) => n + words(f.q + " " + f.a), 0);
  const mins = Math.max(3, Math.round(total / 220));
  const toc = [
    { id: "direct-answer", label: "Short answer" },
    ...a.body.filter((b) => b.type === "h2").map((s) => ({ id: (s as { id: string }).id, label: (s as { text: string }).text })),
    { id: "faq", label: "Common questions" },
    { id: "related-questions", label: "Related questions" },
    { id: "sources", label: "Sources" },
  ];

  return (
    <>
      <section className="gd-ahero ans-hero"><div className="wrap">
        <nav className="gd-crumb" aria-label="Breadcrumb"><ol>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/answers">Patient answers</Link></li>
          <li><Link href={`/answers#${topic.slug}`}>{topic.name}</Link></li>
          <li aria-current="page">{a.title}</li>
        </ol></nav>
        <div className="gd-ahero-g">
          <div className="gd-ahero-t">
            <Link className="gd-cat ans-cat" href={`/answers#${topic.slug}`}><Icon name={topic.icon} cls="ic ic-sm" />{topic.name}</Link>
            <h1 className="d gd-ah1" id={`t-${a.slug}`}>{a.title}</h1>
            <div className="gd-byline">
              <div className="gd-faces"><Image src={rev.img} alt="" width={48} height={48} /></div>
              <p>Prepared by the Dental Krafts team<br />Medically reviewed and approved by <Link href={rev.url}>{rev.name}</Link>, {rev.role}</p>
            </div>
            <p className="gd-meta"><span>Published <time dateTime={published}>{fmtLong(published)}</time></span><span>Reviewed <time dateTime={reviewed}>{fmtLong(reviewed)}</time></span><span>{mins} min read</span></p>
            <details className="gd-mtoc"><summary>On this page <Icon name="chevron-down" cls="ic ic-sm" /></summary><ol>{toc.map((l) => <li key={l.id}><a href={`#${l.id}`}>{l.label}</a></li>)}</ol></details>
          </div>
        </div>
      </div></section>

      <article className="gd-art" aria-labelledby={`t-${a.slug}`}>
      <div className="wrap gd-body">
        <GuideToc links={toc} url={url} title={a.title} />
        <div className="gd-prose">
          <aside className="ans-who" aria-label="Who this page is for">
            <Icon name="user-heart" cls="ic" />
            <p><b>Who this page is for:</b> {a.who}</p>
          </aside>
          <aside className="gd-quick ans-direct" id="direct-answer" aria-label="Short answer">
            <p className="gd-quick-h"><span className="tri" aria-hidden="true"><i /><i /><i /></span>Short answer</p>
            <p><Inline text={a.quick} /></p>
          </aside>
          {a.urgent && (
            <aside className="ans-urgent" role="note" aria-label="When to get urgent help">
              <Icon name="tooth-alert" cls="ic" />
              <div><p className="ans-urgent-h">When to get urgent help</p><p>{a.urgent}</p></div>
            </aside>
          )}
          <p className="ans-supports"><Icon name="arrow-right" cls="ic ic-sm" />Related on our site: <Link href={a.primary.href}>{a.primary.name}</Link></p>
          <GuideBlocks g={a} />
          <section className="gd-faq" id="faq" aria-labelledby={`fq-${a.slug}`}>
            <h2 id={`fq-${a.slug}`} className="gd-bh2">Common questions</h2>
            {a.faq.map((f, i) => (
              <details key={i}><summary><h3>{f.q}</h3><span className="gd-pl"><Icon name="plus" cls="ic ic-sm" /></span></summary><p>{f.a}</p></details>
            ))}
          </section>
          <section id="related-questions" aria-labelledby={`rq-${a.slug}`}>
            <h2 id={`rq-${a.slug}`} className="gd-bh2 gd-small-h">Related questions</h2>
            <ul className="gd-rel ans-rel">
              {[...related, ...sameTopic].map((r) => (
                <li key={r.slug}><Icon name={answerIcon(r)} cls="ic ic-sm" /><Link href={`/answers/${r.slug}`}>{r.title}</Link></li>
              ))}
            </ul>
          </section>
          <aside className="ans-author" aria-label="About this page">
            <Image src={rev.img} alt={rev.name} width={56} height={56} loading="lazy" />
            <div>
              <p><b>About this page.</b> Prepared by the Dental Krafts team and medically reviewed and approved by <Link href={rev.url}>{rev.name}</Link>, {rev.cred}, {rev.reg}. Read our <Link href="/editorial-policy">editorial policy</Link>.</p>
            </div>
          </aside>
          <section className="gd-src" id="sources" aria-labelledby={`sq-${a.slug}`}>
            <h2 id={`sq-${a.slug}`} className="gd-bh2 gd-small-h">Sources</h2>
            <ol>{a.sources.map((s, i) => <li key={i}><a href={s.url} rel="noopener" target="_blank">{s.title}</a> <span>· {s.site}</span></li>)}</ol>
          </section>
          <div className="gd-disc">
            <p>This page is general information and does not replace an examination by a dentist. If you are in pain or have swelling, call either clinic.</p>
            <ShareButtons url={url} title={a.title} />
          </div>
        </div>
        <aside className="gd-rail" aria-label="Related">
          <div className="gd-rail-card gd-rail-a">
            <p className="gd-kick">Medically reviewed by</p>
            <div className="gd-rail-ah"><Image src={rev.img} alt={rev.name} width={56} height={56} loading="lazy" /><div><b>{rev.name}</b><small>{rev.role}</small></div></div>
            <p className="gd-rail-x">{rev.cred}. {rev.reg}.</p>
            <Link className="tl" href={rev.url}>Full profile <Icon name="arrow-right" cls="ic ic-sm" /></Link>
          </div>
          <div className="gd-rail-card gd-rail-a">
            <p className="gd-kick">Book a visit</p>
            <p className="gd-rail-x">Sector 53 and Sector 57, Gurugram. Open every day except Wednesday.</p>
            <Link className="btn btn-p btn-sm" href="/contact-us">Book a consultation</Link>
            <Link className="tl" href={a.primary.href}>{a.primary.name} <Icon name="arrow-right" cls="ic ic-sm" /></Link>
          </div>
        </aside>
      </div>
      </article>

      <BookBand id={`bk-${a.slug}`} />
      <JsonLd data={answerGraph(a)} />
    </>
  );
}
