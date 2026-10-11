"use client";

import { profile } from "@/data/profile";
import { EmailCopyButton } from "./EmailCopyButton";
import { ArrowDown, MapPin, Terminal } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export function HeroSection() {
  const { t } = useLanguage();

  const focusItems = [
    { tag: t.hero.focusTag01, text: t.hero.focus01 },
    { tag: t.hero.focusTag02, text: t.hero.focus02 },
    { tag: t.hero.focusTag03, text: t.hero.focus03 },
  ];

  return (
    <section className="py-16 sm:py-24 border-b border-[var(--border-subtle)]">
      <div className="space-y-8">
        {/* Availability & Location Badges */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{t.hero.availability}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]">
            <MapPin className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            <span>{t.hero.location}</span>
          </div>
        </div>

        {/* Headline & Editorial Copy */}
        <div className="space-y-4 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.15]">
            {t.hero.headline}
          </h1>
          <p className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed font-normal">
            {t.hero.greetingIntro} <span className="text-[var(--text-primary)] font-semibold">{profile.name}</span>. {t.hero.greetingRole}
          </p>
        </div>

        {/* Bio summary bullets */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {focusItems.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm text-[var(--text-secondary)] leading-normal space-y-1 hover:border-[var(--border-strong)] transition-colors"
            >
              <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent)] font-medium">
                <Terminal className="w-3.5 h-3.5" />
                <span>{item.tag}</span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] pt-1">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Actions */}
        <div className="flex flex-wrap items-center gap-4 pt-4">
          <Link
            href="/#about"
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[var(--text-primary)] text-[var(--bg-base)] text-sm font-medium hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          >
            <span>{t.hero.learnMore}</span>
            <ArrowDown className="w-4 h-4" />
          </Link>

          <EmailCopyButton variant="secondary" />
        </div>
      </div>
    </section>
  );
}
