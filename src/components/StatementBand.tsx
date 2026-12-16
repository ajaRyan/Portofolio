"use client";

import { Reveal } from "./Reveal";
import { useLanguage } from "@/context/LanguageContext";

export function StatementBand() {
  const { t } = useLanguage();

  return (
    <section
      aria-label="Engineering philosophy"
      className="w-full bg-black text-white dark:bg-[#141414] py-16 sm:py-24 my-8 sm:my-12 overflow-hidden"
    >
      <div className="max-w-[1216px] mx-auto px-5 sm:px-8 lg:px-10">
        <Reveal y={32}>
          <p className="text-[clamp(2.5rem,7vw,6.25rem)] font-medium leading-[1.05] tracking-[-0.03em] text-white">
            {t.statement.text}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
