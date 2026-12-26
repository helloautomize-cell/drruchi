"use client";
import Link from "next/link";
import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./icons";
import { treatments } from "@/content/treatments";
import { testimonials, tmLoop, tmPoster, tmVideo, type Testimonial } from "@/content/testimonials";

const DOC = {
  ruchi: { label: "Dr Ruchi Goel", href: "/dr-ruchi-goel" },
  parmod: { label: "Dr Parmod Gulia", href: "/dr-parmod-gulia" },
} as const;
const tName = (slug: string) => treatments.find((t) => t.slug === slug)?.name ?? slug;
const byId = (id: string) => testimonials.find((t) => t.id === id)!;

/* ───────────────────────── Player (one <dialog> per provider) ───────────────────────── */

type Ctx = { open: (id: string, clip?: number) => void };
const TmCtx = createContext<Ctx>({ open: () => {} });
export const useTm = () => useContext(TmCtx);

/** Wraps a page area; any child can call useTm().open(id) to play a story full screen. */
export function TmProvider({ children, list = testimonials.map((t) => t.id) }: { children: ReactNode; list?: string[] }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [cur, setCur] = useState<{ i: number; clip: number } | null>(null);
  const items = list.map(byId);

  const open = useCallback((id: string, clip = 0) => {
    const i = list.indexOf(id);
    setCur({ i: i < 0 ? 0 : i, clip });
    dlg.current?.showModal();
    document.documentElement.classList.add("tm-lock");
  }, [list]);

  const close = () => dlg.current?.close();
  const step = (d: number) => setCur((c) => (c ? { i: (c.i + d + items.length) % items.length, clip: 0 } : c));

  useEffect(() => {
    const el = dlg.current;
    if (!el) return;
    const onClose = () => { setCur(null); document.documentElement.classList.remove("tm-lock"); };
    const onClick = (e: MouseEvent) => { if (e.target === el) el.close(); };
    el.addEventListener("close", onClose);
    el.addEventListener("click", onClick);
    return () => { el.removeEventListener("close", onClose); el.removeEventListener("click", onClick); };
  }, []);

  const t = cur ? items[cur.i] : null;
  const clip = t && cur ? t.clips[cur.clip] ?? t.clips[0] : null;

  return (
    <TmCtx.Provider value={{ open }}>
      {children}
      <dialog ref={dlg} className="tm-dlg" aria-label={t ? `${t.name}: video story` : "Video story"} data-lenis-prevent>
        {t && clip && cur && (
          <div className="tm-dlg-in" key={`${t.id}-${cur.clip}`}>
            <div className="tm-dlg-v">
              <video src={tmVideo(clip)} poster={tmPoster(clip)} controls autoPlay playsInline preload="metadata" />
              {t.clips.length > 1 && (
                <div className="tm-clips" role="tablist" aria-label="Clips">
                  {t.clips.map((c, k) => (
                    <button key={c.file} type="button" role="tab" aria-selected={k === cur.clip} onClick={() => setCur({ i: cur.i, clip: k })}>
                      Clip {k + 1} · {c.length}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="tm-dlg-t">
              <p className="tm-k">{t.treatment}</p>
              <h2 className="d">{t.name}</h2>
              <p className="tm-ab">
                {t.about}
                {t.doctor && <> · Treated by <Link href={DOC[t.doctor].href} onClick={close}>{DOC[t.doctor].label}</Link></>}
              </p>
              <div className="tm-tr">
                <p className="tm-trh">
                  Transcript{t.translatedFrom ? `, translated from ${t.translatedFrom}` : ""}
                </p>
                {t.transcript.map((p, k) => <p key={k}>{p}</p>)}
                {t.clips.length > 1 && cur.clip > 0 && <p className="tm-note">This clip is in {clip.lang}. The transcript above is for clip 1.</p>}
              </div>
              {t.cats.length > 0 && (
                <div className="tm-tags">
                  {t.cats.map((s) => <Link key={s} href={`/${s}`} onClick={close}>{tName(s)} <Icon name="arrow-up-right" cls="ic ic-sm" /></Link>)}
                </div>
              )}
              <p className="tm-fine">Recorded at the clinic, {t.recorded}. Shared with the patient&apos;s consent.</p>
            </div>
            <div className="tm-dlg-nav">
              {items.length > 1 && (
                <>
                  <button type="button" onClick={() => step(-1)} aria-label="Previous story"><Icon name="arrow-left" cls="ic ic-sm" /></button>
                  <span className="tnum">{cur.i + 1} / {items.length}</span>
                  <button type="button" onClick={() => step(1)} aria-label="Next story"><Icon name="arrow-right" cls="ic ic-sm" /></button>
                </>
              )}
              <button type="button" className="tm-x" onClick={close} aria-label="Close"><Icon name="x" cls="ic ic-sm" /></button>
            </div>
          </div>
        )}
      </dialog>
    </TmCtx.Provider>
  );
}

/* ───────────────────────── Video tile with hover loop ───────────────────────── */

/** Poster that plays a silent 5 s loop on hover (or when mostly in view on touch screens). Click opens the player. */
export function TmTile({ id, clip = 0, cls = "", label = true, sizes = "(max-width: 768px) 100vw, 480px", priority = false }: { id: string; clip?: number; cls?: string; label?: boolean; sizes?: string; priority?: boolean }) {
  const t = byId(id);
  const c = t.clips[clip];
  const { open } = useTm();
  const btn = useRef<HTMLButtonElement>(null);
  const vid = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const b = btn.current, v = vid.current;
    if (!b || !v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const play = () => { if (!v.src) v.src = tmLoop(c); v.play().then(() => b.classList.add("tm-on")).catch(() => {}); };
    const stop = () => { v.pause(); b.classList.remove("tm-on"); };
    if (matchMedia("(hover: hover)").matches) {
      b.addEventListener("pointerenter", play);
      b.addEventListener("pointerleave", stop);
      return () => { b.removeEventListener("pointerenter", play); b.removeEventListener("pointerleave", stop); };
    }
    const io = new IntersectionObserver(([e]) => (e.intersectionRatio > 0.6 ? play() : stop()), { threshold: [0, 0.6] });
    io.observe(b);
    return () => io.disconnect();
  }, [c]);

  return (
    <button ref={btn} type="button" className={`tm-tile ${cls}`} onClick={() => open(id, clip)} aria-label={`Play ${t.name}'s story, ${c.length}`} data-cursor="Play">
      <Image src={tmPoster(c)} width={540} height={960} alt="" sizes={sizes} priority={priority} loading={priority ? undefined : "lazy"} />
      <video ref={vid} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
      <span className="tm-pl" aria-hidden="true"><Icon name="play" cls="ic ic-sm fill" /><span className="tnum">{c.length}</span></span>
      {label && (
        <span className="tm-cap">
          <b>{t.name}</b>
          <span>{t.treatment}</span>
        </span>
      )}
    </button>
  );
}

/* ───────────────────────── Hero fan ───────────────────────── */

export function TmFan() {
  const ids = ["usa-visitor", "implant-patient", "imtiyaz-ahmed"];
  return (
    <div className="tm-fan rise" style={{ ["--rd" as string]: "200ms" }}>
      {ids.map((id, k) => (
        <div key={id} className={`tm-fc tm-fc${k}`}>
          <TmTile id={id} clip={id === "implant-patient" ? 1 : 0} label={false} priority={k === 1} sizes="(max-width: 768px) 46vw, 300px" />
        </div>
      ))}
    </div>
  );
}

/* ───────────────────────── Scroll-inked quote ───────────────────────── */

/** Big serif quote whose words ink in as it scrolls through the viewport. */
export function TmInk({ text, cls = "" }: { text: string; cls?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ws = [...el.querySelectorAll<HTMLElement>(".tm-w")];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { ws.forEach((w) => w.classList.add("on")); return; }
    let raf = 0, live = false;
    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), vh = innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.5 + r.height * 0.5)));
      const n = Math.round(p * ws.length);
      ws.forEach((w, k) => w.classList.toggle("on", k < n));
    };
    const onScroll = () => { if (live && !raf) raf = requestAnimationFrame(tick); };
    const io = new IntersectionObserver(([e]) => { live = e.isIntersecting; if (live) onScroll(); });
    io.observe(el);
    addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <p ref={ref} className={`tm-ink d ${cls}`}>
      <span className="tm-q" aria-hidden="true">“</span>
      {words.map((w, k) => <span key={k} className="tm-w">{w} </span>)}
    </p>
  );
}

/* ───────────────────────── Watch button ───────────────────────── */

export function TmWatch({ id, cls = "btn btn-p", children }: { id: string; cls?: string; children?: ReactNode }) {
  const { open } = useTm();
  const t = byId(id);
  return (
    <button type="button" className={cls} onClick={() => open(id)}>
      <Icon name="play" cls="ic ic-sm" /> {children ?? `Watch the story · ${t.clips[0].length}`}
    </button>
  );
}

/* ───────────────────────── Treatment-page feature ───────────────────────── */

/** Compact "patient film" block for treatment and service pages; links to the full stories page. */
export function TmFeature({ items, title = "Hear it from", em = "a patient." }: { items: Testimonial[]; title?: string; em?: string }) {
  if (!items.length) return null;
  return (
    <TmProvider list={items.map((t) => t.id)}>
      <div className="tm-feat">
        <p className="eb"><span className="tri"><i /><i /><i /></span>Patient film</p>
        <h2 className="d h2">{title} <em>{em}</em></h2>
        <div className="tm-fl">
          {items.map((t) => (
            <article key={t.id} className="tm-fi">
              <TmTile id={t.id} label={false} sizes="(max-width: 768px) 40vw, 220px" />
              <div>
                <p className="tm-k">{t.treatment}</p>
                <blockquote className="d">“{t.quote}”</blockquote>
                <p className="tm-ab">
                  <b>{t.name}</b> · {t.about}
                  {t.doctor && <> · Treated by <Link href={DOC[t.doctor].href}>{DOC[t.doctor].label}</Link></>}
                </p>
                <div className="tm-row">
                  <TmWatch id={t.id} cls="btn btn-p btn-sm" />
                  <Link className="tm-more" href={`/patient-stories#tm-${t.id}`}>All patient stories <Icon name="arrow-right" cls="ic ic-sm" /></Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </TmProvider>
  );
}
