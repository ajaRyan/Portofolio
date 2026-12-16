"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { projects } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("");
  const pathname = usePathname();
  const { t } = useLanguage();

  const navLinks = [
    { href: "/", hash: "", label: t.nav.home },
    { href: "/#projects", hash: "#projects", label: t.nav.projects, count: projects.length },
    { href: "/#services", hash: "#services", label: t.nav.services },
    { href: "/#about", hash: "#about", label: t.nav.about },
    { href: "/#contact", hash: "#contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isLinkActive = (href: string, hash: string) => {
    if (pathname.startsWith("/projects")) {
      return hash === "#projects";
    }
    if (href === "/" && !activeHash) return true;
    return activeHash === hash;
  };

  return (
    <header className="w-full pt-7 sm:pt-9 pb-4">
      <div className="max-w-[1216px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Top Row: Centered Wordmark + Right Utility Controls */}
        <div className="relative flex items-center justify-between md:justify-center min-h-[44px]">
          <Link
            href="/"
            onClick={() => setActiveHash("")}
            className="inline-flex items-start gap-0.5 text-[24px] sm:text-[26px] font-bold tracking-[-0.04em] text-[var(--text-primary)] hover:opacity-75 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-md px-1"
          >
            <span>Defrian</span>
            <span className="text-[11px] font-medium leading-none mt-1">®</span>
          </Link>

          {/* Utility Controls: Language + Theme + Mobile Trigger */}
          <div className="md:absolute md:right-0 flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Centered Floating Dark Pill Navigation (Joey signature motif) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex justify-center mt-6 sticky top-6 z-40"
        >
          <div className="inline-flex items-center gap-1.5 h-14 px-1.5 rounded-full bg-black dark:bg-[#141414] border border-transparent dark:border-[#242424]">
            {navLinks.map((link) => {
              const active = isLinkActive(link.href, link.hash);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveHash(link.hash)}
                  className={`inline-flex items-center justify-center gap-2 h-[44px] px-5 rounded-full text-[17px] tracking-[-0.01em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    active
                      ? "bg-white text-black font-medium"
                      : "text-[#C4C4C4] hover:text-white font-normal"
                  }`}
                >
                  {typeof link.count === "number" && (
                    <span
                      className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-medium leading-none ${
                        active
                          ? "bg-black text-white"
                          : "bg-[#282828] text-[#DEDEDE]"
                      }`}
                    >
                      {link.count}
                    </span>
                  )}
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Mobile Menu Panel */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden mt-4 rounded-[28px] bg-black dark:bg-[#141414] p-3 space-y-1 border border-transparent dark:border-[#242424]"
          >
            {navLinks.map((link) => {
              const active = isLinkActive(link.href, link.hash);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setActiveHash(link.hash);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-between px-5 py-3 min-h-[48px] rounded-full text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    active
                      ? "bg-white text-black font-medium"
                      : "text-[#C4C4C4] hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  {typeof link.count === "number" && (
                    <span
                      className={`inline-flex items-center justify-center min-w-[22px] h-5 px-1.5 rounded-full text-xs font-medium ${
                        active ? "bg-black text-white" : "bg-[#282828] text-[#DEDEDE]"
                      }`}
                    >
                      {link.count}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
