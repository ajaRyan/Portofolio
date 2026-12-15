import Image from "next/image";
import Link from "next/link";
import { Project, ProjectCategory } from "@/data/projects";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

// Styleguide editorial swatch colors from Joey Figma Colors frame
const categorySurfaceMap: Record<ProjectCategory, string> = {
  "Mobile Cross-Platform": "bg-[#6E3CF5] text-white",
  "Backend & Microservices": "bg-[#151414] text-white dark:bg-[#1F1E1E]",
  "Full-Stack Web": "bg-[#0082FF] text-white",
  "Game Development": "bg-[#ED7615] text-white",
};

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const surfaceClass =
    categorySurfaceMap[project.category] ?? "bg-[#151414] text-white";

  return (
    <Reveal delay={(index % 2) * 0.08} y={32}>
      <article className="group flex flex-col gap-5 sm:gap-6">
      {/* Large Rounded Visual Showcase Canvas (Joey 32px radius, borderless) */}
      <Link
        href={`/projects/${project.slug}`}
        className={`relative flex flex-col justify-between min-h-[290px] sm:min-h-[360px] p-7 sm:p-9 rounded-[28px] sm:rounded-[32px] overflow-hidden transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:transform-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-base)] ${
          project.coverImage ? "bg-[#090D14] text-white" : surfaceClass
        }`}
      >
        {project.coverImage && (
          <>
            {/* Blurred ambient fill layer so any aspect ratio fills edge-to-edge */}
            <Image
              src={project.coverImage}
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center scale-125 blur-2xl brightness-90 saturate-125 motion-reduce:scale-110"
              priority={index < 2}
            />
            {/* Foreground mockup softly feathered into the blurred ambient fill */}
            <Image
              src={project.coverImage}
              alt={`${project.title} interface mockup`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain object-center [mask-image:radial-gradient(ellipse_94%_94%_at_50%_50%,black_74%,transparent_100%)] transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none"
              priority={index < 2}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#090D14]/92 via-[#090D14]/65 to-[#090D14]/48 transition-opacity duration-300 group-hover:opacity-90 motion-reduce:transition-none"
            />
          </>
        )}

        {/* Top Meta Row */}
        <div className="relative z-10 flex items-center justify-between gap-4 text-xs sm:text-sm font-medium tracking-[-0.01em] text-white/85">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span>{project.period}</span>
        </div>

        {/* Center Editorial Architecture Display */}
        <div className="relative z-10 my-8 space-y-3">
          <p className="text-2xl sm:text-[32px] font-medium leading-[1.15] tracking-[-0.02em] text-white">
            {project.title}
          </p>
          <p className="text-sm sm:text-base leading-[1.45] text-white/90 max-w-[38ch]">
            {project.tagline}
          </p>
        </div>

        {/* Bottom Real Metrics Strip */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="relative z-10 grid grid-cols-2 gap-x-6 gap-y-3 pt-5 border-t border-white/20">
            {project.metrics.slice(0, 4).map((metric, i) => (
              <div key={i} className="min-w-0">
                <div className="text-sm sm:text-base font-medium text-white truncate">
                  {metric.value}
                </div>
                <div className="text-xs text-white/80 truncate">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </Link>

      {/* Clean Editorial Caption Below Canvas (Joey typography) */}
      <div className="flex items-start justify-between gap-4 px-1">
        <div className="space-y-1 min-w-0">
          <h3 className="text-xl sm:text-[22px] font-medium leading-[1.35] tracking-[-0.015em] text-[var(--text-primary)]">
            <Link
              href={`/projects/${project.slug}`}
              className="hover:opacity-65 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded"
            >
              {project.title}
            </Link>
          </h3>
          <p className="text-base sm:text-[18px] font-normal leading-[1.4] tracking-[-0.01em] text-[var(--text-secondary)]">
            {project.category}
          </p>
        </div>

        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-2 min-h-[44px] text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-full"
            aria-label={`View ${project.title} repository on GitHub`}
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        )}
      </div>
      </article>
    </Reveal>
  );
}
