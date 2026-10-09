"use client";

import React, { useState, useId } from "react";
import { starterPacks, StarterPack, Technology } from "@/data/skills";
import { TechLogo } from "./TechLogo";
import { Search, ChevronLeft, ChevronRight, Layers, X } from "lucide-react";

export function SkillsMatrix() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTechByPack, setActiveTechByPack] = useState<Record<string, string | null>>({});
  const [currentPage, setCurrentPage] = useState(0);
  const searchInputId = useId();

  // Filter packs based on query matching title, tagline, description, or contained tech names
  const filteredPacks = starterPacks.filter((pack) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    const inTitle = pack.title.toLowerCase().includes(q);
    const inTagline = pack.tagline.toLowerCase().includes(q);
    const inDesc = pack.description.toLowerCase().includes(q);
    const inTech = pack.technologies.some((t) => t.name.toLowerCase().includes(q) || t.role.toLowerCase().includes(q));
    return inTitle || inTagline || inDesc || inTech;
  });

  // When row is 3 and column is 2, pageSize is 6 (3 rows x 2 cols)
  const PAGE_SIZE = 6;
  const totalPages = Math.ceil(filteredPacks.length / PAGE_SIZE);
  const safeCurrentPage = totalPages > 0 ? Math.min(currentPage, totalPages - 1) : 0;
  const currentPacks = filteredPacks.slice(
    safeCurrentPage * PAGE_SIZE,
    (safeCurrentPage + 1) * PAGE_SIZE
  );

  const handleToggleTech = (packId: string, techId: string) => {
    setActiveTechByPack((prev) => ({
      ...prev,
      [packId]: prev[packId] === techId ? null : techId,
    }));
  };

  const handleClearTech = (packId: string) => {
    setActiveTechByPack((prev) => ({
      ...prev,
      [packId]: null,
    }));
  };

  return (
    <section aria-label="Development Starter Packs & Technology Matrix" className="space-y-8">
      {/* Header and description */}
      <div className="space-y-3 max-w-2xl">
        <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent)] font-semibold">
          <Layers className="w-4 h-4" />
          <span>Development Starter Packs</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          Engineering Kits & Architecture Stacks
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          Curated technology starter kits configured for real production systems. Select any technology icon to inspect runtime roles, type systems, and architectural decisions.
        </p>
      </div>

      {/* Search Input Bar (matching reference mockup with high contrast and accessible controls) */}
      <div className="space-y-2">
        <label htmlFor={searchInputId} className="block text-xs font-mono font-medium text-[var(--text-secondary)]">
          Search starter packs & technologies
        </label>
        <div className="relative max-w-xl">
          <input
            id={searchInputId}
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(0);
            }}
            placeholder="Type your favorite stack (e.g. Next.js, Mobile, Docker)..."
            className="w-full pl-11 pr-10 py-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent transition-all shadow-sm"
          />
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setCurrentPage(0);
              }}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              aria-label="Clear search input"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Empty State */}
      {filteredPacks.length === 0 && (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 text-center space-y-3">
          <p className="text-sm font-medium text-[var(--text-primary)]">
            No starter packs found matching &ldquo;{searchQuery}&rdquo;.
          </p>
          <p className="text-xs text-[var(--text-secondary)]">
            Try searching for terms like &ldquo;Next.js&rdquo;, &ldquo;React Native&rdquo;, &ldquo;Go&rdquo;, or &ldquo;PostgreSQL&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="inline-flex items-center px-4 py-2 text-xs font-mono font-medium rounded-lg bg-[var(--bg-subtle)] hover:bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-colors"
          >
            Reset filter
          </button>
        </div>
      )}

      {/* Grid: 2 columns on tablet/desktop, 1 column on mobile screens */}
      {filteredPacks.length > 0 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentPacks.map((pack) => {
              const activeTechId = activeTechByPack[pack.id];
              const activeTech = pack.technologies.find((t) => t.id === activeTechId);

              return (
                <article
                  key={pack.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7 flex flex-col justify-between space-y-5 hover:border-[var(--border-strong)] transition-all shadow-sm"
                >
                  {/* Top content: Title and descriptive context */}
                  <div className="space-y-2.5">
                    <div className="space-y-1">
                      <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)]">
                        {pack.title}
                      </h3>
                      <p className="text-xs font-mono text-[var(--accent)] font-medium">
                        {pack.tagline}
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {pack.description}
                    </p>
                  </div>

                  {/* Reserved detail space: shows active technology name & architectural role */}
                  <div
                    aria-live="polite"
                    className={`min-h-[72px] rounded-xl border transition-all p-3.5 flex flex-col justify-center ${
                      activeTech
                        ? "bg-[var(--bg-subtle)] border-[var(--border-strong)] text-[var(--text-primary)]"
                        : "bg-transparent border-dashed border-[var(--border-subtle)] text-[var(--text-muted)]"
                    }`}
                  >
                    {activeTech ? (
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-xs sm:text-sm text-[var(--text-primary)]">
                              {activeTech.name}
                            </span>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--accent)]">
                              {activeTech.role}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleClearTech(pack.id)}
                            className="text-[10px] font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] focus:outline-none focus:underline"
                            aria-label={`Close ${activeTech.name} details`}
                          >
                            Hide
                          </button>
                        </div>
                        <p className="text-xs text-[var(--text-secondary)] leading-normal">
                          {activeTech.detail}
                        </p>
                      </div>
                    ) : (
                      <p className="text-xs text-center font-mono">
                        Click any technology icon below to inspect architecture details
                      </p>
                    )}
                  </div>

                  {/* Bottom action row: Interactive SVG Tech Logo icons with Popover Badges */}
                  <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                    <div className="flex items-center flex-wrap gap-2.5" role="group" aria-label={`Technologies in ${pack.title}`}>
                      {pack.technologies.map((tech) => {
                        const isSelected = activeTechId === tech.id;
                        return (
                          <div key={tech.id} className="relative group">
                            <button
                              type="button"
                              onClick={() => handleToggleTech(pack.id, tech.id)}
                              aria-pressed={isSelected}
                              aria-label={`Inspect ${tech.name} (${tech.role})`}
                              className={`w-10 h-10 rounded-xl p-2 flex items-center justify-center border transition-all focus:outline-none focus:ring-2 focus:ring-[var(--accent)] ${
                                isSelected
                                  ? "border-[var(--accent)] bg-[var(--bg-subtle)] scale-105 shadow-md"
                                  : "border-[var(--border-subtle)] bg-[var(--bg-base)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]"
                              }`}
                            >
                              <TechLogo id={tech.id} name={tech.name} iconPath={tech.icon} className="w-5 h-5" />
                            </button>

                            {/* Interactive popover badge anchored to the icon */}
                            <div
                              role="tooltip"
                              className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 pointer-events-none transition-all duration-150 z-30 ${
                                isSelected
                                  ? "opacity-100 translate-y-0"
                                  : "opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0"
                              }`}
                            >
                              <div className="px-2.5 py-1 rounded-md bg-[var(--text-primary)] text-[var(--bg-base)] text-[10px] font-mono font-medium whitespace-nowrap shadow-lg flex items-center gap-1.5">
                                <span>{tech.name}</span>
                                <span className="opacity-75">({tech.role})</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="text-[11px] font-mono text-[var(--text-muted)] shrink-0">
                      {pack.technologies.length} tech modules
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Swipe / Pagination navigation when items exceed 6 (3 rows x 2 cols) */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-4 border-t border-[var(--border-subtle)]">
              <div className="text-xs font-mono text-[var(--text-secondary)]">
                Showing pack {safeCurrentPage * PAGE_SIZE + 1} &ndash; {Math.min((safeCurrentPage + 1) * PAGE_SIZE, filteredPacks.length)} of {filteredPacks.length}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentPage((prev) => Math.max(0, prev - 1))}
                  disabled={safeCurrentPage === 0}
                  aria-label="Previous starter packs page"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-mono text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentPage(idx)}
                      aria-label={`Go to page ${idx + 1}`}
                      className={`w-7 h-7 rounded-md font-mono text-xs flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] ${
                        safeCurrentPage === idx
                          ? "bg-[var(--accent)] text-white font-bold"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setCurrentPage((prev) => Math.min(totalPages - 1, prev + 1))}
                  disabled={safeCurrentPage >= totalPages - 1}
                  aria-label="Next starter packs page"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-mono text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
