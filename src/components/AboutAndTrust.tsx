import { Award, Briefcase, GraduationCap, MessageSquareHeart, Star, ExternalLink } from "lucide-react";
import { DICTIONARIES, Locale, SITE_CONFIG } from "@/lib/i18n";

interface AboutProps {
  locale: Locale;
}

export function AboutAndTrust({ locale }: AboutProps) {
  const t = DICTIONARIES[locale].about;
  const icons = [GraduationCap, Briefcase, Award, MessageSquareHeart];

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Bio */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
              {t.tag}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300">{t.bio}</p>

            {/* Verified External Profiles */}
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white transition hover:border-sky-400/50 hover:bg-white/10"
              >
                <span>GitHub: tolmas07</span>
                <ExternalLink className="h-3.5 w-3.5 text-sky-400" />
              </a>
              <a
                href={SITE_CONFIG.kworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white transition hover:border-emerald-400/50 hover:bg-white/10"
              >
                <span>Kwork Profile</span>
                <ExternalLink className="h-3.5 w-3.5 text-emerald-400" />
              </a>
            </div>
          </div>

          {/* Right Highlights Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {t.highlights.map((item, idx) => {
              const Icon = icons[idx % icons.length];
              return (
                <div
                  key={item.title}
                  className="glass-card glass-card-hover rounded-2xl p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-20">
          <h3 className="text-center text-2xl font-extrabold text-white sm:text-3xl">
            {t.testimonialsTitle}
          </h3>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.testimonials.map((rev) => (
              <div key={rev.name} className="glass-card flex flex-col rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-bold text-emerald-300">
                    {rev.result}
                  </span>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">
                  &ldquo;{rev.text}&rdquo;
                </p>
                <div className="mt-5 border-t border-white/10 pt-4">
                  <div className="text-sm font-bold text-white">{rev.name}</div>
                  <div className="text-xs text-slate-400">{rev.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
