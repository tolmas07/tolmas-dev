import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Send, ArrowRight } from "lucide-react";
import { BlogArticle } from "@/lib/blog";
import { DICTIONARIES, Locale, SITE_CONFIG, getLocalePath } from "@/lib/i18n";
import { buildArticleJsonLd } from "@/lib/seo";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface BlogArticleViewProps {
  article: BlogArticle;
  locale: Locale;
}

export function BlogArticleView({ article, locale }: BlogArticleViewProps) {
  const t = DICTIONARIES[locale];
  const jsonLd = buildArticleJsonLd(article, locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header locale={locale} />
      <main className="flex-1 py-14 sm:py-20">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href={getLocalePath(locale)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 transition hover:text-sky-300"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t.blog.backToHome}</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-400">
            <span className="rounded-lg bg-sky-500/15 px-3 py-1 font-semibold text-sky-300">
              {article.category[locale]}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {article.date}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {article.readMinutes} {t.blog.minRead}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            {article.title[locale]}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-300">
            {article.excerpt[locale]}
          </p>

          <div className="mt-10 space-y-8 border-t border-white/10 pt-8">
            {article.sections.map((section, idx) => (
              <section key={idx}>
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  {section.heading[locale]}
                </h2>
                <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-slate-300">
                  {section.body[locale]}
                </p>
              </section>
            ))}
          </div>

          {/* Conversion CTA Box */}
          <div className="glass-card mt-14 rounded-3xl border-sky-400/30 p-6 sm:p-8">
            <h3 className="text-xl font-extrabold text-white">{t.contact.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{t.contact.subtitle}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`${getLocalePath(locale)}#calculator`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition hover:brightness-110"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Send className="h-4 w-4 text-sky-400" />
                <span>{t.hero.ctaSecondary}</span>
              </a>
            </div>
          </div>
        </article>
      </main>
      <Footer locale={locale} />
    </>
  );
}
