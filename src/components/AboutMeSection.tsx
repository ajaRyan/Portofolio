"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { aboutMeData } from "@/data/about";
import { CircularProgress } from "./CircularProgress";
import { useLanguage } from "@/context/LanguageContext";

export function AboutMeSection() {
  const [imgSrc, setImgSrc] = useState(aboutMeData.avatarUrl);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const { t, language } = useLanguage();

  const allSkillsSorted = aboutMeData.getAllSkillsSorted();
  const currentlyLearning = aboutMeData.getCurrentlyLearningSkills();

  const checkScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollContainerRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const handleScroll = (direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollAmount = direction === "left" ? -320 : 320;
    el.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  const handleImageError = () => {
    // If local uploaded image is not found at /images/avatar.jpg, fallback to editorial AI portrait
    if (imgSrc !== aboutMeData.fallbackAvatarUrl) {
      setImgSrc(aboutMeData.fallbackAvatarUrl);
    }
  };

  return (
    <section
      id="about"
      aria-label="About Me & Core Engineering Competencies"
      className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10 lg:p-12 space-y-12 transition-all shadow-sm"
    >
      {/* 1. Header: Title & Subtitle */}
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
          {t.about.title}
        </h2>
        <p className="text-xs sm:text-sm font-mono tracking-wide text-[var(--text-secondary)]">
          {t.about.subtitle}
        </p>
      </div>

      {/* Middle row: arch portrait photo and biography */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Portrait with Architectural Rounded Arch Frame */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[320px] sm:max-w-[360px] aspect-[3/4] rounded-t-[140px] sm:rounded-t-[160px] rounded-b-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-subtle)] shadow-md group">
            <Image
              src={imgSrc}
              alt="Portrait of Defrian Aidi Ansyah"
              fill
              sizes="(max-width: 640px) 100vw, 360px"
              priority
              onError={handleImageError}
              className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-500"
            />
            {/* Subtle bottom gradient vignette for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-surface)]/40 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Right column: biography */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)] font-normal">
            <p className="text-justify sm:text-left">
              {t.about.paragraph1}
            </p>
            <p className="text-justify sm:text-left">
              {t.about.paragraph2}
            </p>
          </div>
        </div>
      </div>

      {/* 3. Bottom Row: Horizontally Scrollable Circular Progress Skills (Ordered Descending) */}
      <div className="pt-8 border-t border-[var(--border-subtle)] space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <h3 className="text-sm font-semibold tracking-wide uppercase font-mono text-[var(--accent)]">
              {t.about.proficienciesHeading}
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              {t.about.proficienciesSubheading}
            </p>
          </div>

          {/* Carousel Left / Right Navigation Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleScroll("left")}
              disabled={!canScrollLeft}
              aria-label={t.about.scrollLeftAria}
              className={`p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all min-h-[36px] min-w-[36px] flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[var(--accent)] ${
                canScrollLeft
                  ? "hover:bg-[var(--bg-subtle)] opacity-100 cursor-pointer"
                  : "opacity-35 cursor-not-allowed"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll("right")}
              disabled={!canScrollRight}
              aria-label={t.about.scrollRightAria}
              className={`p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all min-h-[36px] min-w-[36px] flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[var(--accent)] ${
                canScrollRight
                  ? "hover:bg-[var(--bg-subtle)] opacity-100 cursor-pointer"
                  : "opacity-35 cursor-not-allowed"
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Track */}
        <div
          ref={scrollContainerRef}
          tabIndex={0}
          role="region"
          aria-label="Skills proficiency carousel, ordered descending"
          className="flex items-center gap-6 sm:gap-8 overflow-x-auto pb-4 pt-2 no-scrollbar scroll-smooth focus:outline-none focus:ring-1 focus:ring-[var(--accent)] rounded-xl"
          style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }}
        >
          {allSkillsSorted.map((skill) => (
            <div
              key={skill.id}
              className="flex-shrink-0"
              style={{ scrollSnapAlign: "start" }}
            >
              <CircularProgress
                id={skill.id}
                name={skill.name}
                proficiency={skill.proficiency}
                iconPath={skill.icon}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Currently Learning section */}
      <div className="pt-8 border-t border-[var(--border-subtle)] space-y-6">
        <div className="space-y-0.5">
          <h3 className="text-sm font-semibold tracking-wide uppercase font-mono text-[var(--accent-hover)] dark:text-[var(--accent)]">
            {t.about.learningHeading}
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            {t.about.learningSubheading}
          </p>
        </div>

        <div
          role="list"
          aria-label={t.about.learningHeading}
          className="grid grid-cols-1 sm:grid-cols-3 gap-5"
        >
          {currentlyLearning.map((item) => (
            <div
              key={item.id}
              role="listitem"
              className="flex flex-col items-center text-center gap-3 p-5 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-base)]/60 hover:border-[var(--accent)] transition-colors"
            >
              <CircularProgress
                id={item.id}
                name={item.name}
                iconPath={item.icon}
                size={96}
                strokeWidth={6}
                variant="learning"
                statusLabel={t.about.learningStatusLabel}
              />
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed max-w-[26ch]">
                {language === "id" ? item.focusId : item.focusEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
