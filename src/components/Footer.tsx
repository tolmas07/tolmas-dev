import Link from "next/link";
import { DICTIONARIES, Locale, LOCALES, SITE_CONFIG, getLocalePath } from "@/lib/i18n";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const t = DICTIONARIES[locale];
  const base = getLocalePath(locale);

  return (
    <footer className="mt-auto border-t border-white/10 bg-[#04060b] pt-14 pb-24 md:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <Link href={base} className="inline-flex items-center gap-2.5 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-600 text-sm font-extrabold text-white">
                TM
              </span>
              <span className="text-lg font-extrabold">{SITE_CONFIG.brandName}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {t.footer.tagline}
            </p>
            <p className="mt-3 text-xs text-slate-500">{t.footer.geoNote}</p>
          </div>

          {/* Nav */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.footer.navTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a href={`${base}#services`} className="transition hover:text-sky-300">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href={`${base}#calculator`} className="transition hover:text-sky-300">
                  {t.nav.calculator}
                </a>
              </li>
              <li>
                <a href={`${base}#portfolio`} className="transition hover:text-sky-300">
                  {t.nav.portfolio}
                </a>
              </li>
              <li>
                <a href={`${base}#blog`} className="transition hover:text-sky-300">
                  {t.nav.blog}
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.footer.servicesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              {t.services.items.map((item) => (
                <li key={item.id}>
                  <a href={`${base}#services`} className="transition hover:text-sky-300">
                    {item.name} — ${item.price}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts + Langs */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.footer.contactsTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a
                  href={SITE_CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-sky-300"
                >
                  Telegram @{SITE_CONFIG.telegramUsername}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="transition hover:text-sky-300"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-sky-300"
                >
                  GitHub
                </a>
              </li>
            </ul>

            <div className="mt-5 flex gap-2">
              {LOCALES.map((loc) => (
                <Link
                  key={loc}
                  href={getLocalePath(loc)}
                  className={`rounded-md border px-2 py-1 text-xs font-bold uppercase ${
                    loc === locale
                      ? "border-sky-400/50 bg-sky-500/15 text-sky-300"
                      : "border-white/10 text-slate-400 hover:text-white"
                  }`}
                >
                  {loc}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2026 {SITE_CONFIG.authorName[locale]} ({SITE_CONFIG.brandName}).{" "}
            {t.footer.rights}
          </p>
          <p className="font-mono text-[11px] text-slate-600">
            Built with Next.js + TypeScript + AI Vibe Coding
          </p>
        </div>
      </div>
    </footer>
  );
}
