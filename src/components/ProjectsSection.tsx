"use client";

import { FolderGit2 } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectsFilter } from "./ProjectsFilter";
import { useLanguage } from "@/context/LanguageContext";

export function ProjectsSection() {
  const { t } = useLanguage();

  return (
    <section
      id="projects"
      aria-label="Selected Software Projects"
      className="scroll-mt-24 space-y-8"
    >
      <div className="space-y-3 max-w-2xl">
        <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent)] font-semibold tracking-wide uppercase">
          <FolderGit2 className="w-4 h-4" />
          <span>{t.projects.badge}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          {t.projects.heading}
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {t.projects.description}
        </p>
      </div>

      <ProjectsFilter projects={projects} />
    </section>
  );
}
