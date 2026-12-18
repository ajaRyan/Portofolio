"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Code2,
  FolderGit2,
  House,
  Mail,
  Menu,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { projects } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";

/**
 * Centralized expand/collapse & fixed scroll configuration (SoC / SRP).
 * Modify these values to adjust timing, scroll thresholds, and offsets.
 */
export const NAVBAR_EXPAND_COLLAPSE_CONFIG = {
  /** Idle duration (ms) after scrolling stops before the navbar expands. */
  expandDelayMs: 650,
  /** Minimum scroll distance (px) from top before scroll-collapse activates. */
  collapseScrollThresholdPx: 40,
  /** Scroll distance (px) at which the desktop pill shifts to its scrolled top offset. */
  headerClearScrollPx: 64,
  /** Desktop top offset (px) when at the top of the page (clears brand row). */
  desktopTopAtRestPx: 104,
  /** Desktop top offset (px) when scrolled past the brand row. */
  desktopTopScrolledPx: 24,
  /** Viewport height ratio (0-1) used to determine the active section on scroll. */
  activeSectionViewportRatio: 0.35,
  /** Distance from document bottom (px) that forces the Contact section active. */
  bottomPageOffsetPx: 40,
  /** CSS transition duration (ms) for expand/collapse and position shifts. */
  transitionDurationMs: 300,
} as const;

/**
 * Visual state tokens for expanded vs. collapsed navbar states.
 * Kept separate from component rendering logic for quick styling edits.
 */
export const NAVBAR_STATE_CLASSES = {
  pill: {
    expanded: "gap-1 sm:gap-1.5 px-1.5",
    collapsed: "gap-0 px-1.5",
  },
  activeItem: {
    expanded: "min-w-[44px] px-0 md:px-5 bg-white text-black font-medium",
    collapsed: "min-w-[44px] px-0 bg-white text-black font-medium",
  },
  inactiveItem: {
    expanded:
      "min-w-[44px] max-w-[44px] md:min-w-0 md:max-w-[220px] px-0 md:px-5 opacity-100 text-[#C4C4C4] hover:text-white font-normal",
    collapsed:
      "min-w-0 max-w-0 px-0 opacity-0 pointer-events-none overflow-hidden border-0",
  },
  label: {
    expanded: "hidden md:inline-block max-w-[140px] opacity-100 ml-2",
    collapsed: "hidden md:inline-block max-w-0 opacity-0 ml-0 overflow-hidden",
  },
  countBadge: {
    expanded: "hidden md:inline-flex max-w-[36px] opacity-100 ml-2",
    collapsed: "hidden md:inline-flex max-w-0 opacity-0 ml-0 overflow-hidden",
  },
} as const;

const SCROLL_SPY_HASHES = ["#projects", "#services", "#about", "#contact"] as const;

function detectActiveSectionHash(): string {
  if (typeof window === "undefined") return "";

  const doc = document.documentElement;
  const isAtBottom =
    window.innerHeight + window.scrollY >=
    doc.scrollHeight - NAVBAR_EXPAND_COLLAPSE_CONFIG.bottomPageOffsetPx;

  if (isAtBottom && document.getElementById("contact")) {
    return "#contact";
  }

  const triggerY =
    window.innerHeight * NAVBAR_EXPAND_COLLAPSE_CONFIG.activeSectionViewportRatio;
  let currentHash = "";

  for (const hash of SCROLL_SPY_HASHES) {
    const el = document.getElementById(hash.slice(1));
    if (!el) continue;
    if (el.getBoundingClientRect().top <= triggerY) {
      currentHash = hash;
    }
  }

  return currentHash;
}

/**
 * Single-responsibility hook managing fixed navbar scroll-spy and
 * scroll-triggered collapse / idle expand state.
 */
function useNavbarScrollBehavior(pathname: string) {
  const [activeHash, setActiveHash] = useState<string>("");
  const [isScrolling, setIsScrolling] = useState<boolean>(false);
  const [isScrolledPastHeader, setIsScrolledPastHeader] = useState<boolean>(false);
  const [isInteracting, setIsInteracting] = useState<boolean>(false);
  const expandTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearExpandTimer = useCallback(() => {
    if (expandTimerRef.current !== null) {
      clearTimeout(expandTimerRef.current);
      expandTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    const syncPositionAndSection = () => {
      const scrollY = window.scrollY;
      setIsScrolledPastHeader(
        scrollY > NAVBAR_EXPAND_COLLAPSE_CONFIG.headerClearScrollPx
      );

      if (pathname === "/") {
        setActiveHash(detectActiveSectionHash());
      }
    };

    const handleScroll = () => {
      syncPositionAndSection();
      clearExpandTimer();

      if (
        window.scrollY <= NAVBAR_EXPAND_COLLAPSE_CONFIG.collapseScrollThresholdPx
      ) {
        setIsScrolling(false);
        return;
      }

      setIsScrolling(true);
      expandTimerRef.current = setTimeout(() => {
        setIsScrolling(false);
        expandTimerRef.current = null;
      }, NAVBAR_EXPAND_COLLAPSE_CONFIG.expandDelayMs);
    };

    const handleHashChange = () => {
      if (pathname === "/") {
        setActiveHash(window.location.hash || detectActiveSectionHash());
      }
    };

    const initialFrame = requestAnimationFrame(syncPositionAndSection);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", syncPositionAndSection, { passive: true });
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      cancelAnimationFrame(initialFrame);
      clearExpandTimer();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", syncPositionAndSection);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [pathname, clearExpandTimer]);

  const isCollapsed = isScrolling && !isInteracting;
  const isExpanded = !isCollapsed;

  return {
    activeHash,
    setActiveHash,
    isExpanded,
    isCollapsed,
    isScrolledPastHeader,
    setIsInteracting,
  };
}

interface NavItem {
  href: string;
  hash: string;
  label: string;
  icon: LucideIcon;
  count?: number;
}

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();

  const {
    activeHash,
    setActiveHash,
    isExpanded,
    isCollapsed,
    isScrolledPastHeader,
    setIsInteracting,
  } = useNavbarScrollBehavior(pathname);

  const navLinks: NavItem[] = [
    { href: "/", hash: "", label: t.nav.home, icon: House },
    {
      href: "/#projects",
      hash: "#projects",
      label: t.nav.projects,
      icon: FolderGit2,
      count: projects.length,
    },
    { href: "/#services", hash: "#services", label: t.nav.services, icon: Code2 },
    { href: "/#about", hash: "#about", label: t.nav.about, icon: User },
    { href: "/#contact", hash: "#contact", label: t.nav.contact, icon: Mail },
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

  const desktopTopPx = isScrolledPastHeader
    ? NAVBAR_EXPAND_COLLAPSE_CONFIG.desktopTopScrolledPx
    : NAVBAR_EXPAND_COLLAPSE_CONFIG.desktopTopAtRestPx;

  const transitionStyle = {
    transitionDuration: `${NAVBAR_EXPAND_COLLAPSE_CONFIG.transitionDurationMs}ms`,
  };

  const stateKey = isExpanded ? "expanded" : "collapsed";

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

        {/* Reserves desktop vertical space for the fixed pill when at top of page */}
        <div className="hidden md:block h-14 mt-6" aria-hidden="true" />

        {/* Fixed Floating Pill Navigation (collapses to active page icon on scroll) */}
        <nav
          aria-label="Primary navigation"
          onMouseEnter={() => setIsInteracting(true)}
          onMouseLeave={() => setIsInteracting(false)}
          onFocus={() => setIsInteracting(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsInteracting(false);
            }
          }}
          style={
            {
              "--nav-desktop-top": `${desktopTopPx}px`,
              transitionDuration: `${NAVBAR_EXPAND_COLLAPSE_CONFIG.transitionDurationMs}ms`,
            } as React.CSSProperties
          }
          className="fixed bottom-5 md:bottom-auto md:top-[var(--nav-desktop-top)] left-1/2 -translate-x-1/2 z-40 flex justify-center transition-[top] ease-out motion-reduce:transition-none pb-[env(safe-area-inset-bottom)] md:pb-0"
        >
          <div
            style={transitionStyle}
            className={`inline-flex items-center h-14 rounded-full bg-black dark:bg-[#141414] border border-transparent dark:border-[#242424] shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-all ease-out motion-reduce:transition-none ${NAVBAR_STATE_CLASSES.pill[stateKey]}`}
          >
            {navLinks.map((link) => {
              const active = isLinkActive(link.href, link.hash);
              const Icon = link.icon;
              const isHiddenWhenCollapsed = isCollapsed && !active;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-label={link.label}
                  aria-current={active ? "page" : undefined}
                  aria-hidden={isHiddenWhenCollapsed}
                  tabIndex={isHiddenWhenCollapsed ? -1 : 0}
                  onClick={() => {
                    setActiveHash(link.hash);
                    setMobileMenuOpen(false);
                  }}
                  style={transitionStyle}
                  className={`inline-flex items-center justify-center h-[44px] rounded-full text-[17px] tracking-[-0.01em] whitespace-nowrap transition-all ease-out motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    active
                      ? NAVBAR_STATE_CLASSES.activeItem[stateKey]
                      : NAVBAR_STATE_CLASSES.inactiveItem[stateKey]
                  }`}
                >
                  <Icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                  {typeof link.count === "number" && (
                    <span
                      style={transitionStyle}
                      className={`items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-medium leading-none transition-all ease-out motion-reduce:transition-none ${
                        active
                          ? "bg-black text-white"
                          : "bg-[#282828] text-[#DEDEDE]"
                      } ${NAVBAR_STATE_CLASSES.countBadge[stateKey]}`}
                    >
                      {link.count}
                    </span>
                  )}
                  <span
                    style={transitionStyle}
                    className={`transition-all ease-out motion-reduce:transition-none ${NAVBAR_STATE_CLASSES.label[stateKey]}`}
                  >
                    {link.label}
                  </span>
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
              const Icon = link.icon;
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
                  <span className="inline-flex items-center gap-3">
                    <Icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                    <span>{link.label}</span>
                  </span>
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
