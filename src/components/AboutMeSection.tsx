"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Download } from "lucide-react";
import { aboutMeData } from "@/data/about";
import { CircularProgress } from "./CircularProgress";

export function AboutMeSection() {
  const [imgSrc, setImgSrc] = useState(aboutMeData.avatarUrl);
  const topSkills = aboutMeData.getTopSkills(5);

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
          {aboutMeData.title}
        </h2>
        <p className="text-xs sm:text-sm font-mono tracking-wide text-[var(--text-secondary)]">
          {aboutMeData.subtitle}
        </p>
      </div>

      {/* 2. Middle Row: Arch Portrait Photo + Editorial Biography + Download CV */}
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

        {/* Right Column: Narrative Editorial Biography & Action CTA */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)] font-normal">
            {aboutMeData.bioParagraphs.map((para, idx) => (
              <p key={idx} className="text-justify sm:text-left">
                {para}
              </p>
            ))}
          </div>

          {/* Download CV Button CTA */}
          <div className="pt-2">
            <a
              href={aboutMeData.cvUrl}
              download
              className="inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[44px] rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-medium text-sm transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 shadow-sm"
              aria-label="Download Curriculum Vitae (PDF)"
            >
              <Download className="w-4 h-4" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>

      {/* 3. Bottom Row: Circular Progress Skills */}
      <div className="pt-8 border-t border-[var(--border-subtle)]">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-4 items-center justify-center">
          {topSkills.map((skill) => (
            <CircularProgress
              key={skill.name}
              name={skill.name}
              proficiency={skill.proficiency}
              iconPath={skill.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
