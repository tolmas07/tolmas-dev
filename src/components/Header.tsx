"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Sparkles, ArrowUpRight } from "lucide-react";
import { DICTIONARIES, Locale, LOCALES, SITE_CONFIG, getLocalePath } from "@/lib/i18n";

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const t = DICTIONARIES[locale];
  const base = getLocalePath(locale);

  const navItems = [
    { href: `${base}#services`, label: t.nav.services },
    { href: `${base}#calculator`, label: t.nav.calculator },
    { href: `${base}#portfolio`, label: t.nav.portfolio },
    { href: `${base}#vibe`, label: t.nav.process },
    { href: `${base}#about`, label: t.nav.about },
    { href: `${base}#blog`, label: t.nav.blog },
    { href: `${base}#faq`, label: t.nav.faq },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#05070d]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href={base}
          className="group flex items-center gap-2.5 text-white focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-600 text-sm font-extrabold text-white shadow-lg shadow-sky-500/25 transition group-hover:scale-105">
            TM
          </span>
          <div className="flex flex-col">
            <span className="text-base font-extrabold tracking-tight leading-none">
              {SITE_CONFIG.brandName}
            </span>
            <span className="mt-0.5 flex items-center gap-1 text-[10px] font-medium text-sky-400">
              <Sparkles className="h-2.5 w-2.5" />
              AI & Vibe Coding
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="hidden items-center gap-3 lg:flex">
          {/* Language Switcher */}
          <div
            className="flex items-center rounded-lg border border-white/10 bg-white/[0.03] p-0.5"
            role="navigation"
            aria-label="Language switcher"
          >
            {LOCALES.map((loc) => {
              const active = loc === locale;
              return (
                <Link
                  key={loc}
                  href={getLocalePath(loc)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold uppercase transition ${
                    active
                      ? "bg-sky-500/20 text-sky-300 shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {loc}
                </Link>
              );
            })}
          </div>

          <a
            href={`${base}#contact`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:brightness-110"
          >
            <span>{t.nav.cta}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <div className="flex items-center rounded-lg border border-white/10 bg-white/[0.03] p-0.5">
            {LOCALES.map((loc) => (
              <Link
                key={loc}
                href={getLocalePath(loc)}
                className={`rounded px-2 py-1 text-[11px] font-semibold uppercase ${
                  loc === locale ? "bg-sky-500/20 text-sky-300" : "text-slate-400"
                }`}
              >
                {loc}
              </Link>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg border border-white/10 p-2 text-slate-200 hover:bg-white/5"
            aria-label="Toggle Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-white/10 bg-[#070b14] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
            <a
              href={`${base}#contact`}
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-3 text-sm font-semibold text-white"
            >
              <span>{t.nav.cta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
