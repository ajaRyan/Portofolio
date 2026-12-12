"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";

interface EmailCopyButtonProps {
  className?: string;
  variant?: "primary" | "secondary" | "subtle";
  showAddress?: boolean;
}

export function EmailCopyButton({
  className = "",
  variant = "secondary",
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
        // Handled in fallback below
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
        success = document.execCommand("copy");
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

  const baseStyles =
    "inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg text-sm font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]";
  
  const variantStyles = {
    primary:
      "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] shadow-sm",
    secondary:
      "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]",
    subtle:
      "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] border border-transparent",
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      aria-label={`Copy email address ${profile.email} to clipboard`}
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-emerald-500 animate-in fade-in" />
          <span className="text-emerald-600 dark:text-emerald-400 font-mono">
            {t.hero.copied}
          </span>
        </>
      ) : (
        <>
          <Copy className="w-4 h-4 text-[var(--text-muted)]" />
          <span>{showAddress ? profile.email : t.hero.copyEmail}</span>
        </>
      )}
    </button>
  );
}
