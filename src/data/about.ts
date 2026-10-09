import { skillCategories, SkillItem } from "./skills";

export interface AboutMeData {
  title: string;
  subtitle: string;
  bioParagraphs: string[];
  cvUrl: string;
  avatarUrl: string;
  fallbackAvatarUrl: string;
}

export class AboutMeProfile {
  title: string;
  subtitle: string;
  bioParagraphs: string[];
  cvUrl: string;
  avatarUrl: string;
  fallbackAvatarUrl: string;

  constructor(data: AboutMeData) {
    this.title = data.title;
    this.subtitle = data.subtitle;
    this.bioParagraphs = data.bioParagraphs;
    this.cvUrl = data.cvUrl;
    this.avatarUrl = data.avatarUrl;
    this.fallbackAvatarUrl = data.fallbackAvatarUrl;
  }

  /**
   * Helper method to retrieve selected skills for circular progress display.
   * If count is provided, returns the top N skills across categories sorted by proficiency.
   */
  getTopSkills(count: number = 5): SkillItem[] {
    const allSkills: SkillItem[] = skillCategories.flatMap((cat) => cat.items);
    // Sort descending by float proficiency
    const sorted = [...allSkills].sort((a, b) => b.proficiency - a.proficiency);
    return sorted.slice(0, count);
  }

  /**
   * Returns a formatted percentage string for a skill proficiency float (e.g. 0.95 -> '95%')
   */
  static formatPercentage(proficiency: number): string {
    const clamped = Math.max(0, Math.min(1, proficiency));
    return `${Math.round(clamped * 100)}%`;
  }
}

// Fallback high-quality editorial black-and-white portrait generated via AI prompt compliant with Trae Image Guidelines
const DEFAULT_AI_EDITORIAL_PORTRAIT =
  "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=" +
  encodeURIComponent(
    "elegant monochrome portrait of a thoughtful confident male software engineer in dark suit jacket against studio dark gray background, dramatic rim lighting, sharp focus, editorial photography, arch composition"
  ) +
  "&image_size=portrait_4_3";

export const aboutMeData = new AboutMeProfile({
  title: "About Me",
  subtitle: "Full-Stack Software Architecture & Systems Craftsmanship",
  bioParagraphs: [
    "A software engineer, the modern-day architect of digital realms, navigates the ethereal landscapes of code, sculpting intangible structures that shape our technological world. With fingers poised over keyboards like virtuoso pianists, they compose symphonies of logic, their minds a labyrinth of algorithms and solutions.",
    "Their canvas is a screen, a vast expanse where lines of code dance in intricate patterns, weaving the fabric of programs and applications. Each keystroke is a brushstroke, crafting intricate architectures and breathing life into innovative designs. In this digital atelier, they don the mantle of problem solvers, confronting bugs and glitches like valiant knights in an ever-evolving quest for perfection. Debugging becomes a noble pursuit, unraveling the mysteries hidden within the tangled webs of code designs.",
  ],
  cvUrl: "/cv/Defrian_Aidi_Ansyah_CV.pdf",
  avatarUrl: "/images/avatar.jpg", // Local image path configurable by user
  fallbackAvatarUrl: DEFAULT_AI_EDITORIAL_PORTRAIT,
});
