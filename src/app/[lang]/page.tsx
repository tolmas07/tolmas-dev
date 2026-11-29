import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/LandingPage";
import { Locale } from "@/lib/i18n";
import { buildHomeJsonLd, buildHomeMetadata } from "@/lib/seo";

const NON_DEFAULT_LOCALES: Locale[] = ["uz", "en"];

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!NON_DEFAULT_LOCALES.includes(lang as Locale)) {
    return {};
  }
  return buildHomeMetadata(lang as Locale);
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!NON_DEFAULT_LOCALES.includes(lang as Locale)) {
    notFound();
  }
  const locale = lang as Locale;
  const jsonLd = buildHomeJsonLd(locale);
  return <LandingPage locale={locale} jsonLdScripts={jsonLd} />;
}
