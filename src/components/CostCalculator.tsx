"use client";

import { useMemo, useState } from "react";
import { Calculator, Check, Send, ArrowRight, Sparkles } from "lucide-react";
import { DICTIONARIES, Locale, SITE_CONFIG } from "@/lib/i18n";

interface CalculatorProps {
  locale: Locale;
  selectedTypeId: string;
  onTypeChange: (typeId: string) => void;
  onSendToForm: (brief: { projectType: string; summary: string; price: number }) => void;
}

export function CostCalculator({
  locale,
  selectedTypeId,
  onTypeChange,
  onSendToForm,
}: CalculatorProps) {
  const t = DICTIONARIES[locale].calculator;

  const [selectedAddons, setSelectedAddons] = useState<string[]>(["seo_pro", "tg_bot"]);
  const [urgencyId, setUrgencyId] = useState<string>("standard");

  const activeType = t.types.find((x) => x.id === selectedTypeId) || t.types[1];
  const activeUrgency = t.urgencies.find((u) => u.id === urgencyId) || t.urgencies[0];

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const { totalPrice, totalDays, briefText } = useMemo(() => {
    const addonSum = t.addons
      .filter((a) => selectedAddons.includes(a.id))
      .reduce((acc, a) => acc + a.price, 0);
    const addonDays = t.addons
      .filter((a) => selectedAddons.includes(a.id))
      .reduce((acc, a) => acc + a.days, 0);

    const rawPrice = (activeType.basePrice + addonSum) * activeUrgency.multiplier;
    const price = Math.round(rawPrice / 10) * 10;
    const days = Math.max(2, Math.round((activeType.baseDays + addonDays) * activeUrgency.daysFactor));

    const addonLabels = t.addons
      .filter((a) => selectedAddons.includes(a.id))
      .map((a) => a.label)
      .join(", ");

    const text = `${t.briefPrefix}\n• ${activeType.label}\n• ${
      addonLabels || "Base"
    }\n• ${activeUrgency.label}\n• ~$${price} (${days} ${t.daysUnit})`;

    return { totalPrice: price, totalDays: days, briefText: text };
  }, [activeType, activeUrgency, selectedAddons, t]);

  const telegramHref = `${SITE_CONFIG.telegramUrl}?text=${encodeURIComponent(briefText)}`;

  return (
    <section id="calculator" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">
            <Calculator className="h-3.5 w-3.5" />
            {t.tag}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">{t.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Controls */}
          <div className="glass-card space-y-8 rounded-3xl p-6 sm:p-8 lg:col-span-8">
            {/* Step 1: Type */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-sky-400">
                {t.step1}
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {t.types.map((item) => {
                  const active = item.id === activeType.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onTypeChange(item.id)}
                      className={`flex flex-col items-start rounded-2xl border p-4 text-left transition ${
                        active
                          ? "border-sky-400 bg-sky-500/15 text-white shadow-lg shadow-sky-500/10"
                          : "border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25 hover:bg-white/[0.05]"
                      }`}
                    >
                      <span className="text-sm font-bold">{item.label}</span>
                      <span className="mt-1 font-mono text-xs text-sky-300">
                        ${item.basePrice} • ~{item.baseDays} {t.daysUnit}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Addons */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-sky-400">
                {t.step2}
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {t.addons.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition ${
                        active
                          ? "border-emerald-400/60 bg-emerald-500/10 text-white"
                          : "border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                            active
                              ? "border-emerald-400 bg-emerald-500 text-slate-950"
                              : "border-white/25 bg-transparent"
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        </span>
                        <span className="text-sm font-medium">{addon.label}</span>
                      </div>
                      <span className="shrink-0 font-mono text-xs font-semibold text-emerald-300">
                        +${addon.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Urgency */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-sky-400">
                {t.step3}
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {t.urgencies.map((u) => {
                  const active = u.id === urgencyId;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => setUrgencyId(u.id)}
                      className={`rounded-xl border px-4 py-3 text-center text-sm font-semibold transition ${
                        active
                          ? "border-indigo-400 bg-indigo-500/20 text-white"
                          : "border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25"
                      }`}
                    >
                      {u.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sticky Live Summary */}
          <div className="lg:col-span-4">
            <div className="glass-card sticky top-24 rounded-3xl border-sky-400/30 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300">
                <Sparkles className="h-4 w-4" />
                {t.summaryTitle}
              </div>

              <div className="mt-6 space-y-5 border-b border-white/10 pb-6">
                <div>
                  <div className="text-xs text-slate-400">{t.estimatedPrice}</div>
                  <div className="mt-1 text-4xl font-extrabold text-white sm:text-5xl">
                    ${totalPrice.toLocaleString("en-US")}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">{t.estimatedTime}</div>
                  <div className="mt-1 text-xl font-bold text-emerald-400">
                    ~{totalDays} {t.daysUnit}
                  </div>
                </div>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-slate-400">{t.includesNote}</p>

              <div className="mt-6 space-y-3">
                <a
                  href="#contact"
                  onClick={() =>
                    onSendToForm({
                      projectType: activeType.label,
                      summary: briefText,
                      price: totalPrice,
                    })
                  }
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition hover:brightness-110"
                >
                  <span>{t.btnOrderForm}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border border-sky-400/30 bg-sky-500/10 px-5 py-3.5 text-sm font-bold text-sky-200 transition hover:bg-sky-500/20"
                >
                  <Send className="h-4 w-4" />
                  <span>{t.btnTelegram}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
