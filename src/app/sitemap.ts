import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";
import { site } from "@/lib/site";
import { tradePages } from "@/lib/seo/trades";
import { img } from "@/lib/seo/render";
import { cities, metros } from "@/lib/seo/cities";
import { joinLocales } from "@/lib/i18n/join";
import jobPictures from "@/lib/job-pictures.json";

// Bump when page content changes, so lastmod stays truthful.
const UPDATED = new Date("2026-12-29");

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (route: string, lastModified = UPDATED) => ({ url: `${site.domain}${route}`, lastModified });
  return [
    ...["", "/find", "/request", "/locations", "/how-it-works", "/blog", "/terms", "/privacy"].map((r) => page(r)),
    page("/services", new Date("2026-12-29")),
    { ...page("/jobs", new Date("2026-12-29")), images: jobPictures.map((j) => `${site.domain}/img/jobs/${j.id}.webp`) },
    ...joinLocales.map((l) => page(`/join/${l}`)),
    ...tradePages.map((t) => ({ ...page(`/services/${t.slug}`), images: [`${site.domain}${img(t)}`] })),
    ...metros.map((m) => page(`/locations/${m.slug}`)),
    ...cities.map((c) => page(`/locations/${c.slug}`)),
    ...blogPosts.map((p) => page(`/blog/${p.slug}`)),
  ];
}
