import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { ReelCard } from "@/components/media";
import { CtaBand, Eb } from "@/components/bits";
import { StoriesFilter } from "@/components/stories-filter";
import { PatientSmiles } from "@/components/patient-smiles";
import { TmProvider, TmTile, TmFan, TmInk, TmWatch } from "@/components/testimonials";
import { reviews } from "@/content/reviews";
import { testimonials, tmPhotos } from "@/content/testimonials";
import { treatments } from "@/content/treatments";
import { ratings } from "@/data/ratings";
import { site } from "@/content/site";
import { JsonLd, breadcrumb } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: "Patient Testimonials & Video Stories | Dentalkrafts Gurgaon" },
  description:
    "Watch real patients talk about their implants, bridges and dental care at Dentalkrafts, Gurgaon. Video testimonials, photos and verified reviews, rated 5.0 on Practo and 4.9+ on Google.",
  alternates: { canonical: "/patient-stories" },
};

const YT = [
  { id: "AUyywhtjBjo", title: "Patient testimonial" },
  { id: "boqpk0vKBAo", title: "Happy patient testimonial" },
  { id: "CDK7IF63PZQ", title: "Best dental implant in Gurgaon" },
];

const DOC = { ruchi: ["Dr Ruchi Goel", "/dr-ruchi-goel"], parmod: ["Dr Parmod Gulia", "/dr-parmod-gulia"] } as const;
const tName = (slug: string) => treatments.find((t) => t.slug === slug)?.name ?? slug;
const T = (id: string) => testimonials.find((t) => t.id === id)!;

export default function PatientStories() {
  const us = T("usa-visitor"), imp = T("implant-patient"), imt = T("imtiyaz-ahmed");
  return (
    <TmProvider>
      {/* 1 · Hero: headline left, fanned video stack right */}
      <section className="tm-hero"><div className="wrap">
        <div className="tm-hl">
          <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><i>/</i><span>Patient stories</span></nav>
          <Eb>Patient stories</Eb>
          <h1 className="d h1x" data-split>In their <em>own voices.</em></h1>
          <p className="sub rise" style={{ ["--rd" as string]: "120ms" }}>Recorded at our Gurgaon clinics, unscripted, and shared with each patient&apos;s consent. Press play on any story.</p>
          <div className="row rise" style={{ ["--rd" as string]: "180ms" }}>
            <TmWatch id="implant-patient">Watch the stories</TmWatch>
            <Link className="btn btn-w" href="/contact-us">Book a visit <Icon name="arrow-right" cls="ic ic-sm" /></Link>
          </div>
          <dl className="tm-stats rise" style={{ ["--rd" as string]: "240ms" }}>
            <div><dt>Practo</dt><dd><b className="tnum">{ratings.practo.value}</b><span>1,000+ patient stories</span></dd></div>
            <div><dt>Google</dt><dd><b className="tnum">{ratings.google.shortValue}</b><span>{ratings.google.countLabel}</span></dd></div>
            <div><dt>Justdial</dt><dd><b className="tnum">{ratings.justdial.value}</b><span>{ratings.justdial.count} ratings</span></dd></div>
          </dl>
        </div>
        <TmFan />
      </div></section>

      {/* 2 · Bento */}
      <section className="sec tm-bsec"><div className="wrap">
        <div className="sh">
          <Eb r>Video stories</Eb>
          <h2 className="d h2" data-split>Press play. <em>Hear it straight.</em></h2>
          <p className="lead" data-r data-delay="140">Hover a story to preview it, click to watch with the full transcript. Both our dentists, two clinics, one standard of care.</p>
        </div>
        <div className="tm-bento" data-r="stagger">
          <TmTile id="imtiyaz-ahmed" cls="tm-ba" sizes="(max-width: 768px) 50vw, 400px" />
          <figure className="tm-bq tm-bb">
            <Icon name="quote" cls="ic ic-lg" />
            <blockquote className="d">{us.quote}</blockquote>
            <figcaption><b>{us.name}</b><span>{us.about}</span></figcaption>
          </figure>
          <div className="tm-br tm-bc">
            <span className="tm-stars" aria-hidden="true">{[0, 1, 2, 3, 4].map((k) => <Icon key={k} name="star" cls="ic ic-sm fill" />)}</span>
            <b className="d tnum" data-count={ratings.practo.value}>{ratings.practo.value}</b>
            <span>on Practo, from 1,000+ patient stories</span>
            <a href={site.practo} target="_blank" rel="noopener">Read them <Icon name="arrow-up-right" cls="ic ic-sm" /></a>
          </div>
          <TmTile id="usa-visitor" cls="tm-bd" sizes="(max-width: 768px) 50vw, 300px" />
          <TmTile id="implant-patient" cls="tm-be" sizes="(max-width: 768px) 100vw, 520px" />
          <figure className="tm-bq tm-bf tm-sage">
            <blockquote className="d">{imp.quote}</blockquote>
            <figcaption><b>{imp.name}</b><span>Treated by Dr Parmod Gulia</span></figcaption>
          </figure>
          <figure className="tm-bp tm-bg">
            <Image src={tmPhotos[0].src} width={tmPhotos[0].w} height={tmPhotos[0].h} alt={tmPhotos[0].alt} sizes="(max-width: 768px) 100vw, 520px" loading="lazy" />
            <figcaption>{tmPhotos[0].cap}</figcaption>
          </figure>
          <figure className="tm-bq tm-bh tm-mist">
            <blockquote className="d">{imt.quote}</blockquote>
            <figcaption><b>{imt.name}</b><span>Treated by Dr Ruchi Goel</span></figcaption>
          </figure>
        </div>
      </div></section>

      {/* 3 · Chapters: one per patient, sticky film left, story right */}
      <section className="sec tint-white bt tm-chs"><div className="wrap">
        <div className="sh">
          <Eb r>The stories</Eb>
          <h2 className="d h2" data-split>Three patients. <em>Three reasons.</em></h2>
          <p className="lead" data-r data-delay="140">A failed bridge, a fear of removable teeth, a trip from another continent. Here is what brought each of them in, in their words.</p>
        </div>
        {testimonials.map((t, k) => (
          <article key={t.id} id={`tm-${t.id}`} className="tm-ch">
            <div className="tm-chf">
              <TmTile id={t.id} label={false} sizes="(max-width: 768px) 70vw, 380px" />
            </div>
            <div className="tm-cht">
              <p className="tm-n tnum">0{k + 1} <i>/ 0{testimonials.length}</i></p>
              <p className="tm-k">{t.treatment}</p>
              <h3 className="d tm-h3" data-split>{t.headline}</h3>
              <TmInk text={t.quote} />
              <p className="tm-story">{t.story}</p>
              <dl className="tm-meta">
                <div><dt>Patient</dt><dd>{t.name}, {t.about.toLowerCase()}</dd></div>
                {t.doctor && <div><dt>Dentist</dt><dd><Link href={DOC[t.doctor][1]}>{DOC[t.doctor][0]}</Link></dd></div>}
                <div><dt>Recorded</dt><dd>{t.recorded} · {t.clips[0].lang}{t.translatedFrom ? ", English transcript" : ""}</dd></div>
              </dl>
              <div className="tm-row">
                <TmWatch id={t.id} />
                {[...t.cats, ...(t.pages ?? [])].map((s) => (
                  <Link key={s} className="tm-more" href={`/${s}`}>{s === "medical-tourism" ? "Dental tourism" : tName(s)} <Icon name="arrow-right" cls="ic ic-sm" /></Link>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div></section>

      {/* 4 · Photos */}
      <section className="sec tm-ph"><div className="wrap">
        <div className="sh">
          <Eb r>After the visit</Eb>
          <h2 className="d h2" data-split>Smiles at <em>the front desk.</em></h2>
          <p className="lead" data-r data-delay="140">Patients who stopped for a photo with their dentist on the way out. Scroll sideways for more.</p>
        </div>
      </div>
        <div className="tm-strip" data-lenis-prevent-horizontal>
          {tmPhotos.map((p) => (
            <figure key={p.src} className={p.w > p.h ? "tm-wide" : ""} data-unveil>
              <Image src={p.src} width={p.w} height={p.h} alt={p.alt} sizes="(max-width: 768px) 80vw, 560px" loading="lazy" />
              <figcaption>{p.cap}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 4b · Smiles after treatment */}
      <section className="sec" style={{ paddingTop: 0 }}><div className="wrap">
        <div className="sh">
          <Eb r>After treatment</Eb>
          <h2 className="d h2" data-split>New smiles, <em>in the chair.</em></h2>
        </div>
        <PatientSmiles />
      </div></section>

      {/* 5 · More videos (existing reels + YouTube) */}
      <section className="sec tint-mist"><div className="wrap">
        <div className="sh">
          <Eb r>More video stories</Eb>
          <h2 className="d h2" data-split>Watch them <em>say it.</em></h2>
          <a className="tm-more" href={site.youtube} target="_blank" rel="noopener" style={{ justifySelf: "end" }}>Our YouTube <Icon name="arrow-up-right" cls="ic ic-sm" /></a>
        </div>
        <div className="reels">
          <ReelCard reel={{ file: "reel-07.mp4", poster: "/images/reels/reel-07-patient-rekha-seth.webp", title: "Rekha Seth on her treatment", who: "Video story · 0:28" }} />
          <ReelCard reel={{ file: "reel-08.mp4", poster: "/images/reels/reel-08-patient-testimonial-male.webp", title: "A patient shares his experience", who: "Video story · 0:36" }} />
          {YT.map((y) => (
            <a className="reel" key={y.id} href={`https://www.youtube.com/watch?v=${y.id}`} target="_blank" rel="noopener">
              <Image sizes="(max-width: 768px) 100vw, 760px" src={`https://i.ytimg.com/vi/${y.id}/hqdefault.jpg`} width={480} height={360} alt="" loading="lazy" />
              <span className="play"><span><Icon name="play" cls="ic" /></span></span>
              <span className="cap2"><b>{y.title}</b><span>Video story · YouTube</span></span>
            </a>
          ))}
        </div>
      </div></section>

      {/* 6 · Written reviews */}
      <section className="sec"><div className="wrap">
        <div className="sh">
          <Eb r>Written reviews</Eb>
          <h2 className="d h2" data-split>Filter by treatment <em>or dentist.</em></h2>
          <p className="lead" data-r data-delay="140">Verified reviews from Practo and Justdial, unedited except for length.</p>
        </div>
        <StoriesFilter reviews={reviews} />
        <div className="tm-row" style={{ marginTop: 26 }}>
          <a className="tm-more" href={site.practo} target="_blank" rel="noopener">More on Practo <Icon name="arrow-up-right" cls="ic ic-sm" /></a>
          <a className="tm-more" href={site.justdial} target="_blank" rel="noopener">More on Justdial <Icon name="arrow-up-right" cls="ic ic-sm" /></a>
        </div>
      </div></section>

      <CtaBand title="Ready to be" em="the next story?" text="Book a consultation. You'll leave with a clear plan, explained in writing." />

      <JsonLd data={[breadcrumb([["Home", "/"], ["Patient stories", "/patient-stories"]]), ...testimonials.map((t) => ({
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: `${t.name}: ${t.headline}`,
        description: t.story,
        thumbnailUrl: `${site.domain}/images/testimonials/${t.clips[0].file}.webp`,
        contentUrl: `${site.domain}/videos/testimonials/${t.clips[0].file}.mp4`,
        uploadDate: "2026-12-15",
        duration: `PT${t.clips[0].length.split(":")[0]}M${t.clips[0].length.split(":")[1]}S`,
        inLanguage: t.clips[0].lang === "Hindi" ? "hi" : "en",
        transcript: t.transcript.filter((p) => p !== "[…]").join(" "),
      }))]} />
    </TmProvider>
  );
}
