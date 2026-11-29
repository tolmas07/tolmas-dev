import type { Metadata } from "next";
import { LandingPage } from "@/components/LandingPage";
import { buildHomeJsonLd, buildHomeMetadata } from "@/lib/seo";

export const metadata: Metadata = buildHomeMetadata("ru");

export default function HomePage() {
  const jsonLd = buildHomeJsonLd("ru");
  return <LandingPage locale="ru" jsonLdScripts={jsonLd} />;
}
