import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { projects } from "@/data/projects";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Cpu, HardDrive, ShieldCheck, Terminal } from "lucide-react";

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
    title: `${project.title} — Architecture Case Study`,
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
    <article className="py-12 sm:py-20 space-y-12">
      {/* Back button */}
      <div>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] rounded p-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all projects</span>
        </Link>
      </div>

      {/* Header Info */}
      <div className="space-y-6 border-b border-[var(--border-subtle)] pb-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-3 py-1 rounded-md text-xs font-mono font-medium bg-[var(--bg-subtle)] text-[var(--accent)] border border-[var(--border-subtle)]">
            {project.category}
          </span>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {project.period}
          </span>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            Role: <strong className="text-[var(--text-primary)]">{project.role}</strong>
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.1]">
          {project.title}
        </h1>

        <p className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-3xl">
          {project.tagline}
        </p>

        {/* Quick Links */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-lg bg-[var(--text-primary)] text-[var(--bg-base)] text-sm font-medium hover:opacity-90 transition-opacity"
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
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
            >
              <span>GitHub Source</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {/* Metrics Grid */}
      {project.metrics && project.metrics.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
            Quantifiable Impact & Verification
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {project.metrics.map((m, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] space-y-1"
              >
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-[var(--text-primary)]">
                  {m.value}
                </div>
                <div className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Narrative Section: Problem & Solution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="p-6 sm:p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] space-y-3">
          <h2 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[var(--accent)]" />
            <span>The Core Challenge</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {project.problem}
          </p>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] space-y-3">
          <h2 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[var(--accent)]" />
            <span>Architectural Solution</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {project.solution}
          </p>
        </section>
      </div>

      {/* Architecture Deep Dive */}
      <section className="p-6 sm:p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] space-y-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent)] font-semibold">
            <Terminal className="w-3.5 h-3.5" />
            <span>System Mechanics</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            Key Architecture & Implementation Decisions
          </h2>
        </div>

        <ul className="space-y-3">
          {project.architectureDetails.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 p-3.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-sm text-[var(--text-secondary)]"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Technologies Used */}
      <section className="space-y-3">
        <h2 className="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)]">
          Technology & Tooling Stack
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Bottom Navigation */}
      <div className="pt-8 border-t border-[var(--border-subtle)] flex items-center justify-between">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>
        <Link
          href="/#contact"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] hover:underline min-h-[44px]"
        >
          <span>Discuss this architecture</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}
