"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Languages } from "lucide-react";

export function LanguageToggle() {
  const { language, toggleLanguage, t } = useLanguage();

  const nextLangLabel = language === "en" ? "ID" : "EN";
  const currentLangLabel = language.toUpperCase();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="inline-flex items-center justify-center gap-1.5 px-2.5 h-11 min-w-[44px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] font-mono text-xs select-none"
      aria-label={t.nav.langToggleAria}
      title={t.nav.langToggleTitle}
    >
      <Languages className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
      <span className="font-semibold tracking-wider">{currentLangLabel}</span>
      <span className="text-[10px] text-[var(--text-muted)] opacity-60">/ {nextLangLabel}</span>
    </button>
  );
}
