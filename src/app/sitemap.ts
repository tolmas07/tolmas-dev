import type { MetadataRoute } from "next";
import { BLOG_ARTICLES } from "@/lib/blog";
import { LOCALES, SITE_CONFIG, getLocalePath } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl;
  const lastUpdated = new Date("2026-11-29");

  const homeEntries: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: `${baseUrl}${getLocalePath(locale)}`,
    lastModified: lastUpdated,
    changeFrequency: "weekly",
    priority: locale === "ru" ? 1.0 : 0.9,
    alternates: {
      languages: {
        ru: `${baseUrl}/`,
        uz: `${baseUrl}/uz`,
        en: `${baseUrl}/en`,
      },
    },
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_ARTICLES.flatMap((article) =>
    LOCALES.map((locale) => ({
      url: `${baseUrl}${getLocalePath(locale, `/blog/${article.slug}`)}`,
      lastModified: new Date(article.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: {
          ru: `${baseUrl}/blog/${article.slug}`,
          uz: `${baseUrl}/uz/blog/${article.slug}`,
          en: `${baseUrl}/en/blog/${article.slug}`,
        },
      },
    }))
  );

  return [...homeEntries, ...blogEntries];
}
