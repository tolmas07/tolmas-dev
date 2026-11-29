"use client";

import { Check, Clock, Sparkles, ArrowRight } from "lucide-react";
import { DICTIONARIES, Locale } from "@/lib/i18n";

interface ServicesProps {
  locale: Locale;
  onSelectPlan?: (planId: string) => void;
}

export function ServicesAndPricing({ locale, onSelectPlan }: ServicesProps) {
  const t = DICTIONARIES[locale].services;

  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
            <Sparkles className="h-3.5 w-3.5" />
            {t.tag}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">{t.subtitle}</p>
        </div>

        {/* Cards Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item) => (
            <div
              key={item.id}
              className={`glass-card glass-card-hover relative flex flex-col rounded-3xl p-6 ${
                item.popular
                  ? "border-sky-400/50 ring-1 ring-sky-400/30 shadow-xl shadow-sky-500/10"
                  : ""
              }`}
            >
              {item.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-lg">
                  {t.popularBadge}
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold text-white">{item.name}</h3>
                <p className="mt-2 min-h-[48px] text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 flex items-baseline gap-1.5 border-y border-white/10 py-4">
                <span className="text-xs font-medium text-slate-400">{t.fromLabel}</span>
                <span className="text-3xl font-extrabold text-white">
                  ${item.price.toLocaleString("en-US")}
                </span>
                <span className="ml-auto inline-flex items-center gap-1 rounded-lg bg-white/5 px-2.5 py-1 text-xs font-medium text-sky-300">
                  <Clock className="h-3.5 w-3.5" />
                  {item.timeline}
                </span>
              </div>

              <ul className="mt-5 flex-1 space-y-3">
                {item.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#calculator"
                onClick={() => onSelectPlan?.(item.id)}
                className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${
                  item.popular
                    ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/25 hover:brightness-110"
                    : "border border-white/15 bg-white/5 text-white hover:border-sky-400/40 hover:bg-white/10"
                }`}
              >
                <span>{t.orderBtn}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
