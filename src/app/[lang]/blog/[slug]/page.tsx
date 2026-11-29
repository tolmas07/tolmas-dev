import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_ARTICLES, getBlogArticle } from "@/lib/blog";
import { Locale } from "@/lib/i18n";
import { buildBlogMetadata } from "@/lib/seo";
import { BlogArticleView } from "@/components/BlogArticleView";

const NON_DEFAULT_LOCALES: Locale[] = ["uz", "en"];

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.flatMap((lang) =>
    BLOG_ARTICLES.map((a) => ({ lang, slug: a.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!NON_DEFAULT_LOCALES.includes(lang as Locale)) return {};
  const article = getBlogArticle(slug);
  if (!article) return {};
  return buildBlogMetadata(article, lang as Locale);
}

export default async function LocalizedBlogPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!NON_DEFAULT_LOCALES.includes(lang as Locale)) notFound();
  const article = getBlogArticle(slug);
  if (!article) notFound();
  return <BlogArticleView article={article} locale={lang as Locale} />;
}
