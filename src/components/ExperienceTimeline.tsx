"use client";

import { experiences } from "@/data/experience";
import { Reveal } from "./Reveal";
import { useLanguage } from "@/context/LanguageContext";

export function ExperienceTimeline() {
  const { t, language } = useLanguage();

  return (
    <section
      id="experience"
      aria-label="Engineering Experience"
      className="scroll-mt-24 max-w-[1216px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-24 space-y-12 sm:space-y-16"
    >
      <Reveal className="space-y-3 max-w-2xl">
        <h2 className="text-4xl sm:text-[48px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)]">
          {t.experience.heading}
        </h2>
        <p className="text-base sm:text-[20px] leading-[1.45] tracking-[-0.01em] text-[var(--text-secondary)]">
          {t.experience.subheading}
        </p>
      </Reveal>

      {/* Editorial Ledger Rows (hairline-separated, zero card boxes) */}
      <div className="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
        {experiences.map((exp, idx) => {
          const localized = language === "id" ? exp.id : undefined;
          const role = localized?.role ?? exp.role;
          const company = localized?.company ?? exp.company;
          const location = localized?.location ?? exp.location;
          const description = localized?.description ?? exp.description;
          const keyContributions = localized?.keyContributions ?? exp.keyContributions;

          return (
            <Reveal key={`${exp.period}-${idx}`} delay={idx * 0.06}>
              <article className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
              {/* Left Meta Column */}
              <div className="lg:col-span-4 space-y-1">
                <p className="text-base sm:text-lg font-medium tracking-[-0.01em] text-[var(--text-primary)]">
                  {exp.period}
                </p>
                <p className="text-sm sm:text-base text-[var(--text-muted)]">
                  {location}
                </p>
              </div>

              {/* Right Content Column */}
              <div className="lg:col-span-8 space-y-5">
                <div className="space-y-1">
                  <h3 className="text-2xl sm:text-[28px] font-medium leading-[1.25] tracking-[-0.015em] text-[var(--text-primary)]">
                    {role}
                  </h3>
                  <p className="text-base sm:text-lg text-[var(--text-secondary)]">
                    {company}
                  </p>
                </div>

                <p className="text-base sm:text-[18px] leading-[1.55] text-[var(--text-secondary)]">
                  {description}
                </p>

                <ul className="space-y-2.5 text-sm sm:text-base text-[var(--text-secondary)]">
                  {keyContributions.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3 leading-[1.55]">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[var(--text-primary)] mt-2.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-xs sm:text-sm text-[var(--text-muted)] pt-1">
                  {exp.technologies.join(" · ")}
                </p>
              </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
