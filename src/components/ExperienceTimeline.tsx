"use client";

import { experiences } from "@/data/experience";
import { Calendar, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function ExperienceTimeline() {
  const { t, language } = useLanguage();

  return (
    <div className="space-y-10">
      <div className="space-y-2 max-w-2xl">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          {t.experience.heading}
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          {t.experience.subheading}
        </p>
      </div>

      <div className="space-y-8 relative before:absolute before:inset-0 before:left-3 sm:before:left-4 before:w-[1px] before:bg-[var(--border-subtle)]">
        {experiences.map((exp, idx) => {
          const localized = language === "id" ? exp.id : undefined;
          const role = localized?.role ?? exp.role;
          const company = localized?.company ?? exp.company;
          const location = localized?.location ?? exp.location;
          const description = localized?.description ?? exp.description;
          const keyContributions = localized?.keyContributions ?? exp.keyContributions;

          return (
            <div
              key={`${exp.period}-${idx}`}
              className="relative pl-8 sm:pl-10 space-y-4 group"
            >
              <span className="absolute left-[7px] sm:left-[11px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-[var(--bg-base)] bg-[var(--accent)]" />

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-4 hover:border-[var(--border-strong)] transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                      {role}
                    </h3>
                    <div className="text-sm font-medium text-[var(--accent)]">
                      {company}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {location}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {description}
                </p>

                <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] list-disc list-inside">
                  {keyContributions.map((bullet, bIdx) => (
                    <li key={bIdx} className="leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-[var(--bg-subtle)] text-[var(--text-muted)] border border-[var(--border-subtle)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
