import Link from "next/link";
import { Icon } from "./icons";
import { ClinicMap } from "./clinic-map";
import { clinics } from "@/content/clinics";
import { ratings } from "@/data/ratings";
import { site } from "@/content/site";

const TREAT_LINKS = [
  ["Dental implants", "/dental-implants"],
  ["Root canal", "/root-canal-treatment"],
  ["Crowns and bridges", "/dental-crowns"],
  ["Smile makeover", "/smile-makeover"],
  ["Kids' dentistry", "/pediatric-dentist"],
  ["All 21 treatments", "/treatments"],
];

export function SiteFooter() {
  return (
    <footer>
      <div className="wrap fg">
        <div>
          <img src="/images/brand/dk-logo-colour.svg" alt="Dental Krafts" width={130} height={56} style={{ height: 56, width: "auto" }} />
          <p style={{ color: "var(--ink-2)", fontSize: 15, maxWidth: "34ch", margin: "18px 0 20px" }}>Specialist dental care in Gurgaon, from dentists trained at AIIMS and PGIMER.</p>
          <Link className="btn btn-p btn-sm" href="/contact-us">Book a visit</Link>
          <div className="soc">
            <a href={site.instagram} aria-label="Instagram"><Icon name="instagram" cls="ic ic-sm" /></a>
            <a href={site.facebook} aria-label="Facebook"><Icon name="facebook" cls="ic ic-sm" /></a>
            <a href={site.youtube} aria-label="YouTube"><Icon name="youtube" cls="ic ic-sm" /></a>
          </div>
        </div>
        <div><h4>Treatments</h4><ul>{TREAT_LINKS.map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul></div>
        <div><h4>Dental Krafts</h4><ul>
          <li><Link href="/our-dentists">Our dentists</Link></li>
          <li><Link href="/gallery">Results</Link></li>
          <li><Link href="/#videos">Videos</Link></li>
          <li><Link href="/patient-stories">Patient stories</Link></li>
          <li><Link href="/guides">Patient guides</Link></li>
          <li><Link href="/answers">Patient answers</Link></li>
          <li><Link href="/blog">Blog</Link></li>
          <li><Link href="/answers/which-dentist-do-i-need">Choosing a dentist</Link></li>
          <li><Link href="/dental-clinic-sector-53-gurgaon">Dentist on Golf Course Road</Link></li>
          <li><Link href="/about-us">About</Link></li>
          <li><Link href="/japanese" lang="ja">日本語</Link> · <Link href="/korean" lang="ko">한국어</Link></li>
        </ul></div>
      </div>
      <div className="wrap gr-cband">
        <div className="gr-cband-h">
          <h4>Clinics</h4>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <div className="gr-cgrid">
          {clinics.map((c) => {
            const g = ratings.google.clinics[c.id];
            const dir = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${c.listingName}, ${c.address}`)}`;
            return (
              <div className="gr-clinic" key={c.id}>
                <div className="gr-clinic-info">
                  <Link className="gr-clinic-name" href={c.slug}>{c.listingName}</Link>
                  <span className="gr-clinic-addr">{c.address}</span>
                  <span className="tnum gr-clinic-meta">{c.phone} · {c.hoursLabel}, closed Wed</span>
                </div>
                <ClinicMap clinic={c} />
                <div className="gr-map-links">
                  <a className="gr-map-dir" href={dir} target="_blank" rel="noopener">Get directions →</a>
                  <span className="gr-map-vr">
                    <a className="gr-map-view" href={c.mapsUrl} target="_blank" rel="noopener">View on Google</a>
                    <span className="gr-map-rate">{g.value.toFixed(1)} <span className="gr-map-star">★</span> · {g.count} reviews</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="wrap"><p className="sig" data-split aria-hidden="true">Dental <em>Krafts</em></p></div>
      <div className="wrap fb"><span>Dr Ruchi Goel, Reg. A-7387 · Dr Parmod Gulia, Reg. A-12323 · Delhi State Dental Council</span><span>© 2026 Dental Krafts · <Link href="/privacy-policy">Privacy</Link> · <Link href="/terms-conditions">Terms</Link> · <Link href="/editorial-policy">Editorial policy</Link> · <Link href="/medical-disclaimer">Medical disclaimer</Link> · Powered by <a href="https://www.automizemedialabs.com/" target="_blank" rel="noopener nofollow">Automize Media Labs</a></span></div>
    </footer>
  );
}
