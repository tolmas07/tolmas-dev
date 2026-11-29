"use client";

import { useState } from "react";
import { ArrowUpRight, Code2, Layers, Sparkles } from "lucide-react";
import { DICTIONARIES, Locale } from "@/lib/i18n";
import { PROJECTS } from "@/lib/projects";

interface PortfolioProps {
  locale: Locale;
  onOrderSimilar: (projectTitle: string) => void;
}

export function PortfolioSection({ locale, onOrderSimilar }: PortfolioProps) {
  const t = DICTIONARIES[locale].portfolio;
  const [filter, setFilter] = useState<string>("all");

  const visibleProjects =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="portfolio" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
              <Layers className="h-3.5 w-3.5" />
              {t.tag}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 text-base text-slate-400">{t.subtitle}</p>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2">
            {t.filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  filter === f.id
                    ? "bg-sky-500 text-white shadow-lg shadow-sky-500/25"
                    : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-3xl"
            >
              {/* Visual Header Banner */}
              <div
                className={`relative flex h-44 flex-col justify-between bg-gradient-to-br ${project.gradient} p-5 border-b border-white/10`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                    {project.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
                    <Sparkles className="h-3 w-3" />
                    {project.result[locale]}
                  </span>
                </div>

                <div>
                  <div className="text-xs font-medium text-slate-200/80">
                    {project.subtitle[locale]}
                  </div>
                  <h3 className="mt-1 text-xl font-extrabold text-white">
                    {project.title[locale]}
                  </h3>
                </div>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-6">
                <p className="flex-1 text-sm leading-relaxed text-slate-300">
                  {project.description[locale]}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-sky-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <a
                    href={project.liveUrl || project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 transition hover:text-sky-300"
                  >
                    <Code2 className="h-4 w-4" />
                    <span>{t.viewCode}</span>
                  </a>
                  <a
                    href="#contact"
                    onClick={() => onOrderSimilar(project.title[locale])}
                    className="inline-flex items-center gap-1 rounded-lg bg-sky-500/15 px-3 py-1.5 text-xs font-bold text-sky-300 transition hover:bg-sky-500 hover:text-white"
                  >
                    <span>{t.orderSimilar}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
