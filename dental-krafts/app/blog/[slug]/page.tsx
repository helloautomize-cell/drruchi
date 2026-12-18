import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { posts, postBySlug, POST_TREATMENTS } from "@/content/posts";
import { PatientAnswers } from "@/components/patient-answers";
import { answersFor, type Answer } from "@/content/answers";
import { doctorById } from "@/content/doctors";
import { treatments } from "@/content/treatments";
import { site } from "@/content/site";
import { JsonLd, articleNode, breadcrumb } from "@/lib/schema";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();
  const desc = p.excerpt.replace(/[“”]/g, '"').slice(0, 155);
  return {
    title: `${p.title} | Dental Krafts`.length <= 60 ? p.title : { absolute: p.title },
    description: desc,
    alternates: { canonical: `/blog/${p.slug}` },
  };
}


export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();

  const doc = doctorById(p.author);
  const headings = p.body.filter((l) => l.startsWith("## ")).map((l) => l.slice(3));
  const related = POST_TREATMENTS[p.category].slice(0, 4)
    .map((s) => treatments.find((t) => t.slug === s))
    .filter(Boolean);

  const more = posts.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 4);
  const pa: Answer[] = [];
  for (const t of POST_TREATMENTS[p.category]) for (const a of answersFor(`/${t}`)) if (!pa.includes(a) && pa.length < 4) pa.push(a);

  const LD = [
    articleNode(p),
    breadcrumb([["Home", "/"], ["Blog", "/blog"], [p.title, `/blog/${p.slug}`]]),
  ];

  return (
    <>
      <section className="ihero"><div className="wrap">
        <div className="crumb"><Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / {p.category}</div>
        <div className="g" style={{ gridTemplateColumns: "minmax(0,1fr)" }}>
          <div>
            <span className="eyebrow"><Icon name="quote" cls="ic ic-sm" /> {p.category}</span>
            <h1 className="d" style={{ fontSize: "clamp(34px,4.4vw,60px)", maxWidth: "20ch" }}>{p.title}</h1>
            <p className="sub" style={{ marginBottom: 0 }}>By {doc.name} · {p.readingMin} min read</p>
          </div>
        </div>
      </div></section>

      <section className="sp"><div className="wrap" style={{ maxWidth: 820 }}>
        {headings.length >= 3 && (
          <nav className="toc" aria-label="Contents">
            <b>In this article</b>
            {headings.map((h, i) => <a key={i} href={`#s${i}`}>{h}</a>)}
          </nav>
        )}
        <div className="prose">
          {p.body.map((l, i) => {
            if (l.startsWith("## ")) {
              const idx = headings.indexOf(l.slice(3));
              return <h2 key={i} id={`s${idx}`}>{l.slice(3)}</h2>;
            }
            return <p key={i}>{l}</p>;
          })}
        </div>

        {/* Mid-article CTA */}
        <div className="band2" style={{ margin: "34px 0" }}>
          <div>
            <h2 className="d" style={{ fontSize: "clamp(26px,3vw,40px)" }}>Rather ask <em>a dentist?</em></h2>
            <p>A consultation answers your own questions, with a written plan.</p>
          </div>
          <div className="cta" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><a className="btn btn-wa" href={site.whatsappLink} target="_blank" rel="noopener"><Icon name="whatsapp" cls="ic ic-sm" /> Ask on WhatsApp</a><Link className="btn btn-w" href="/contact-us">Book a visit <span className="bic"><Icon name="arrow-right" cls="ic ic-sm" /></span></Link></div>
        </div>

        {related.length > 0 && (
          <div className="rel">
            <span className="chip">Related treatments:</span>
            {related.map((t) => <Link key={t!.slug} className="chip" href={`/${t!.slug}`}>{t!.name}</Link>)}
            <Link className="chip" href="/treatments">All treatments</Link>
          </div>
        )}

        <PatientAnswers items={pa} id={`pa-${p.slug}`} />
        {more.length > 0 && (
          <section className="ans-pa" aria-labelledby={`mr-${p.slug}`}>
            <h2 id={`mr-${p.slug}`} className="gd-bh2 gd-small-h">More on {p.category.toLowerCase()}</h2>
            <ul className="gd-rel ans-rel">
              {more.map((x) => <li key={x.slug}><Icon name="arrow-right" cls="ic ic-sm" /><Link href={`/blog/${x.slug}`}>{x.title}</Link></li>)}
            </ul>
          </section>
        )}

        <div className="authorbox">
          <Image sizes="(max-width: 768px) 100vw, 760px" src={doc.portrait} width={1055} height={1318} alt={doc.name} />
          <span>
            <b>{doc.name}</b>
            <span>{doc.degree}</span>
            <Link className="link" href={doc.slug} style={{ marginTop: 6 }}>Full profile <Icon name="arrow-right" cls="ic ic-sm" /></Link>
          </span>
        </div>
        <p className="mrev"><Icon name="shield-check" cls="ic" /> Written and medically reviewed by {doc.name}, {doc.role} · Last updated October 2026.</p>
      </div></section>

      <JsonLd data={LD} />
    </>
  );
}
