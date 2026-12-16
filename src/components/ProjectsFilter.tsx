"use client";

import { useState } from "react";
import { Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

interface ProjectsFilterProps {
  projects: Project[];
}

export function ProjectsFilter({ projects }: ProjectsFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    "Mobile Cross-Platform",
    "Backend & Microservices",
    "Full-Stack Web",
    "Game Development",
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter projects by category">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          const count =
            cat === "All"
              ? projects.length
              : projects.filter((p) => p.category === cat).length;

          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={isSelected}
              className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full text-sm tracking-[-0.01em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] cursor-pointer ${
                isSelected
                  ? "bg-[var(--bg-inverted)] text-[var(--text-inverted)] font-medium"
                  : "bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
              }`}
            >
              <span>{cat}</span>
              <span className="text-xs opacity-65">{count}</span>
            </button>
          );
        })}
      </div>

      {/* 2-Column Editorial Project Grid (matching Joey Figma layout) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 sm:gap-y-16">
        {filteredProjects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}
