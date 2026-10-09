export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
  keyContributions: string[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    period: "2026.06.01 — 2026.12.31",
    role: "Student / Intership as Software Developer",
    company: "Vocational School 1 Batam And Skynet Indonesia Madani",
    location: "Riau Islands, Indonesia",
    description: "A student in the Vocational School 1 Batam, Indonesia. that aspire to be a Great software developer.",
    keyContributions: [
      "Built multi-platform business software across desktop (C#), native mobile (Kotlin), and modern web (TypeScript/JavaScript).",
      "Intership as a Software Developer in Skynet Indonesia Madani.",
      "Developed a mobile application for Skynet Indonesia Madani to help customer manage their subscription.",
      "Developed a mobile feature to help technician to manage their work order.",
    ],
    technologies: ["Kotlin", "Android Studio","KMP","Jetpack Compose Multiplatform","KTOR Client","Decompose"],
  },
  {
    period: "2026.01.01 — 2026.05.31",
    role: "Student / Participant as Software Developer",
    company: "Vocational School 1 Batam",
    location: "Riau Islands, Indonesia",
    description: "Participant in Indonesia's Vocational Skills Competition (LKS) for IT Software Solutions for Business.",
    keyContributions: [
      "Made a desktop application using C# and .Net Framework.",
      "Made a mobile application using Kotlin and Android Studio and without using any third-party libraries.",
      "Made a web Api using C# and ASP.NET Core.",
    ],
    technologies: ["C#", "ASP.NET Core", "Kotlin","Android Studio","Jetpack Compose"],
  },
];
