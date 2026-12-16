"use client";

import React from "react";
import { services } from "@/data/services";
import { Reveal } from "./Reveal";
import { useLanguage } from "@/context/LanguageContext";

export function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="services"
      aria-label="Engineering Expertise"
      className="scroll-mt-24 max-w-[1216px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-24 space-y-12 sm:space-y-16"
    >
      <Reveal>
        <h2 className="text-4xl sm:text-[48px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)]">
          {t.services.heading}
        </h2>
      </Reveal>

      {/* Open 2-Column Editorial Grid (Joey Expertise layout: dot + H3 + body, zero boxes) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 lg:gap-x-24 gap-y-12 sm:gap-y-16">
        {t.services.items.map((service, idx) => {
          const matchedService = services.find((s) => s.id === service.id);
          const techList = matchedService ? matchedService.technologies : [];

          return (
            <Reveal key={service.id} delay={(idx % 2) * 0.08}>
              <article className="space-y-4">
                <div className="flex items-center gap-3">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[var(--text-primary)] shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="text-2xl sm:text-[30px] font-medium leading-[1.25] tracking-[-0.015em] text-[var(--text-primary)]">
                    {service.title}
                  </h3>
                </div>

                <div className="pl-[18px] space-y-4">
                  <p className="text-base sm:text-[19px] font-normal leading-[1.5] tracking-[-0.01em] text-[var(--text-secondary)] max-w-[44ch]">
                    {service.description}
                  </p>

                  {techList.length > 0 && (
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] tracking-[-0.01em]">
                      {techList.join(" · ")}
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
