import { Zap, CheckCircle2 } from "lucide-react";
import { DICTIONARIES, Locale } from "@/lib/i18n";

interface VibeProps {
  locale: Locale;
}

export function VibeCodingAdvantage({ locale }: VibeProps) {
  const t = DICTIONARIES[locale].vibe;

  return (
    <section id="vibe" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-purple-300">
            <Zap className="h-3.5 w-3.5" />
            {t.tag}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">{t.subtitle}</p>
        </div>

        {/* Mobile Stacked Comparison Cards (no horizontal scroll needed!) */}
        <div className="mt-10 space-y-4 md:hidden">
          {t.comparison.map((row) => (
            <div key={row.metric} className="glass-card rounded-2xl p-4">
              <div className="text-sm font-extrabold text-white">{row.metric}</div>
              <div className="mt-3 rounded-xl border border-sky-400/30 bg-sky-500/15 p-3">
                <div className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                  {t.tableHeaders[3]}
                </div>
                <div className="mt-1 flex items-center gap-2 text-sm font-bold text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{row.tolmas}</span>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl bg-white/[0.03] p-2.5">
                  <div className="text-[10px] font-semibold uppercase text-slate-500">
                    {t.tableHeaders[1]}
                  </div>
                  <div className="mt-1 text-slate-300">{row.agency}</div>
                </div>
                <div className="rounded-xl bg-white/[0.03] p-2.5">
                  <div className="text-[10px] font-semibold uppercase text-slate-500">
                    {t.tableHeaders[2]}
                  </div>
                  <div className="mt-1 text-slate-300">{row.freelance}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop / Tablet Comparison Table */}
        <div className="glass-card mt-12 hidden overflow-x-auto rounded-3xl p-4 md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-400">
                <th className="px-5 py-4 font-semibold">{t.tableHeaders[0]}</th>
                <th className="px-5 py-4 font-semibold">{t.tableHeaders[1]}</th>
                <th className="px-5 py-4 font-semibold">{t.tableHeaders[2]}</th>
                <th className="rounded-t-2xl bg-sky-500/15 px-5 py-4 font-bold text-sky-300">
                  {t.tableHeaders[3]}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {t.comparison.map((row) => (
                <tr key={row.metric} className="transition hover:bg-white/[0.02]">
                  <td className="px-5 py-4 font-semibold text-white">{row.metric}</td>
                  <td className="px-5 py-4 text-slate-400">{row.agency}</td>
                  <td className="px-5 py-4 text-slate-400">{row.freelance}</td>
                  <td className="bg-sky-500/10 px-5 py-4 font-semibold text-emerald-300">
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      {row.tolmas}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 5-Step Process */}
        <div className="mt-20">
          <h3 className="text-center text-2xl font-extrabold text-white sm:text-3xl">
            {t.processTitle}
          </h3>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {t.steps.map((step) => (
              <div
                key={step.num}
                className="glass-card glass-card-hover relative rounded-2xl p-5"
              >
                <span className="font-mono text-2xl font-extrabold text-sky-400/90">
                  {step.num}
                </span>
                <h4 className="mt-3 text-base font-bold text-white">{step.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
