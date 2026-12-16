"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export function LanguageToggle() {
  const { language, toggleLanguage, t } = useLanguage();

  const currentLangLabel = language.toUpperCase();
  const nextLangLabel = language === "en" ? "ID" : "EN";

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="inline-flex items-center justify-center gap-1 px-3.5 h-11 min-w-[44px] rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] text-xs font-medium tracking-[-0.01em] select-none cursor-pointer"
      aria-label={t.nav.langToggleAria}
      title={t.nav.langToggleTitle}
    >
      <span>{currentLangLabel}</span>
      <span className="text-[var(--text-muted)]">/ {nextLangLabel}</span>
    </button>
  );
}
