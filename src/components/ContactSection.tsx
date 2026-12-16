"use client";

import { EmailCopyButton } from "./EmailCopyButton";
import { Reveal } from "./Reveal";
import { useLanguage } from "@/context/LanguageContext";

export function ContactSection() {
  const { t } = useLanguage();

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="scroll-mt-24 max-w-[1216px] mx-auto px-5 sm:px-8 lg:px-10 pt-20 sm:pt-32 pb-16 sm:pb-24"
    >
      {/* Joey Monumental Centered "Let's talk!" Block */}
      <Reveal y={32} className="flex flex-col items-center text-center gap-8 sm:gap-12">
        <h2 className="text-[clamp(3.25rem,9.5vw,8.75rem)] font-medium leading-[1.05] tracking-[-0.03em] text-[var(--text-primary)]">
          {t.contact.heading}
        </h2>

        <EmailCopyButton variant="pill" showAddress={true} />

        <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-md">
          {t.contact.subheading} {t.contact.footnote}
        </p>
      </Reveal>
    </section>
  );
}
