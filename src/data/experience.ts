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
    period: "2026.06.01 - Current",
    role: "Mobile Software Engineer Intern",
    company: "Skynet Indonesia Madani & SMKN 1 Batam",
    location: "Riau Islands, Indonesia",
    description: "Engineering the cross-platform mobile client for NuSify to deliver company service features across Android and iOS.",
    keyContributions: [
      "Led technical execution for the mobile track, defining development priorities and core feature roadmaps.",
      "Engineered shared business logic and UI using Kotlin Multiplatform (KMP) and Jetpack Compose Multiplatform.",
      "Integrated networking and state layers using Ktor Client and Decompose for consistent cross-platform navigation.",
    ],
    technologies: ["Kotlin", "KMP", "Compose Multiplatform", "Ktor Client", "Decompose", "Android Studio"],
  },
  {
    period: "2026.06.01 - 2026.12.31",
    role: "Mobile Software Engineer Intern",
    company: "Skynet Indonesia Madani",
    location: "Riau Islands, Indonesia",
    description: "Built MySkynet, a cross-platform self-service and field-operations app for ISP customers and technicians.",
    keyContributions: [
      "Implemented customer self-service modules including package status checking, in-app Wi-Fi speed diagnostics, and support ticket creation.",
      "Built technician workflows to receive dispatched tickets based on PIC assignments and update real-time fulfillment statuses.",
      "Integrated admin broadcast alerts and ticket escalation pipelines with backend REST services.",
    ],
    technologies: ["Kotlin", "KMP", "Compose Multiplatform", "Ktor Client", "Decompose", "REST API"],
  },
  {
    period: "2026.06.01 - 2026.12.31",
    role: "Desktop Software Engineer Intern",
    company: "SMKN 1 Batam & Skynet Indonesia Madani",
    location: "Riau Islands, Indonesia",
    description: "Developed an automated proctoring desktop application to monitor remote LKS vocational training sessions from home.",
    keyContributions: [
      "Implemented client-side background monitoring routines to track webcam presence, keystroke activity, and active browser sessions.",
      "Integrated automated violation detection with a progressive 2-strike warning and study penalty system.",
      "Consumed backend REST APIs to stream student status telemetry and incident reports to instructor dashboards.",
    ],
    technologies: ["C#", ".NET Framework", "Desktop Development", "REST API"],
  },
  {
    period: "2026.01.01 - 2026.05.31",
    role: "LKS Competitor (IT Software Solutions for Business)",
    company: "Vocational High School 1 Batam (SMKN 1)",
    location: "Riau Islands & National, Indonesia",
    description: "Competed in the Vocational Skills Competition (LKS), winning 1st place in Riau Islands Province and reaching Top 7 as a National Finalist.",
    keyContributions: [
      "Awarded 1st Place (Champion) at LKS Provincial Level (Riau Islands) and competed as a Top 7 National Finalist in IT Software Solutions for Business.",
      "Engineered multi-tier enterprise solutions combining C# / .NET desktop software, ASP.NET Core REST APIs, and native Android clients under strict time constraints.",
      "Built offline-capable native Android applications without third-party dependencies using vanilla Android SDK, native HTTP handling, and SQLite.",
    ],
    technologies: ["C#", "ASP.NET Core", ".NET Framework", "Kotlin", "Android SDK", "Jetpack Compose", "SQL Server"],
  },
  {
    period: "2024.01.01 - 2025.12.31",
    role: "Software Developer Trainee (LKS Intensive Program)",
    company: "SMKN 1 Batam",
    location: "Riau Islands, Indonesia",
    description: "Completed a two-year intensive software engineering training program preparing for regional and national vocational competitions.",
    keyContributions: [
      "Trained across full-stack and multi-platform development using C#, ASP.NET Core, Kotlin, and Jetpack Compose.",
      "Designed relational schemas and complex query workflows using Microsoft SQL Server and SSMS.",
      "Studied microservices architecture patterns and clean code practices through mentored courses, applying principles to mock competition test projects.",
    ],
    technologies: ["C#", ".NET Framework", "ASP.NET Core", "Kotlin", "Jetpack Compose", "SQL Server", "Git"],
  },
];
