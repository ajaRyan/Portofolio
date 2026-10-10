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
    period: "2026.06.01 — Current",
    role: "Student / Intership as Software Developer",
    company: "Vocational School 1 Batam And Skynet Indonesia Madani",
    location: "Riau Islands, Indonesia",
    description: "Creating a Multi Platform (Andorid and IOS) mobile application for NuSify our Website service Company.",
    keyContributions: [
      "Creating a workflow for my Team.",
      "Integrate with NuSify our Website service Company.",
      "Developed a mobile feature similar to the Website service Company.",
      "One of the team lead to manage the project.",
    ],
    technologies: ["Kotlin", "Android Studio","KMP","Jetpack Compose Multiplatform","KTOR Client","Decompose"],
  },
  {
    period: "2026.06.01 — 2026.12.31",
    role: "Student / Intership as Software Developer",
    company: "Vocational School 1 Batam And Skynet Indonesia Madani",
    location: "Riau Islands, Indonesia",
    description: "Creating a Multi platform (Andorid and IOS) mobile application for Skynet Indonesia Madani.",
    keyContributions: [
      "Built multi-platform business software across desktop (C#), native mobile (Kotlin), and modern web (TypeScript/JavaScript).",
      "Intership as a Software Developer in Skynet Indonesia Madani.",
      "Developed a mobile application for Skynet Indonesia Madani to help customer manage their subscription.",
      "Developed a mobile feature to help technician to manage their work order.",
    ],
    technologies: ["Kotlin", "Android Studio","KMP","Jetpack Compose Multiplatform","KTOR Client","Decompose"],
  },
   {
    period: "2026.06.01 — 2026.12.31",
    role: "Student / Intership as Software Developer",
    company: "Vocational School 1 Batam And Skynet Indonesia Madani",
    location: "Riau Islands, Indonesia",
    description: "Creating a Desktop application to monitoring SMKN1 BATAM LKS Training via Online.",
    keyContributions: [
      "Building a realtime features to check if student is training or not.",
      "Building a dashboard to show the training status of each student.",
      "Developed a desktop application using C# and .Net Framework.",
      "Integrate with SMKN1 BATAM LKS Training via Online.",
    ],
    technologies: [".Net Framework", "C#"],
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
  {
    period: "2024.01.01 — 2025.12.31",
    role: "Student / Participant as Software Developer",
    company: "Vocational School 1 Batam",
    location: "Riau Islands, Indonesia",
    description: "BootCamp for Software Developer in SMKN1 BATAM for preparing LKS Province.",
    keyContributions: [
      "Learning about Software Development and its best practices.",
      "Learning about C#, .Net Framework and ASP.NET Core.",
      "Learning about Database Design and Management using SQL Server dan SQL Server Management Studio.",
      "Learning about Version Control System using Git.",
      "Learning about Desktop Application Development using C# and .Net Framework.",
      "Learning about Web API Development using ASP.NET Core.",
      "Learning about Web Application Development using ASP.NET Core.",
      "Learning about Mobile Application Development using Kotlin and Android Studio.",
    ],
    technologies: ["C#", "ASP.NET Core", "Kotlin","Android Studio","Jetpack Compose"],
  },
];
