import { HeroSection } from "@/components/HeroSection";
import { AboutMeSection } from "@/components/AboutMeSection";
import { SkillsMatrix } from "@/components/SkillsMatrix";
import { ServicesSection } from "@/components/ServicesSection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <div className="space-y-20 sm:space-y-28 py-6 pb-20">

      {/* 1. Hero Introduction */}
      <HeroSection />

      {/* 2. About Me Profile & Core Competencies */}
      <AboutMeSection />

      {/* 3. Technical Capabilities */}
      <section id="skills" className="scroll-mt-24">
        <SkillsMatrix />
      </section>

      {/* 4. Engineering Services */}
      <ServicesSection />

      {/* 5. Selected Projects */}
      <ProjectsSection />

      {/* 6. Experience Timeline */}
      <section id="experience" className="scroll-mt-24">
        <ExperienceTimeline />
      </section>

      {/* 7. Direct Outreach Contact Hub */}
      <ContactSection />
    </div>
  );
}
