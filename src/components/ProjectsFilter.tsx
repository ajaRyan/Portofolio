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
    <div className="space-y-8">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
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
              className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[44px] rounded-lg text-xs font-mono transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] ${
                isSelected
                  ? "bg-[var(--text-primary)] text-[var(--bg-base)] font-semibold shadow-sm"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`px-1.5 py-0.5 rounded text-[10px] ${
                  isSelected
                    ? "bg-[var(--bg-base)] text-[var(--text-primary)]"
                    : "bg-[var(--bg-subtle)] text-[var(--text-muted)]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div className="space-y-6">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
