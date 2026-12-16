"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { profile } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";

interface EmailCopyButtonProps {
  className?: string;
  variant?: "pill" | "inline" | "secondary";
  showAddress?: boolean;
}

export function EmailCopyButton({
  className = "",
  variant = "pill",
  showAddress = true,
}: EmailCopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    let success = false;
    if (navigator?.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(profile.email);
        success = true;
      } catch {
        // Fallback below
      }
    }

    if (!success) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = profile.email;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        // Suppress failure
      }
    }

    setCopied(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => setCopied(false), 2500);
  };

  const variantStyles = {
    pill: "inline-flex items-center justify-center gap-2.5 px-8 py-5 min-h-[56px] rounded-full bg-black text-white dark:bg-[#141414] dark:text-white dark:border dark:border-[#282828] text-base sm:text-[19px] font-medium tracking-[-0.01em] hover:opacity-85 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-base)] cursor-pointer",
    inline:
      "inline-flex items-center gap-2 py-1 min-h-[44px] text-lg sm:text-[20px] font-normal tracking-[-0.01em] text-[var(--text-primary)] hover:opacity-65 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded cursor-pointer",
    secondary:
      "inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm sm:text-base font-medium hover:bg-[var(--bg-subtle)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] cursor-pointer",
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`${variantStyles[variant]} ${className}`}
      aria-label={`Copy email address ${profile.email} to clipboard`}
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 shrink-0" />
          <span>{t.hero.copied}</span>
        </>
      ) : (
        <>
          <span>{showAddress ? profile.email : t.hero.copyEmail}</span>
          {variant === "pill" && <ArrowUpRight className="w-4 h-4 shrink-0" />}
        </>
      )}
    </button>
  );
}
