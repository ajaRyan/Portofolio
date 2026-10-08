import { profile } from "@/data/profile";
import { EmailCopyButton } from "./EmailCopyButton";
import { ArrowDown, MapPin, Sparkles, Terminal } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="py-16 sm:py-24 border-b border-[var(--border-subtle)]">
      <div className="space-y-8">
        {/* Availability & Location Badges */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{profile.availability}</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]">
            <MapPin className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            <span>{profile.location}</span>
          </div>
        </div>

        {/* Headline & Editorial Copy */}
        <div className="space-y-4 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.15]">
            Engineering resilient distributed backends and craft-driven web applications.
          </h1>
          <p className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed font-normal">
            Hi, I’m <span className="text-[var(--text-primary)] font-semibold">{profile.name}</span>. I design high-throughput stream engines, fault-tolerant cloud orchestration platforms, and accessible, responsive frontends with zero fluff.
          </p>
        </div>

        {/* Bio summary bullets */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {profile.bioSummary.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm text-[var(--text-secondary)] leading-normal space-y-1 hover:border-[var(--border-strong)] transition-colors"
            >
              <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent)] font-medium">
                <Terminal className="w-3.5 h-3.5" />
                <span>0{idx + 1} // Focus</span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] pt-1">
                {item}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Actions */}
        <div className="flex flex-wrap items-center gap-4 pt-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[var(--text-primary)] text-[var(--bg-base)] text-sm font-medium hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          >
            <span>View Architecture Case Studies</span>
            <ArrowDown className="w-4 h-4" />
          </Link>

          <EmailCopyButton variant="secondary" />
        </div>
      </div>
    </section>
  );
}
