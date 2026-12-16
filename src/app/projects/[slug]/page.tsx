import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { projects } from "@/data/projects";
import { Reveal } from "@/components/Reveal";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Architecture Case Study`,
    description: project.tagline,
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="max-w-[1216px] mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-20 space-y-16">
      {/* Back Navigation */}
      <div>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-base font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all projects</span>
        </Link>
      </div>

      {/* Editorial Header */}
      <Reveal immediate y={28}>
        <header className="space-y-8 pb-12 border-b border-[var(--border-subtle)]">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm sm:text-base text-[var(--text-secondary)]">
          <span className="text-[var(--text-primary)] font-medium">
            {project.category}
          </span>
          <span>{project.period}</span>
          <span>Role: {project.role}</span>
        </div>

        <h1 className="text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[1.05] tracking-[-0.03em] text-[var(--text-primary)] max-w-4xl">
          {project.title}
        </h1>

        <p className="text-lg sm:text-[22px] text-[var(--text-secondary)] leading-[1.45] tracking-[-0.01em] max-w-3xl">
          {project.tagline}
        </p>

        {/* External Action Pills */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-[var(--bg-inverted)] text-[var(--text-inverted)] text-sm sm:text-base font-medium hover:opacity-85 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              <span>Live Deployment</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm sm:text-base font-medium hover:bg-[var(--bg-subtle)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              <span>GitHub Repository</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </div>
        </header>
      </Reveal>

      {/* Metrics Strip */}
      {project.metrics && project.metrics.length > 0 && (
        <Reveal>
          <section aria-label="Project specifications" className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
            {project.metrics.map((m, i) => (
              <div
                key={i}
                className="p-6 rounded-[24px] bg-[var(--bg-surface)] space-y-1.5"
              >
                <div className="text-xl sm:text-2xl font-medium tracking-[-0.015em] text-[var(--text-primary)]">
                  {m.value}
                </div>
                <div className="text-sm text-[var(--text-secondary)]">
                  {m.label}
                </div>
              </div>
            ))}
          </section>
        </Reveal>
      )}

      {/* Challenge & Architecture (2-Column Editorial Split) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 pt-4">
        <Reveal>
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span
                className="w-1.5 h-1.5 rounded-full bg-[var(--text-primary)] shrink-0"
                aria-hidden="true"
              />
              <h2 className="text-2xl sm:text-[30px] font-medium tracking-[-0.015em] text-[var(--text-primary)]">
                The Core Challenge
              </h2>
            </div>
            <p className="pl-[18px] text-base sm:text-[19px] text-[var(--text-secondary)] leading-[1.55]">
              {project.problem}
            </p>
          </section>
        </Reveal>

        <Reveal delay={0.08}>
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <span
                className="w-1.5 h-1.5 rounded-full bg-[var(--text-primary)] shrink-0"
                aria-hidden="true"
              />
              <h2 className="text-2xl sm:text-[30px] font-medium tracking-[-0.015em] text-[var(--text-primary)]">
                Architectural Solution
              </h2>
            </div>
            <p className="pl-[18px] text-base sm:text-[19px] text-[var(--text-secondary)] leading-[1.55]">
              {project.solution}
            </p>
          </section>
        </Reveal>
      </div>

      {/* Key Architecture Decisions */}
      <Reveal>
        <section className="pt-12 border-t border-[var(--border-subtle)] space-y-8">
        <h2 className="text-3xl sm:text-[40px] font-medium tracking-[-0.02em] text-[var(--text-primary)]">
          Key Architecture Decisions
        </h2>

        <ul className="divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
          {project.architectureDetails.map((item, idx) => (
            <li
              key={idx}
              className="py-5 sm:py-6 flex items-baseline gap-6 text-base sm:text-[19px] text-[var(--text-secondary)] leading-[1.5]"
            >
              <span className="text-sm font-medium text-[var(--text-muted)] shrink-0">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        </section>
      </Reveal>

      {/* Technology Stack */}
      <section className="space-y-5">
        <h2 className="text-2xl sm:text-[28px] font-medium tracking-[-0.015em] text-[var(--text-primary)]">
          Technology Stack
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 rounded-full text-sm bg-[var(--bg-surface)] text-[var(--text-primary)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Bottom Navigation */}
      <div className="pt-10 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-base font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>
        <Link
          href="/#contact"
          className="inline-flex items-center gap-2 text-base font-medium text-[var(--text-primary)] hover:opacity-65 transition-opacity min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded"
        >
          <span>Discuss this architecture</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}
