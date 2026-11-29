import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_ARTICLES, getBlogArticle } from "@/lib/blog";
import { buildBlogMetadata } from "@/lib/seo";
import { BlogArticleView } from "@/components/BlogArticleView";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) return {};
  return buildBlogMetadata(article, "ru");
}

export default async function RussianBlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) notFound();
  return <BlogArticleView article={article} locale="ru" />;
}
