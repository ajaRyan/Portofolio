import Link from "next/link";
import { Project } from "@/data/projects";
import { ArrowRight, ArrowUpRight, Cpu, Layers } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-6 hover:border-[var(--border-strong)] transition-all duration-200">
      {/* Top Header: Category, Period, Title */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-[var(--bg-subtle)] text-[var(--accent)] border border-[var(--border-subtle)]">
            <Layers className="w-3 h-3" />
            {project.category}
          </span>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {project.period}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
          <Link href={`/projects/${project.slug}`} className="focus:outline-none">
            {project.title}
          </Link>
        </h3>

        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {project.tagline}
        </p>
      </div>

      {/* Quantifiable Metrics Strip */}
      {project.metrics && project.metrics.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 sm:p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
          {project.metrics.map((metric, i) => (
            <div key={i} className="space-y-0.5">
              <div className="text-base sm:text-lg font-bold font-mono text-[var(--text-primary)]">
                {metric.value}
              </div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Problem & Architectural Solution Summary */}
      <div className="space-y-3 text-xs sm:text-sm text-[var(--text-secondary)]">
        <div>
          <span className="font-semibold text-[var(--text-primary)]">The Challenge: </span>
          <span>{project.problem}</span>
        </div>
        <div>
          <span className="font-semibold text-[var(--text-primary)]">Architecture: </span>
          <span>{project.solution}</span>
        </div>
      </div>

      {/* Tech Stack Pills */}
      <div className="flex flex-wrap gap-1.5 pt-2">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 rounded-md text-xs font-mono bg-[var(--bg-base)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Action Links */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--border-subtle)]">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] rounded p-1 min-h-[44px]"
        >
          <span>Read Technical Case Study</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>

        <div className="flex items-center gap-3">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] p-2 min-h-[44px] transition-colors"
              aria-label={`View ${project.title} on GitHub`}
            >
              <span>Repository</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] p-2 min-h-[44px] transition-colors"
              aria-label={`View live demo of ${project.title}`}
            >
              <span>Live System</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
