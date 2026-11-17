"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";
import type { Clinic } from "@/content/clinics";

/** Click-to-load Google Map. SSR renders the paper placeholder; the iframe
    mounts once the footer nears the viewport or the visitor taps "Show map". */
export function ClinicMap({ clinic }: { clinic: Clinic }) {
  const [load, setLoad] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (load) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setLoad(true); return; }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { setLoad(true); io.disconnect(); } }),
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [load]);

  return (
    <div className="gr-map" ref={ref}>
      {load ? (
        <iframe
          src={clinic.mapEmbedSrc}
          title={`Map to Dental Krafts, ${clinic.short}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="gr-map-face"
          onClick={() => setLoad(true)}
          aria-label={`Show map for ${clinic.listingName}`}
        >
          <Icon name="map-pin" cls="ic" />
          <span className="gr-map-name">{clinic.listingName}</span>
          <span className="gr-map-btn">Show map</span>
        </button>
      )}
    </div>
  );
}
