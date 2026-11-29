import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/i18n";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.brandName} — Создание сайтов в Ташкенте и СНГ`,
    short_name: SITE_CONFIG.brandName,
    description:
      "Разработка сайтов под ключ в Ташкенте, Узбекистане и СНГ на Next.js с AI & Vibe Coding.",
    start_url: "/",
    display: "standalone",
    background_color: "#05070d",
    theme_color: "#0ea5e9",
  };
}
