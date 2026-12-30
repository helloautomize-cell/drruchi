import type { NextConfig } from "next";
import { readFileSync } from "node:fs";
import path from "node:path";

// /blog was merged into /guides (30 Dec 2026). Every old post keeps its slug.
const BLOG_MOVED: string[] = JSON.parse(
  readFileSync(path.join(process.cwd(), "data/blog-moved.json"), "utf8"),
).slugs;

const SECURITY = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    minimumCacheTTL: 2678400,
    remotePatterns: [new URL("https://i.ytimg.com/**")],
  },
  async redirects() {
    return [
      { source: "/dr-pramod-gulia", destination: "/dr-parmod-gulia", permanent: true },
      // aligner systems guide merged into the Invisalign page (26 Dec 2026)
      { source: "/guides/invisalign-and-other-clear-aligners", destination: "/invisalign", permanent: true },
      { source: "/treatment-costs", destination: "/treatments", permanent: true },
      { source: "/our-doctors", destination: "/our-dentists", permanent: true },
      { source: "/testimonials", destination: "/patient-stories", permanent: true },
      { source: "/blog/tooth-filling-treatment-type-cost", destination: "/guides/tooth-filling-treatment-types", permanent: true },
      // posts merged into treatment pages and guides (17 Nov 2026)
      { source: "/blog/ex-aiims-dentists-gurgaon", destination: "/our-dentists", permanent: true },
      { source: "/blog/dental-treatments-gurgaon", destination: "/treatments", permanent: true },
      { source: "/blog/rct", destination: "/root-canal-treatment", permanent: true },
      { source: "/blog/root-canal-treatment-info", destination: "/root-canal-treatment", permanent: true },
      { source: "/blog/can-root-canal-gentle", destination: "/root-canal-treatment", permanent: true },
      { source: "/blog/gentle-dentist-gurgaon", destination: "/general-dentistry", permanent: true },
      { source: "/blog/gentle-dental-treatment", destination: "/general-dentistry", permanent: true },
      { source: "/blog/fix-missing-teeth", destination: "/dental-implants", permanent: true },
      { source: "/blog/dental-implants-types-procedure-benefits-risks", destination: "/dental-implants", permanent: true },
      { source: "/blog/all-on-4-dental-implants-gurgaon", destination: "/all-on-4-dental-implants", permanent: true },
      { source: "/blog/implant-vs-bridge-which-better", destination: "/guides/dental-implant-vs-bridge", permanent: true },
      { source: "/blog/cleaning-teeth-scaling-polishing", destination: "/teeth-cleaning", permanent: true },
      { source: "/blog/why-teeth-cleaning-scaling", destination: "/teeth-cleaning", permanent: true },
      { source: "/blog/when-should-your-child-see-the-dentist-for-the-first-time", destination: "/guides/child-first-dental-visit", permanent: true },
      { source: "/blog/best-family-dentist-gurgaon-trustworthy-clinic", destination: "/general-dentistry", permanent: true },
      { source: "/blog/best-dentist-senior-citizens-gurgaon", destination: "/guides/dentist-for-senior-citizens-gurgaon", permanent: true },
      // old URLs still in Google with no page behind them
      { source: "/best-dental-clinic-gurgaon", destination: "/", permanent: true },
      { source: "/best-dental-clinic-golf-course-road-gurgaon", destination: "/dental-clinic-sector-53-gurgaon", permanent: true },
      { source: "/services", destination: "/treatments", permanent: true },
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/contact", destination: "/contact-us", permanent: true },
      { source: "/location-sector-53", destination: "/dental-clinic-sector-53-gurgaon", permanent: true },
      { source: "/location-sector-57", destination: "/dental-clinic-sector-57-gurgaon", permanent: true },
      { source: "/blog/affordable-dental-treatments-in-gurgaon-quality-on-a-budget", destination: "/treatments", permanent: true },
      { source: "/blog/root-canal-treatment-cost-gurgaon", destination: "/root-canal-treatment", permanent: true },
      { source: "/blog/cost-teeth-whitening-gurgaon", destination: "/teeth-whitening", permanent: true },
      { source: "/blog/dental-bridges-cost-india", destination: "/dental-crowns", permanent: true },
      { source: "/blog/dental-implants-cost-gurgaon", destination: "/dental-implants", permanent: true },
      { source: "/blog/smile-design-cost-gurgaon", destination: "/smile-makeover", permanent: true },
      { source: "/blog/can-root-canal-painless", destination: "/root-canal-treatment", permanent: true },
      { source: "/blog/painless-dental-treatment", destination: "/general-dentistry", permanent: true },
      { source: "/blog/best-painless-dentist-gurgaon", destination: "/general-dentistry", permanent: true },
      { source: "/blog/dental-implants-types-procedure-benefits-cost-risks", destination: "/dental-implants", permanent: true },
      // blog merged into the patient guides (30 Dec 2026): one 301 per post, then the
      // index, then a catch-all for any other old /blog URL (keep these after the
      // /blog rules above so those still win).
      ...BLOG_MOVED.map((slug) => ({ source: `/blog/${slug}`, destination: `/guides/${slug}`, permanent: true })),
      { source: "/blog", destination: "/guides", permanent: true },
      { source: "/blog/:path*", destination: "/guides", permanent: true },
      // canonical host is https://www.dentalkrafts.com; apex → www is handled
      // by the Vercel domain redirect, so no www/apex rule exists here.
      {
        source: "/:path*",
        has: [{ type: "header", key: "x-forwarded-proto", value: "http" }],
        destination: "https://www.dentalkrafts.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/videos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/llms.txt",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400" }, { key: "Content-Type", value: "text/plain; charset=utf-8" }],
      },
      {
        source: "/llms-full.txt",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400" }, { key: "Content-Type", value: "text/plain; charset=utf-8" }],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
