"use client";

import { FormEvent, useState } from "react";
import { Send, Mail, CheckCircle2, Clock, ExternalLink, AlertCircle, MapPin } from "lucide-react";
import { DICTIONARIES, Locale, SITE_CONFIG } from "@/lib/i18n";

interface ContactSectionProps {
  locale: Locale;
  prefilledProjectType?: string;
  prefilledMessage?: string;
}

export function ContactSection({
  locale,
  prefilledProjectType,
  prefilledMessage,
}: ContactSectionProps) {
  const t = DICTIONARIES[locale].contact;
  const projectTypes = DICTIONARIES[locale].calculator.types;

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [projectType, setProjectType] = useState(
    prefilledProjectType || projectTypes[1].label
  );
  const [message, setMessage] = useState(prefilledMessage || "");
  const [websiteHp, setWebsiteHp] = useState(""); // honeypot anti-spam
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [telegramLink, setTelegramLink] = useState<string>(SITE_CONFIG.telegramUrl);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setStatus("loading");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          projectType,
          message: message.trim(),
          locale,
          website: websiteHp,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        return;
      }
      if (data.telegramDirectUrl) {
        setTelegramLink(data.telegramDirectUrl);
      }
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
            {t.tag}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">{t.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Form Card */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <h3 className="text-xl font-bold text-white">{t.formTitle}</h3>

            {status === "success" ? (
              <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                <h4 className="mt-4 text-xl font-bold text-white">{t.successTitle}</h4>
                <p className="mt-2 text-sm text-slate-300">{t.successDesc}</p>
                <a
                  href={telegramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-sky-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition hover:bg-sky-400"
                >
                  <Send className="h-4 w-4" />
                  <span>{t.openTelegramNow}</span>
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                {/* Honeypot field for bots */}
                <input
                  type="text"
                  name="website"
                  value={websiteHp}
                  onChange={(e) => setWebsiteHp(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="lead-name"
                      className="mb-1.5 block text-xs font-semibold text-slate-300"
                    >
                      {t.nameLabel} *
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      className="w-full rounded-xl border border-white/10 bg-[#070b14] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lead-contact"
                      className="mb-1.5 block text-xs font-semibold text-slate-300"
                    >
                      {t.contactLabel} *
                    </label>
                    <input
                      id="lead-contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder={t.contactPlaceholder}
                      className="w-full rounded-xl border border-white/10 bg-[#070b14] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lead-project"
                    className="mb-1.5 block text-xs font-semibold text-slate-300"
                  >
                    {t.projectLabel}
                  </label>
                  <select
                    id="lead-project"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#070b14] px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400"
                  >
                    {projectTypes.map((pt) => (
                      <option key={pt.id} value={pt.label}>
                        {pt.label} (от ${pt.basePrice})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="lead-message"
                    className="mb-1.5 block text-xs font-semibold text-slate-300"
                  >
                    {t.messageLabel}
                  </label>
                  <textarea
                    id="lead-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.messagePlaceholder}
                    className="w-full rounded-xl border border-white/10 bg-[#070b14] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400"
                  />
                </div>

                {status === "error" && (
                  <div className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{t.errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-sky-500/25 transition hover:brightness-110 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{status === "loading" ? t.submittingBtn : t.submitBtn}</span>
                </button>
              </form>
            )}
          </div>

          {/* Direct Channels */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <h3 className="text-xl font-bold text-white">{t.directTitle}</h3>
              <p className="mt-2 text-sm text-slate-400">{t.directDesc}</p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
                <Clock className="h-3.5 w-3.5" />
                <span>{t.responseTime}</span>
              </div>

              <div className="mt-6 space-y-3">
                <a
                  href={SITE_CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-sky-400/30 bg-sky-500/10 p-4 transition hover:bg-sky-500/20"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500 text-white">
                      <Send className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">Telegram</div>
                      <div className="font-mono text-xs text-sky-300">
                        @{SITE_CONFIG.telegramUsername}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-sky-300" />
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-white/25 hover:bg-white/[0.06]"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">Email</div>
                      <div className="font-mono text-xs text-slate-300">
                        {SITE_CONFIG.email}
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400" />
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="text-xs leading-relaxed text-slate-300">
                    {SITE_CONFIG.location[locale]}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Proof Links */}
            <div className="glass-card grid grid-cols-3 gap-3 rounded-3xl p-4 text-center text-xs font-semibold">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white/[0.03] py-3 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                GitHub
              </a>
              <a
                href={SITE_CONFIG.kworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white/[0.03] py-3 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                Kwork
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white/[0.03] py-3 text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
