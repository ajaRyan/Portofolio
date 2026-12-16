import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { StatementBand } from "@/components/StatementBand";
import { AboutMeSection } from "@/components/AboutMeSection";
import { SkillsMatrix } from "@/components/SkillsMatrix";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <div>
      {/* 1. Monumental Hero & Let's Talk Intro */}
      <HeroSection />

      {/* 2. Selected Projects (2-Column Editorial Grid) */}
      <ProjectsSection />

      {/* 3. Expertise / Engineering Services (2-Column Open Layout) */}
      <ServicesSection />

      {/* 4. Full-Bleed Inverted Statement Band */}
      <StatementBand />

      {/* 5. About Me, Proficiencies & Currently Learning */}
      <AboutMeSection />

      {/* 6. Engineering Starter Packs & Capabilities */}
      <SkillsMatrix />

      {/* 7. Experience Ledger */}
      <ExperienceTimeline />

      {/* 8. Centered "Let's talk!" Contact CTA */}
      <ContactSection />
    </div>
  );
}
