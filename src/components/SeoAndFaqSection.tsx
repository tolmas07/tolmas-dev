"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, ChevronDown, Globe2, ArrowRight, Clock } from "lucide-react";
import { DICTIONARIES, Locale, getLocalePath } from "@/lib/i18n";
import { BLOG_ARTICLES } from "@/lib/blog";

interface SeoAndFaqProps {
  locale: Locale;
}

export function SeoAndFaqSection({ locale }: SeoAndFaqProps) {
  const seo = DICTIONARIES[locale].seoBlock;
  const blog = DICTIONARIES[locale].blog;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* SEO Blog Preview Section */}
        <div id="blog" className="mb-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
              <BookOpen className="h-3.5 w-3.5" />
              {blog.tag}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {blog.title}
            </h2>
            <p className="mt-3 text-base text-slate-400">{blog.subtitle}</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {BLOG_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="glass-card glass-card-hover flex flex-col rounded-3xl p-6"
              >
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="rounded-lg bg-sky-500/15 px-2.5 py-1 font-semibold text-sky-300">
                    {article.category[locale]}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readMinutes} {blog.minRead}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold leading-snug text-white">
                  <Link
                    href={getLocalePath(locale, `/blog/${article.slug}`)}
                    className="transition hover:text-sky-300"
                  >
                    {article.title[locale]}
                  </Link>
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                  {article.excerpt[locale]}
                </p>
                <Link
                  href={getLocalePath(locale, `/blog/${article.slug}`)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-sky-400 transition hover:text-sky-300"
                >
                  <span>{blog.readMore}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>

        {/* FAQ + Dedicated SEO Expertise Block */}
        <div id="faq" className="grid gap-10 lg:grid-cols-12">
          {/* Interactive FAQ Accordion (backed by FAQPage JSON-LD) */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              {seo.faqTitle}
            </h2>
            <div className="mt-6 space-y-3">
              {seo.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="glass-card overflow-hidden rounded-2xl transition"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-white sm:text-base"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-sky-400 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-slate-300">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dedicated SEO Content Block for Search Ranking */}
          <aside className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-400">
              <Globe2 className="h-4 w-4" />
              {seo.tag}
            </span>
            <h2 className="mt-3 text-xl font-extrabold leading-snug text-white">
              {seo.title}
            </h2>
            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-300">
              {seo.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {seo.keywordsTitle}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {seo.keywordsList.map((kw) => (
                  <span
                    key={kw}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
