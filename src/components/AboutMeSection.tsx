"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { aboutMeData } from "@/data/about";
import { CircularProgress } from "./CircularProgress";
import { Reveal } from "./Reveal";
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
    if (imgSrc !== aboutMeData.fallbackAvatarUrl) {
      setImgSrc(aboutMeData.fallbackAvatarUrl);
    }
  };

  return (
    <section
      id="about"
      aria-label="About Me and Core Engineering Competencies"
      className="scroll-mt-24 max-w-[1216px] mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-24 space-y-16 sm:space-y-20"
    >
      {/* Header */}
      <Reveal className="space-y-3 max-w-2xl">
        <h2 className="text-4xl sm:text-[48px] font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)]">
          {t.about.title}
        </h2>
        <p className="text-base sm:text-[20px] leading-[1.45] tracking-[-0.01em] text-[var(--text-secondary)]">
          {t.about.subtitle}
        </p>
      </Reveal>

      {/* Editorial Portrait + Biography Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <Reveal className="lg:col-span-5" y={32}>
          <div className="relative w-full max-w-[380px] aspect-[4/5] rounded-[28px] sm:rounded-[32px] overflow-hidden bg-[var(--bg-surface)]">
            <Image
              src={imgSrc}
              alt="Portrait of Defrian Aidi Ansyah"
              fill
              sizes="(max-width: 640px) 100vw, 380px"
              priority
              onError={handleImageError}
              className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7 space-y-6 text-lg sm:text-[20px] leading-[1.55] tracking-[-0.01em] text-[var(--text-primary)]">
          <p>{t.about.paragraph1}</p>
          <p className="text-[var(--text-secondary)]">{t.about.paragraph2}</p>
        </Reveal>
      </div>

      {/* Proficiencies Carousel */}
      <Reveal className="pt-12 border-t border-[var(--border-subtle)] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-2xl sm:text-[28px] font-medium tracking-[-0.015em] text-[var(--text-primary)]">
              {t.about.proficienciesHeading}
            </h3>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {t.about.proficienciesSubheading}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleScroll("left")}
              disabled={!canScrollLeft}
              aria-label={t.about.scrollLeftAria}
              className={`w-11 h-11 rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${
                canScrollLeft
                  ? "hover:bg-[var(--bg-subtle)] cursor-pointer"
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
              className={`w-11 h-11 rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${
                canScrollRight
                  ? "hover:bg-[var(--bg-subtle)] cursor-pointer"
                  : "opacity-35 cursor-not-allowed"
              }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          tabIndex={0}
          role="region"
          aria-label="Skills proficiency carousel, ordered descending"
          className="flex items-center gap-7 sm:gap-9 overflow-x-auto pb-2 pt-2 no-scrollbar scroll-smooth focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-2xl"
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
      </Reveal>

      {/* Currently Learning */}
      <Reveal className="pt-12 border-t border-[var(--border-subtle)] space-y-8">
        <div className="space-y-1">
          <h3 className="text-2xl sm:text-[28px] font-medium tracking-[-0.015em] text-[var(--text-primary)]">
            {t.about.learningHeading}
          </h3>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            {t.about.learningSubheading}
          </p>
        </div>

        <div
          role="list"
          aria-label={t.about.learningHeading}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {currentlyLearning.map((item) => (
            <div
              key={item.id}
              role="listitem"
              className="flex flex-col items-start gap-5 p-7 rounded-[28px] bg-[var(--bg-surface)]"
            >
              <CircularProgress
                id={item.id}
                name={item.name}
                iconPath={item.icon}
                size={88}
                strokeWidth={5}
                variant="learning"
                statusLabel={t.about.learningStatusLabel}
              />
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.5]">
                {language === "id" ? item.focusId : item.focusEn}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
