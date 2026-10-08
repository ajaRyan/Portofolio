import { HeroSection } from "@/components/HeroSection";
import { ProjectsFilter } from "@/components/ProjectsFilter";
import { SkillsMatrix } from "@/components/SkillsMatrix";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { ContactSection } from "@/components/ContactSection";
import { projects } from "@/data/projects";

export default function HomePage() {
  return (
    <div className="space-y-20 sm:space-y-28 py-6 pb-20">

      {/* 1. Hero Introduction */}
      <HeroSection />

      {/* 2. Featured Projects & Technical Case Studies */}
      <section id="projects" className="space-y-8 scroll-mt-24">
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Architectural Case Studies & Systems
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Selected engineering work highlighting production scale, latency optimization, and distributed state coordination.
          </p>
        </div>

        <ProjectsFilter projects={projects} />
      </section>

      {/* 3. Technical Capabilities */}
      <section id="skills" className="scroll-mt-24">
        <SkillsMatrix />
      </section>

      {/* 4. Experience Timeline */}
      <section id="experience" className="scroll-mt-24">
        <ExperienceTimeline />
      </section>

      {/* 5. Direct Outreach Contact Hub */}
      <ContactSection />
    </div>
  );
}
