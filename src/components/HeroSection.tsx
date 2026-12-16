"use client";

import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { profile } from "@/data/profile";
import { EmailCopyButton } from "./EmailCopyButton";
import { Reveal } from "./Reveal";
import { useLanguage } from "@/context/LanguageContext";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section
      aria-label="Introduction"
      className="max-w-[1216px] mx-auto px-5 sm:px-8 lg:px-10 pt-10 sm:pt-16 pb-20 sm:pb-28"
    >
      {/* Display Headline + Scroll Down Pill (Joey Hero composition) */}
      <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <Reveal immediate y={32}>
          <h1 className="text-[clamp(3.5rem,11.5vw,9.25rem)] font-medium leading-[0.92] tracking-[-0.035em] text-[var(--text-primary)]">
            <span className="block">{t.hero.displayLine1}</span>
            <span className="block">{t.hero.displayLine2}</span>
          </h1>
        </Reveal>

        <Reveal immediate delay={0.1} y={24} className="self-start lg:self-end shrink-0">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2.5 px-7 py-5 min-h-[56px] rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm sm:text-[17px] font-medium tracking-[-0.01em] hover:bg-[var(--bg-subtle)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <span>{t.hero.scrollDown}</span>
            <ArrowDown className="w-4 h-4 shrink-0" />
          </Link>
        </Reveal>
      </div>

      {/* Editorial 2-Column Intro Strip */}
      <Reveal immediate delay={0.18} y={24} className="mt-16 sm:mt-24 flex flex-col md:flex-row md:items-start justify-between gap-10">
        <div className="space-y-1.5">
          <p className="text-xl sm:text-[24px] font-medium leading-[1.3] tracking-[-0.015em] text-[var(--text-primary)]">
            {t.hero.letsTalk}
          </p>
          <EmailCopyButton variant="inline" />
        </div>

        <p className="max-w-[475px] text-lg sm:text-[20px] font-normal leading-[1.45] tracking-[-0.01em] text-[var(--text-primary)]">
          {t.hero.greetingIntro} {profile.name}, {t.hero.greetingRole}
        </p>
      </Reveal>
    </section>
  );
}
