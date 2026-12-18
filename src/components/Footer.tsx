"use client";

import { profile } from "@/data/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full pt-10 pb-24 md:py-12">
      <div className="max-w-[1216px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-sm tracking-[-0.01em] text-[var(--text-primary)]">
          <p className="text-[var(--text-secondary)]">
            {currentYear} © {profile.name}
          </p>

          <div className="flex flex-wrap items-center gap-8 sm:gap-10">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 min-h-[44px] inline-flex items-center text-[var(--text-primary)] hover:opacity-60 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded"
            >
              GitHub
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 min-h-[44px] inline-flex items-center text-[var(--text-primary)] hover:opacity-60 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded"
            >
              LinkedIn
            </a>
            {profile.socials.instagram && (
              <a
                href={profile.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 min-h-[44px] inline-flex items-center text-[var(--text-primary)] hover:opacity-60 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded"
              >
                Instagram
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
