"use client";

import React from "react";
import { services } from "@/data/services";
import {
  Globe,
  Smartphone,
  Monitor,
  Server,
  Layout,
  Layers,
  LucideIcon,
  Briefcase,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Smartphone,
  Monitor,
  Server,
  Layout,
  Layers,
};

export function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="services"
      aria-label="Engineering Services"
      className="scroll-mt-24 space-y-8"
    >
      {/* Section Header */}
      <div className="space-y-3 max-w-2xl">
        <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent)] font-semibold tracking-wide uppercase">
          <Briefcase className="w-4 h-4" />
          <span>{t.services.badge}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          {t.services.heading}
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {t.services.description}
        </p>
      </div>

      {/* 3-Column Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {t.services.items.map((service) => {
          const matchedService = services.find((s) => s.id === service.id);
          const iconKey = matchedService ? matchedService.iconName : "Briefcase";
          const IconComponent = iconMap[iconKey] || Briefcase;
          const techList = matchedService ? matchedService.technologies : [];

          return (
            <article
              key={service.id}
              className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7 flex flex-col justify-between space-y-6 hover:border-[var(--border-strong)] transition-all shadow-sm hover:shadow-md"
            >
              <div className="space-y-4">
                {/* Visual Icon Badge */}
                <div className="w-12 h-12 rounded-xl bg-[var(--accent-subtle)] flex items-center justify-center text-[var(--accent)] transition-transform duration-200 group-hover:scale-105">
                  <IconComponent className="w-6 h-6 stroke-[1.8]" />
                </div>

                {/* Service Title */}
                <h3 className="text-lg font-bold text-[var(--accent)] group-hover:text-[var(--accent-hover)] transition-colors">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Technologies / Capabilities tags */}
              <div className="pt-4 border-t border-[var(--border-subtle)]/70 flex flex-wrap gap-1.5">
                {techList.map((tech) => (
                  <span
                    key={tech}
                    className="inline-block px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
