import { skillCategories } from "@/data/skills";
import { CheckCircle2, Code2 } from "lucide-react";

export function SkillsMatrix() {
  return (
    <div className="space-y-10">
      <div className="space-y-2 max-w-2xl">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          Technical Capabilities & Systems
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Production capabilities refined across 7+ years of building low-latency backends, distributed data platforms, and type-safe frontends.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skillCategories.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between space-y-6 hover:border-[var(--border-strong)] transition-colors"
          >
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent)] font-semibold">
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Domain</span>
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  {group.category}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {group.description}
                </p>
              </div>

              {/* Skills list */}
              <ul className="space-y-3 pt-2">
                {group.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="p-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)] space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-sm text-[var(--text-primary)]">
                        {skill.name}
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                        {skill.level}
                      </span>
                    </div>
                    {skill.notes && (
                      <p className="text-xs text-[var(--text-muted)] font-mono leading-tight">
                        {skill.notes}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
