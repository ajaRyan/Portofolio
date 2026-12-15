export interface Technology {
  id: string;
  name: string;
  role: string;
  detail: string;
  icon?: string;
  proficiency?: number;
}

export interface SkillItem {
  id: string;
  name: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  proficiency: number; // Float between 0.0 and 1.0 (e.g. 0.75 = 75%)
  notes?: string;
  icon?: string;
}

export interface LearningSkillItem {
  id: string;
  name: string;
  focusEn: string;
  focusId: string;
  icon?: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  items: SkillItem[];
}

export interface StarterPack {
  id: string;
  title: string;
  tagline: string;
  description: string;
  technologies: Technology[];
}

// Single source of truth for core skills backed by public GitHub repositories.
export const SKILLS_REGISTRY: Record<string, SkillItem> = {
  html: {
    id: "html",
    name: "HTML5",
    level: "Advanced",
    proficiency: 0.9,
    notes: "Semantic HTML5 structure, SEO metadata, document outline, accessibility",
    icon: "/icons/HTML.png",
  },
  csharp: {
    id: "csharp",
    name: "C#",
    level: "Intermediate",
    proficiency: 0.8,
    notes: "Object-oriented architecture, LINQ, async/await, backend services, and Unity 6 gameplay scripting",
    icon: "/icons/csharp.png",
  },
  aspnet: {
    id: "aspnet",
    name: "ASP.NET Core",
    level: "Intermediate",
    proficiency: 0.75,
    notes: "ASP.NET Core MVC, microservices with Ocelot Gateway, EF Core, Identity, and JWT/RBAC",
    icon: "/icons/ASPNET.png",
  },
  dotnet: {
    id: "dotnet",
    name: ".NET",
    level: "Intermediate",
    proficiency: 0.75,
    notes: ".NET 10 LTS runtime, desktop business applications, and xUnit integration testing",
    icon: "/icons/Net.png",
  },
  kotlin: {
    id: "kotlin",
    name: "Kotlin",
    level: "Intermediate",
    proficiency: 0.75,
    notes: "Coroutines, null-safety, Clean Architecture, MVI state management, and native Android",
    icon: "/icons/Kotlin.png",
  },
  css: {
    id: "css",
    name: "CSS3",
    level: "Intermediate",
    proficiency: 0.75,
    notes: "Flexbox, CSS Grid, responsive layouts, and custom properties",
    icon: "/icons/CSS.png",
  },
  "jetpack-compose": {
    id: "jetpack-compose",
    name: "Jetpack Compose",
    level: "Intermediate",
    proficiency: 0.7,
    notes: "Declarative Android and Compose Multiplatform UI, state hoisting, Material 3",
    icon: "/icons/JetpackCompose.png",
  },
  "kotlin-multiplatform": {
    id: "kotlin-multiplatform",
    name: "Kotlin Multiplatform",
    level: "Intermediate",
    proficiency: 0.7,
    notes: "Shared mobile business logic with Compose Multiplatform, Ktor Client, and Koin DI",
    icon: "/icons/Kotlin.png",
  },
  "sql-server": {
    id: "sql-server",
    name: "SQL Server",
    level: "Intermediate",
    proficiency: 0.7,
    notes: "Relational schema design, SSMS querying, and EF Core persistence for .NET backends",
  },
  javascript: {
    id: "javascript",
    name: "JavaScript",
    level: "Intermediate",
    proficiency: 0.7,
    notes: "Modern ECMAScript, DOM manipulation, and asynchronous browser APIs",
    icon: "/icons/JS.png",
  },
  git: {
    id: "git",
    name: "Git & GitHub",
    level: "Intermediate",
    proficiency: 0.7,
    notes: "Version control, branching workflows, and GitHub Actions CI/CD",
  },
  react: {
    id: "react",
    name: "React",
    level: "Intermediate",
    proficiency: 0.65,
    notes: "Component architecture, hooks, and static-exported Next.js web interfaces",
  },
  typescript: {
    id: "typescript",
    name: "TypeScript",
    level: "Intermediate",
    proficiency: 0.65,
    notes: "Typed React components, data models, and compile-time safety",
  },
  tailwind: {
    id: "tailwind",
    name: "Tailwind CSS",
    level: "Intermediate",
    proficiency: 0.65,
    notes: "Utility-first styling, responsive layouts, and light/dark design tokens",
    icon: "/icons/Tailwind.png",
  },
};

// Technologies actively being studied (from GitHub profile README).
export const CURRENTLY_LEARNING_SKILLS: LearningSkillItem[] = [
  {
    id: "php",
    name: "PHP",
    focusEn: "Modern PHP syntax, OOP fundamentals, and Composer workflows",
    focusId: "Sintaks PHP modern, fundamental OOP, dan alur kerja Composer",
    icon: "/icons/PHP.png",
  },
  {
    id: "go",
    name: "Go",
    focusEn: "Concurrency primitives, standard HTTP services, and backend tooling",
    focusId: "Dasar konkurensi, layanan HTTP standar, dan tooling backend",
  },
  {
    id: "laravel",
    name: "Laravel",
    focusEn: "MVC routing, Eloquent ORM, migrations, and REST APIs",
    focusId: "Routing MVC, Eloquent ORM, migrasi database, dan REST API",
    icon: "/icons/Laravel.png",
  },
];

export function getAllSkillsSorted(): SkillItem[] {
  const uniqueItems = new Map<string, SkillItem>();
  for (const skill of Object.values(SKILLS_REGISTRY)) {
    if (!uniqueItems.has(skill.id)) {
      uniqueItems.set(skill.id, skill);
    }
  }
  return Array.from(uniqueItems.values()).sort((a, b) => b.proficiency - a.proficiency);
}

export function getTopSkills(count?: number): SkillItem[] {
  const sorted = getAllSkillsSorted();
  return typeof count === "number" ? sorted.slice(0, count) : sorted;
}

export function getCurrentlyLearningSkills(): LearningSkillItem[] {
  return CURRENTLY_LEARNING_SKILLS;
}

export const starterPacks: StarterPack[] = [
  {
    id: "dotnet-ecosystem-starter",
    title: ".NET & ASP.NET Core Stack",
    tagline: "Backend APIs, MVC web apps, and desktop software",
    description: "Production .NET 10 LTS stack used across microservices, MVC storefronts, and enterprise desktop tools with SQL Server.",
    technologies: [
      {
        id: "csharp",
        name: "C#",
        role: "Primary Language",
        detail: "Strongly typed object-oriented programming with async/await, LINQ, and clean layered architecture.",
        icon: "/icons/csharp.png",
      },
      {
        id: "aspnet",
        name: "ASP.NET Core",
        role: "Web & API Framework",
        detail: "ASP.NET Core MVC, Ocelot API Gateway microservices, EF Core, Identity, and JWT/RBAC authorization.",
        icon: "/icons/ASPNET.png",
      },
      {
        id: "dotnet",
        name: ".NET",
        role: "Core Runtime",
        detail: ".NET 10 LTS runtime supporting web services, desktop applications, and xUnit integration tests.",
        icon: "/icons/Net.png",
      },
      {
        id: "sql-server",
        name: "SQL Server",
        role: "Relational Database",
        detail: "Relational schema modeling, stored queries in SSMS, and EF Core migrations.",
      },
    ],
  },
  {
    id: "kotlin-multiplatform-starter",
    title: "Kotlin Multiplatform Mobile Stack",
    tagline: "Shared Android & iOS logic with declarative UI",
    description: "Cross-platform mobile architecture built with Kotlin Multiplatform, Compose Multiplatform, Ktor networking, and Koin DI.",
    technologies: [
      {
        id: "kotlin",
        name: "Kotlin",
        role: "Mobile Language",
        detail: "Coroutines, null-safety, Clean Architecture, and MVI state management for mobile clients.",
        icon: "/icons/Kotlin.png",
      },
      {
        id: "kotlin-multiplatform",
        name: "Kotlin Multiplatform",
        role: "Cross-Platform Core",
        detail: "Shared domain and data layers across Android and iOS using Ktor Client, Koin, and encrypted local storage.",
        icon: "/icons/Kotlin.png",
      },
      {
        id: "jetpack-compose",
        name: "Jetpack Compose",
        role: "Declarative UI",
        detail: "Compose Multiplatform and native Android interfaces with reactive state hoisting and Material 3.",
        icon: "/icons/JetpackCompose.png",
      },
    ],
  },
  {
    id: "modern-web-react-starter",
    title: "Modern Web & React Stack",
    tagline: "Typed component interfaces and static web apps",
    description: "Frontend web stack combining React, TypeScript, Next.js, and Tailwind CSS for fast, accessible web applications.",
    technologies: [
      {
        id: "react",
        name: "React",
        role: "UI Library",
        detail: "Composable component hierarchies, state hooks, and interactive client views.",
      },
      {
        id: "typescript",
        name: "TypeScript",
        role: "Type System",
        detail: "Strict static typing for data models, component props, and maintainable refactors.",
      },
      {
        id: "nextjs",
        name: "Next.js",
        role: "Web Framework",
        detail: "App Router routing and static HTML export for fast edge delivery.",
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        role: "Styling Layer",
        detail: "Utility-first design tokens powering responsive layouts and light/dark themes.",
        icon: "/icons/Tailwind.png",
      },
    ],
  },
  {
    id: "frontend-foundations-starter",
    title: "Web Interface Foundations",
    tagline: "Semantic markup, responsive CSS, and version control",
    description: "Core web fundamentals applied across responsive UI components, landing layouts, and GitHub workflows.",
    technologies: [
      {
        id: "html",
        name: "HTML5",
        role: "Semantic Structure",
        detail: "Accessible document architecture, SEO metadata, and semantic landmark elements.",
        icon: "/icons/HTML.png",
      },
      {
        id: "css",
        name: "CSS3",
        role: "Styling & Layout",
        detail: "Flexbox, CSS Grid layouts, responsive breakpoints, and custom properties.",
        icon: "/icons/CSS.png",
      },
      {
        id: "javascript",
        name: "JavaScript",
        role: "Scripting",
        detail: "Modern ECMAScript, DOM interactivity, and asynchronous browser logic.",
        icon: "/icons/JS.png",
      },
      {
        id: "git",
        name: "Git & GitHub",
        role: "Version Control",
        detail: "Branching workflows, pull requests, and automated GitHub Actions pipelines.",
      },
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Backend & .NET Ecosystem",
    description: "Server-side web APIs, MVC applications, desktop tools, and relational data.",
    items: [
      SKILLS_REGISTRY["csharp"],
      SKILLS_REGISTRY["aspnet"],
      SKILLS_REGISTRY["dotnet"],
      SKILLS_REGISTRY["sql-server"],
    ].filter(Boolean),
  },
  {
    category: "Mobile Development",
    description: "Native Android and Kotlin Multiplatform apps with declarative Compose UI.",
    items: [
      SKILLS_REGISTRY["kotlin"],
      SKILLS_REGISTRY["kotlin-multiplatform"],
      SKILLS_REGISTRY["jetpack-compose"],
    ].filter(Boolean),
  },
  {
    category: "Frontend & Web Tooling",
    description: "Semantic web foundations, React interfaces, TypeScript, and Git workflows.",
    items: [
      SKILLS_REGISTRY["html"],
      SKILLS_REGISTRY["css"],
      SKILLS_REGISTRY["javascript"],
      SKILLS_REGISTRY["react"],
      SKILLS_REGISTRY["typescript"],
      SKILLS_REGISTRY["tailwind"],
      SKILLS_REGISTRY["git"],
    ].filter(Boolean),
  },
];
