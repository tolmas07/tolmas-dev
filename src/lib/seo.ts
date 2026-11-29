import type { Metadata } from "next";
import { DICTIONARIES, Locale, SITE_CONFIG, getLocalePath } from "./i18n";
import { BlogArticle } from "./blog";

export function buildHomeMetadata(locale: Locale): Metadata {
  const dict = DICTIONARIES[locale];
  const url = `${SITE_CONFIG.siteUrl}${getLocalePath(locale)}`;

  const ogLocaleMap: Record<Locale, string> = {
    ru: "ru_RU",
    uz: "uz_UZ",
    en: "en_US",
  };

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    authors: [{ name: SITE_CONFIG.authorName[locale], url: SITE_CONFIG.githubUrl }],
    creator: SITE_CONFIG.authorName[locale],
    publisher: SITE_CONFIG.brandName,
    alternates: {
      canonical: url,
      languages: {
        ru: `${SITE_CONFIG.siteUrl}/`,
        uz: `${SITE_CONFIG.siteUrl}/uz`,
        en: `${SITE_CONFIG.siteUrl}/en`,
        "x-default": `${SITE_CONFIG.siteUrl}/`,
      },
    },
    openGraph: {
      type: "website",
      locale: ogLocaleMap[locale],
      alternateLocale: Object.values(ogLocaleMap).filter((l) => l !== ogLocaleMap[locale]),
      url,
      siteName: SITE_CONFIG.brandName,
      title: dict.meta.title,
      description: dict.meta.description,
      images: [
        {
          url: `${SITE_CONFIG.siteUrl}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: dict.meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [`${SITE_CONFIG.siteUrl}/opengraph-image`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined,
      yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || undefined,
    },
  };
}

export function buildBlogMetadata(article: BlogArticle, locale: Locale): Metadata {
  const url = `${SITE_CONFIG.siteUrl}${getLocalePath(locale, `/blog/${article.slug}`)}`;
  return {
    title: `${article.title[locale]} | ${SITE_CONFIG.brandName}`,
    description: article.excerpt[locale],
    alternates: {
      canonical: url,
      languages: {
        ru: `${SITE_CONFIG.siteUrl}/blog/${article.slug}`,
        uz: `${SITE_CONFIG.siteUrl}/uz/blog/${article.slug}`,
        en: `${SITE_CONFIG.siteUrl}/en/blog/${article.slug}`,
        "x-default": `${SITE_CONFIG.siteUrl}/blog/${article.slug}`,
      },
    },
    openGraph: {
      type: "article",
      publishedTime: article.date,
      authors: [SITE_CONFIG.authorName[locale]],
      url,
      title: article.title[locale],
      description: article.excerpt[locale],
    },
  };
}

export function buildHomeJsonLd(locale: Locale) {
  const dict = DICTIONARIES[locale];
  const url = `${SITE_CONFIG.siteUrl}${getLocalePath(locale)}`;

  const professionalService = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.authorName[locale]}`,
    url,
    email: SITE_CONFIG.email,
    image: `${SITE_CONFIG.siteUrl}/opengraph-image`,
    description: dict.meta.description,
    priceRange: "$290 - $2500",
    currenciesAccepted: "USD, UZS, RUB",
    areaServed: [
      { "@type": "City", name: "Tashkent" },
      { "@type": "Country", name: "Uzbekistan" },
      { "@type": "Country", name: "Kazakhstan" },
      { "@type": "Country", name: "Belarus" },
      { "@type": "Country", name: "Russia" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tashkent",
      addressCountry: "UZ",
    },
    sameAs: [
      SITE_CONFIG.githubUrl,
      SITE_CONFIG.telegramUrl,
      SITE_CONFIG.instagramUrl,
      SITE_CONFIG.kworkUrl,
      SITE_CONFIG.portfolioOldUrl,
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: dict.services.title,
      itemListElement: dict.services.items.map((item) => ({
        "@type": "Offer",
        name: item.name,
        description: item.description,
        price: item.price,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      })),
    },
  };

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.authorName[locale],
    jobTitle: "Full-Stack Web Developer & AI Vibe Coder",
    url,
    email: SITE_CONFIG.email,
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "BSUIR (Belarusian State University of Informatics and Radioelectronics)" },
      { "@type": "CollegeOrUniversity", name: "TUIT (Tashkent University of Information Technologies)" },
    ],
    sameAs: [
      SITE_CONFIG.githubUrl,
      SITE_CONFIG.telegramUrl,
      SITE_CONFIG.instagramUrl,
      SITE_CONFIG.kworkUrl,
    ],
    knowsAbout: [
      "Web Development",
      "Next.js",
      "React",
      "TypeScript",
      "SEO Optimization",
      "AI & Vibe Coding",
      "E-Commerce Development",
      "UI/UX Design",
    ],
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dict.seoBlock.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.siteUrl,
    inLanguage: ["ru", "uz", "en"],
  };

  return [professionalService, person, faqPage, website];
}

export function buildArticleJsonLd(article: BlogArticle, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title[locale],
    description: article.excerpt[locale],
    datePublished: article.date,
    dateModified: article.date,
    author: {
      "@type": "Person",
      name: SITE_CONFIG.authorName[locale],
      url: SITE_CONFIG.siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
    },
    mainEntityOfPage: `${SITE_CONFIG.siteUrl}${getLocalePath(locale, `/blog/${article.slug}`)}`,
  };
}
