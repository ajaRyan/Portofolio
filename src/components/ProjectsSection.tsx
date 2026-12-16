"use client";

import { projects } from "@/data/projects";
import { ProjectsFilter } from "./ProjectsFilter";
import { Reveal } from "./Reveal";
import { useLanguage } from "@/context/LanguageContext";

export function ProjectsSection() {
  const { t } = useLanguage();

  return (
    <section
      id="projects"
      aria-label="Selected Software Projects"
      className="scroll-mt-24 max-w-[1216px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-24 space-y-12 sm:space-y-16"
    >
      <Reveal className="space-y-3 max-w-[480px]">
        <h2 className="text-4xl sm:text-[48px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)]">
          {t.projects.heading}
        </h2>
        <p className="text-base sm:text-[20px] leading-[1.45] tracking-[-0.01em] text-[var(--text-secondary)]">
          {t.projects.description}
        </p>
      </Reveal>

      <ProjectsFilter projects={projects} />
    </section>
  );
}
