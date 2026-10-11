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
  proficiency: number; // Float representation between 0.0 and 1.0 (e.g. 0.60 = 60%, 1.0 = 100%)
  notes?: string;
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

/**
 * ============================================================================
 * SINGLE SOURCE OF TRUTH (SSOT): MASTER SKILLS REGISTRY
 * ============================================================================
 * Edit any proficiency here once; it propagates everywhere across the portfolio.
 */
export const SKILLS_REGISTRY: Record<string, SkillItem> = {
  html: {
    id: "html",
    name: "HTML",
    level: "Intermediate",
    proficiency: 1.0,
    notes: "Semantic HTML5 structure, SEO standards, document outline, accessibility",
    icon: "/icons/HTML.png",
  },
  css: {
    id: "css",
    name: "CSS",
    level: "Intermediate",
    proficiency: 0.7,
    notes: "Flexbox, Grid layout systems, animations, custom properties, responsive design",
    icon: "/icons/CSS.png",
  },
  javascript: {
    id: "javascript",
    name: "JavaScript",
    level: "Intermediate",
    proficiency: 0.75,
    notes: "Modern ECMAScript, DOM manipulation, asynchronous programming, event loop",
    icon: "/icons/JS.png",
  },
  csharp: {
    id: "csharp",
    name: "C#",
    level: "Intermediate",
    proficiency: 0.6,
    notes: "Object-oriented programming, LINQ, asynchronous task-based patterns",
    icon: "/icons/csharp.png",
  },
  "aspnet": {
    id: "aspnet",
    name: "ASP.NET",
    level: "Intermediate",
    proficiency: 0.6,
    notes: "Web APIs, MVC architecture, dependency injection, middleware pipeline",
    icon: "/icons/ASPNET.png",
  },
  "jetpack-compose": {
    id: "jetpack-compose",
    name: "Jetpack Compose",
    level: "Intermediate",
    proficiency: 0.6,
    notes: "Declarative Android UI, state hoisting, Material Design 3 theming",
    icon: "/icons/JetpackCompose.png",
  },
  kotlin: {
    id: "kotlin",
    name: "Kotlin",
    level: "Intermediate",
    proficiency: 0.5,
    notes: "Coroutines, Android architecture components, extension functions",
    icon: "/icons/Kotlin.png",
  },
  tailwind: {
    id: "tailwind",
    name: "Tailwind",
    level: "Intermediate",
    proficiency: 0.5,
    notes: "Utility-first design system, fluid responsive tokens, modern layouts",
    icon: "/icons/Tailwind.png",
  },
  php: {
    id: "php",
    name: "PHP",
    level: "Intermediate",
    proficiency: 0.5,
    notes: "Modern PHP syntax, OOP principles, composer packages, server-side scripts",
    icon: "/icons/PHP.png",
  },
  laravel: {
    id: "laravel",
    name: "Laravel",
    level: "Intermediate",
    proficiency: 0.5,
    notes: "Eloquent ORM, routing, Blade templates, migrations, RESTful APIs",
    icon: "/icons/Laravel.png",
  },
  "dotnet-framework": {
    id: "dotnet-framework",
    name: ".NET Framework",
    level: "Intermediate",
    proficiency: 0.5,
    notes: "Enterprise desktop & web development, CLR execution, Windows integrations",
    icon: "/icons/Net.png",
  },
};

/**
 * Returns all skills from the master registry sorted in descending order of proficiency.
 */
export function getAllSkillsSorted(): SkillItem[] {
  // Deduplicate in case case-insensitive aliases exist
  const uniqueItems = new Map<string, SkillItem>();
  for (const skill of Object.values(SKILLS_REGISTRY)) {
    if (!uniqueItems.has(skill.id)) {
      uniqueItems.set(skill.id, skill);
    }
  }
  return Array.from(uniqueItems.values()).sort((a, b) => b.proficiency - a.proficiency);
}

/**
 * Returns the top N skills from the master registry sorted descending.
 */
export function getTopSkills(count?: number): SkillItem[] {
  const sorted = getAllSkillsSorted();
  return typeof count === "number" ? sorted.slice(0, count) : sorted;
}

export const starterPacks: StarterPack[] = [
  {
    id: "dotnet-ecosystem-starter",
    title: ".NET Web & Enterprise Starter",
    tagline: "Robust backend and enterprise services",
    description: "Enterprise-ready full-stack setup with C#, ASP.NET Core web APIs, and .NET Framework architecture.",
    technologies: [
      {
        id: "csharp",
        name: "C#",
        role: "Primary Language",
        detail: "Strongly typed object-oriented programming with asynchronous task paradigms and LINQ queries.",
        icon: "/icons/csharp.png",
      },
      {
        id: "aspnet",
        name: "ASP.NET",
        role: "Web API Framework",
        detail: "RESTful web APIs, dependency injection container, authentication filters, and middleware pipelines.",
        icon: "/icons/ASPNET.png",
      },
      {
        id: "dotnet-framework",
        name: ".NET Framework",
        role: "Core Runtime",
        detail: "Robust runtime environment supporting enterprise libraries, Windows APIs, and stable application hosting.",
        icon: "/icons/Net.png",
      },
    ],
  },
  {
    id: "modern-android-starter",
    title: "Modern Android Mobile Starter",
    tagline: "Native Android UI & architecture",
    description: "Declarative Android application architecture combining Kotlin coroutines with Jetpack Compose UI.",
    technologies: [
      {
        id: "kotlin",
        name: "Kotlin",
        role: "Mobile Language",
        detail: "Concise modern Android development with coroutines, null-safety, and state flows.",
      },
      {
        id: "jetpack-compose",
        name: "Jetpack Compose",
        role: "Declarative UI",
        detail: "Modern Android UI toolkit with reactive state hoisting, dynamic layout composables, and Material 3 design.",
        icon: "/icons/JetpackCompose.png",
      },
    ],
  },
  {
    id: "php-laravel-starter",
    title: "Laravel Modern Web Starter",
    tagline: "Full-stack PHP application platform",
    description: "Production web starter with Laravel, modern PHP OOP, Eloquent ORM, and integrated database migrations.",
    technologies: [
      {
        id: "laravel",
        name: "Laravel",
        role: "Web Framework",
        detail: "Expressive syntax, routing, Eloquent ORM relations, service container, and authentication scaffolding.",
        icon: "/icons/Laravel.png",
      },
      {
        id: "php",
        name: "PHP",
        role: "Server Scripting",
        detail: "Modern PHP 8+ object-oriented architecture, Composer package ecosystems, and REST endpoints.",
        icon: "/icons/PHP.png",
      },
      {
        id: "tailwind",
        name: "Tailwind",
        role: "Styling Layer",
        detail: "Utility-first design tokens powering rapid interface development with minimal CSS bloat.",
        icon: "/icons/Tailwind.png",
      },
    ],
  },
  {
    id: "frontend-foundations-starter",
    title: "Web Interface Foundations Kit",
    tagline: "Semantic web and fluid design styling",
    description: "Core frontend design starter delivering semantic HTML5 layouts, expressive CSS styling, and Tailwind design tokens.",
    technologies: [
      {
        id: "html",
        name: "HTML",
        role: "Semantic Structure",
        detail: "Accessible document architecture, SEO metadata, ARIA landmark integration, and standard HTML5 elements.",
        icon: "/icons/HTML.png",
      },
      {
        id: "css",
        name: "CSS",
        role: "Styling & Layout",
        detail: "Modern Flexbox & CSS Grid systems, responsive media queries, and fluid custom variables.",
        icon: "/icons/CSS.png",
      },
      {
        id: "tailwind",
        name: "Tailwind",
        role: "Utility Engine",
        detail: "Rapid responsive styling with custom design tokens and composable class utilities.",
        icon: "/icons/Tailwind.png",
      },
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages & Frameworks",
    description: "General-purpose programming languages and established backend server ecosystems.",
    items: [
      SKILLS_REGISTRY["csharp"],
      SKILLS_REGISTRY["aspnet"],
      SKILLS_REGISTRY["dotnet-framework"],
      SKILLS_REGISTRY["php"],
      SKILLS_REGISTRY["laravel"],
    ].filter(Boolean),
  },
  {
    category: "Mobile Development",
    description: "Modern Android application engineering with declarative UI and reactive architecture.",
    items: [
      SKILLS_REGISTRY["kotlin"],
      SKILLS_REGISTRY["jetpack-compose"],
    ].filter(Boolean),
  },
  {
    category: "Frontend & Styling",
    description: "Semantic markup, expressive styling systems, and utility-first design architectures.",
    items: [
      SKILLS_REGISTRY["html"],
      SKILLS_REGISTRY["css"],
      SKILLS_REGISTRY["tailwind"],
    ].filter(Boolean),
  },
];
