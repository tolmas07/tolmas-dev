import { Calculator, Send } from "lucide-react";
import { DICTIONARIES, Locale, SITE_CONFIG } from "@/lib/i18n";

interface MobileStickyBarProps {
  locale: Locale;
}

export function MobileStickyBar({ locale }: MobileStickyBarProps) {
  const t = DICTIONARIES[locale];

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#05070d]/95 px-3 py-2.5 backdrop-blur-xl md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href="#calculator"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-3 py-2.5 text-xs font-bold text-white shadow-lg shadow-sky-500/20"
        >
          <Calculator className="h-3.5 w-3.5" />
          <span>{t.nav.calculator}</span>
        </a>
        <a
          href={SITE_CONFIG.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-sky-400/35 bg-sky-500/15 px-3 py-2.5 text-xs font-bold text-sky-200"
        >
          <Send className="h-3.5 w-3.5" />
          <span>Telegram</span>
        </a>
      </div>
    </div>
  );
}
