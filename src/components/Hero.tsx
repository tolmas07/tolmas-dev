import { ArrowRight, Send, ShieldCheck, Terminal, Zap, CheckCircle2 } from "lucide-react";
import { DICTIONARIES, Locale, SITE_CONFIG } from "@/lib/i18n";

interface HeroProps {
  locale: Locale;
}

export function Hero({ locale }: HeroProps) {
  const t = DICTIONARIES[locale].hero;

  return (
    <section className="relative overflow-hidden bg-grid-pattern pt-14 pb-20 sm:pt-20 sm:pb-28">
      {/* Ambient Mesh Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-sky-500/20 via-indigo-500/15 to-purple-500/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            {/* Live availability badge */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{t.badge}</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
              {t.h1Start}
              <span className="text-gradient">{t.h1Accent}</span>
              {t.h1End}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {t.subtitle}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="#calculator"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-sky-500/25 transition hover:scale-[1.02] hover:brightness-110 sm:w-auto sm:text-base"
              >
                <span>{t.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-6 py-4 text-sm font-semibold text-white transition hover:border-sky-400/40 hover:bg-white/[0.08] sm:w-auto sm:text-base"
              >
                <Send className="h-4 w-4 text-sky-400" />
                <span>{t.ctaSecondary}</span>
              </a>
            </div>

            <p className="mt-4 flex items-center gap-2 text-xs text-slate-400 sm:text-sm">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>{t.trustNote}</span>
            </p>

            {/* Key Metrics */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4">
              {t.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-extrabold text-white sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual: Interactive Vibe-Coding Terminal Card */}
          <div className="lg:col-span-5">
            <div className="glass-card relative overflow-hidden rounded-3xl p-1 shadow-2xl shadow-sky-950/50">
              <div className="rounded-[22px] bg-[#070b14] p-5 sm:p-6">
                {/* Window top bar */}
                <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                    <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-sky-400" />
                    <span>{t.terminalTitle}</span>
                  </div>
                </div>

                {/* Terminal lines */}
                <div className="space-y-4 font-mono text-xs sm:text-[13px]">
                  {t.terminalLines.map((line, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex items-start gap-2 text-slate-200">
                        <span className="text-sky-400 select-none">$</span>
                        <span className="break-all">{line.cmd}</span>
                      </div>
                      <div className="pl-4 text-emerald-400/95">{line.out}</div>
                    </div>
                  ))}
                </div>

                {/* Lighthouse / Core Web Vitals Mini Bar */}
                <div className="mt-6 grid grid-cols-3 gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
                  {[
                    { label: "Performance", score: "100" },
                    { label: "SEO Score", score: "100" },
                    { label: "Best Practices", score: "100" },
                  ].map((m) => (
                    <div key={m.label} className="text-center">
                      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border-2 border-emerald-400/80 bg-emerald-500/10 font-mono text-xs font-bold text-emerald-300">
                        {m.score}
                      </div>
                      <div className="mt-1.5 text-[10px] font-medium text-slate-400">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Trust Pill */}
                <div className="mt-4 flex items-center justify-between rounded-xl bg-sky-500/10 px-3.5 py-2.5 text-xs text-sky-200">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Zap className="h-3.5 w-3.5 text-sky-400" />
                    Next.js 16 + TypeScript + SEO
                  </span>
                  <span className="flex items-center gap-1 text-emerald-300 font-semibold">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    TOP-1 Ready
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
