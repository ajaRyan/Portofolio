"use client";

import React, { useState, useId } from "react";
import { starterPacks } from "@/data/skills";
import { TechLogo } from "./TechLogo";
import { Reveal } from "./Reveal";
import { Search, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function SkillsMatrix() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTechByPack, setActiveTechByPack] = useState<Record<string, string | null>>({});
  const [currentPage, setCurrentPage] = useState(0);
  const searchInputId = useId();
  const { t } = useLanguage();

  const filteredPacks = starterPacks.filter((pack) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    const inTitle = pack.title.toLowerCase().includes(q);
    const inTagline = pack.tagline.toLowerCase().includes(q);
    const inDesc = pack.description.toLowerCase().includes(q);
    const inTech = pack.technologies.some(
      (tech) =>
        tech.name.toLowerCase().includes(q) ||
        tech.role.toLowerCase().includes(q)
    );
    return inTitle || inTagline || inDesc || inTech;
  });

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
    <section
      id="skills"
      aria-label="Development Starter Packs and Technology Matrix"
      className="scroll-mt-24 max-w-[1216px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-24 space-y-12"
    >
      {/* Header + Search Split */}
      <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="space-y-3 max-w-[520px]">
          <h2 className="text-4xl sm:text-[48px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)]">
            {t.skills.heading}
          </h2>
          <p className="text-base sm:text-[20px] leading-[1.45] tracking-[-0.01em] text-[var(--text-secondary)]">
            {t.skills.description}
          </p>
        </div>

        {/* Minimal Pill Search */}
        <div className="w-full lg:max-w-[380px] space-y-2">
          <label
            htmlFor={searchInputId}
            className="sr-only"
          >
            {t.skills.searchLabel}
          </label>
          <div className="relative">
            <input
              id={searchInputId}
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(0);
              }}
              placeholder={t.skills.searchPlaceholder}
              className="w-full pl-12 pr-11 py-3.5 min-h-[52px] rounded-full bg-[var(--bg-surface)] text-sm sm:text-base text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] transition-colors"
            />
            <Search className="w-4 h-4 absolute left-4.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(0);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] cursor-pointer"
                aria-label={t.skills.clearSearchAria}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </Reveal>

      {/* Empty State */}
      {filteredPacks.length === 0 && (
        <div className="rounded-[28px] bg-[var(--bg-surface)] p-10 sm:p-12 text-center space-y-4">
          <p className="text-lg font-medium text-[var(--text-primary)]">
            {t.skills.noResultsTitle} &ldquo;{searchQuery}&rdquo;.
          </p>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            {t.skills.noResultsHint}
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="inline-flex items-center px-6 py-3 min-h-[44px] text-sm font-medium rounded-full bg-[var(--bg-inverted)] text-[var(--text-inverted)] hover:opacity-85 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] cursor-pointer"
          >
            {t.skills.resetFilter}
          </button>
        </div>
      )}

      {/* 2-Column Flat Surface Packs */}
      {filteredPacks.length > 0 && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {currentPacks.map((pack, idx) => {
              const activeTechId = activeTechByPack[pack.id];
              const activeTech = pack.technologies.find((tech) => tech.id === activeTechId);

              return (
                <Reveal key={pack.id} delay={(idx % 2) * 0.08}>
                  <article className="h-full rounded-[28px] bg-[var(--bg-surface)] p-7 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-2.5">
                    <div className="space-y-1">
                      <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.015em] text-[var(--text-primary)]">
                        {pack.title}
                      </h3>
                      <p className="text-sm text-[var(--text-muted)]">
                        {pack.tagline}
                      </p>
                    </div>
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.5]">
                      {pack.description}
                    </p>
                  </div>

                  {/* Interactive Detail Panel */}
                  <div
                    aria-live="polite"
                    className={`min-h-[76px] rounded-2xl p-4 flex flex-col justify-center transition-colors ${
                      activeTech
                        ? "bg-[var(--bg-subtle)] text-[var(--text-primary)]"
                        : "bg-[var(--bg-base)]/60 text-[var(--text-muted)]"
                    }`}
                  >
                    {activeTech ? (
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-medium text-sm text-[var(--text-primary)]">
                              {activeTech.name}
                            </span>
                            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                              {activeTech.role}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleClearTech(pack.id)}
                            className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] focus:outline-none focus-visible:underline cursor-pointer"
                            aria-label={`Close ${activeTech.name} details`}
                          >
                            {t.skills.hideDetail}
                          </button>
                        </div>
                        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                          {activeTech.detail}
                        </p>
                      </div>
                    ) : (
                      <p className="text-xs sm:text-sm text-center">
                        {t.skills.inspectHint}
                      </p>
                    )}
                  </div>

                  {/* Interactive Tech Icons */}
                  <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                    <div
                      className="flex items-center flex-wrap gap-2"
                      role="group"
                      aria-label={`Technologies in ${pack.title}`}
                    >
                      {pack.technologies.map((tech) => {
                        const isSelected = activeTechId === tech.id;
                        return (
                          <button
                            key={tech.id}
                            type="button"
                            onClick={() => handleToggleTech(pack.id, tech.id)}
                            aria-pressed={isSelected}
                            aria-label={`Inspect ${tech.name} (${tech.role})`}
                            title={`${tech.name} (${tech.role})`}
                            className={`w-11 h-11 rounded-full p-2.5 flex items-center justify-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] cursor-pointer bg-white dark:bg-[#F4F4F4] ${
                              isSelected
                                ? "ring-2 ring-[var(--text-primary)] ring-offset-2 ring-offset-[var(--bg-surface)] scale-105"
                                : "hover:scale-105 opacity-90 hover:opacity-100"
                            }`}
                          >
                            <TechLogo
                              id={tech.id}
                              name={tech.name}
                              iconPath={tech.icon}
                              className="w-5 h-5"
                            />
                          </button>
                        );
                      })}
                    </div>

                    <div className="text-xs text-[var(--text-muted)] shrink-0">
                      {pack.technologies.length} {t.skills.modulesCount}
                    </div>
                  </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
              <div className="text-sm text-[var(--text-secondary)]">
                {t.skills.showingPacks} {safeCurrentPage * PAGE_SIZE + 1} -{" "}
                {Math.min((safeCurrentPage + 1) * PAGE_SIZE, filteredPacks.length)} of{" "}
                {filteredPacks.length}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentPage((prev) => Math.max(0, prev - 1))}
                  disabled={safeCurrentPage === 0}
                  aria-label="Previous starter packs page"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full bg-[var(--bg-surface)] text-sm text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] disabled:opacity-35 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{t.skills.prev}</span>
                </button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentPage(idx)}
                      aria-label={`Go to page ${idx + 1}`}
                      className={`w-10 h-10 rounded-full text-sm flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] cursor-pointer ${
                        safeCurrentPage === idx
                          ? "bg-[var(--bg-inverted)] text-[var(--text-inverted)] font-medium"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]"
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
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-full bg-[var(--bg-surface)] text-sm text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] disabled:opacity-35 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] cursor-pointer"
                >
                  <span>{t.skills.next}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
