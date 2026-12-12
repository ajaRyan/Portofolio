import { getAllSkillsSorted, getTopSkills, SkillItem } from "./skills";

export interface AboutMeData {
  title: string;
  subtitle: string;
  bioParagraphs: string[];
  cvUrl?: string;
  avatarUrl: string;
  fallbackAvatarUrl: string;
}

export class AboutMeProfile {
  title: string;
  subtitle: string;
  bioParagraphs: string[];
  cvUrl?: string;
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
   * If count is provided, returns the top N skills across the master registry sorted descending.
   */
  getTopSkills(count?: number): SkillItem[] {
    return getTopSkills(count);
  }

  /**
   * Returns all skills from the master registry sorted in descending order of proficiency.
   */
  getAllSkillsSorted(): SkillItem[] {
    return getAllSkillsSorted();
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
    "I am a software developer based in Batam, Indonesia, focused on building multi-platform applications across mobile, desktop, and web environments. My primary stack centers on Kotlin and Jetpack Compose for native and cross-platform mobile solutions, paired with C# and the .NET ecosystem for desktop tools and backend APIs. Whether building declarative interfaces or structuring modular business logic, I emphasize clean architecture, predictable data flow, and minimal external bloat.",
    "My technical discipline grew through intensive training for Indonesia's Vocational Skills Competition (LKS) in IT Software Solutions for Business, where speed, precision, and solid software architecture were critical. Through my work with Skynet Indonesia Madani and vocational projects, I have built customer subscription applications, technician field management tools, and real-time training monitoring software. I aim to turn practical requirements into reliable, maintainable code that serves real users.",
  ],
  // Download CV temporarily disabled to prevent publishing personal phone details.
  cvUrl: undefined,
  avatarUrl: "/images/AboutMeImage.jpg", // Local image path configurable by user
  fallbackAvatarUrl: DEFAULT_AI_EDITORIAL_PORTRAIT,
});
