"use client";

import { profile } from "@/data/profile";
import { EmailCopyButton } from "./EmailCopyButton";
import { ArrowUpRight, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function ContactSection() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-16 sm:py-24 border-t border-[var(--border-subtle)]">
      <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 sm:p-12 space-y-8">
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)] font-semibold">
            <Mail className="w-4 h-4" />
            <span>{t.contact.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            {t.contact.heading}
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            {t.contact.subheading}
          </p>
        </div>
        
        {/* Contact actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
          <EmailCopyButton variant="primary" showAddress={true} className="text-base py-3" />

          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          >
            <span>{t.contact.connectLinkedin}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
           <a
            href={profile.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          >
            <span>{t.contact.connectInstagram}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          >
            <span>{t.contact.inspectGithub}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Footnote */}
        <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>{t.contact.footnote}</span>
        </div>
      </div>
    </section>
  );
}
