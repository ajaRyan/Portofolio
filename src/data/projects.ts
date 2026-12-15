export interface ProjectMetric {
  label: string;
  value: string;
}

export type ProjectCategory =
  | "Mobile Cross-Platform"
  | "Backend & Microservices"
  | "Full-Stack Web"
  | "Game Development";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  featured: boolean;
  period: string;
  role: string;
  summary: string;
  problem: string;
  solution: string;
  architectureDetails: string[];
  metrics: ProjectMetric[];
  techStack: string[];
  coverImage?: string;
  links: {
    github?: string;
    live?: string;
  };
}

export const projects: Project[] = [
  {
    slug: "lapak-digital-mobile",
    title: "NuSify / Lapak Digital Mobile",
    tagline: "Cross-platform Kotlin Multiplatform & Compose Multiplatform client for subscription services.",
    category: "Mobile Cross-Platform",
    featured: true,
    period: "2026",
    role: "Mobile Software Engineer",
    summary:
      "Cross-platform mobile application built with Kotlin Multiplatform (KMP) and Compose Multiplatform targeting Android and iOS from a unified shared module.",
    problem:
      "Maintaining separate Android and iOS clients for service catalogs, authentication, and subscription plans creates duplicated business logic and UI drift.",
    solution:
      "Structured a shared Clean Architecture codebase with feature-based data/domain/presentation layers, Koin dependency injection, Ktor networking, and a unified Material 3 design system.",
    architectureDetails: [
      "Shared UI, navigation, and MVI state management inside :shared/commonMain for Android and iOS",
      "Modular Koin DI setup splitting Core, Network, Platform, Auth, and Catalog modules",
      "Ktor Client factory with Bearer token authentication, content negotiation, and platform-specific HTTP engines (OkHttp/Darwin)",
      "Platform expect/actual abstractions for secure storage and Google credential sign-in flows",
    ],
    metrics: [
      { label: "Targets", value: "Android & iOS" },
      { label: "Architecture", value: "Clean + MVI" },
      { label: "Shared Code", value: ":shared module" },
      { label: "DI & Network", value: "Koin + Ktor" },
    ],
    techStack: [
      "Kotlin Multiplatform",
      "Compose Multiplatform",
      "Ktor",
      "Koin",
      "Navigation Compose",
      "Material 3",
    ],
    coverImage: "/projects/nusify-mockup.jpg",
    links: {
      github: "https://github.com/ajaRyan/Lapak_Digital_MobileApp",
    },
  },
  {
    slug: "mango-microservices",
    title: "Mango Microservices E-Commerce",
    tagline: "Modular ASP.NET Core e-commerce system with Ocelot API Gateway and five isolated domain services.",
    category: "Backend & Microservices",
    featured: true,
    period: "2025 - 2026",
    role: "Backend Developer (Course + Modernization)",
    summary:
      "Service-based e-commerce application originally built while studying ASP.NET Core microservices architecture, then modernized with route fixes, local configuration safety, and automated integration checks.",
    problem:
      "Monolithic backends tightly couple identity, catalog, cart, coupon, and order lifecycles, making independent service boundaries harder to reason about.",
    solution:
      "Separated Auth, Product, Coupon, ShoppingCart, and Order into dedicated ASP.NET Core Web APIs fronted by an Ocelot API Gateway and an ASP.NET Core MVC web client using JWT Bearer authentication.",
    architectureDetails: [
      "5 independent domain APIs (AuthApi, ProductApi, CouponAPI, ShoppingCartApi, OrderApi) each owning an isolated SQL Server database via EF Core",
      "Ocelot API Gateway consolidating upstream client requests and JWT validation",
      "ASP.NET Core Identity + JWT token issuance in AuthApi for role-based authorization",
      "Stripe Checkout integration running strictly in test mode for order payment simulation",
    ],
    metrics: [
      { label: "Projects", value: "7 Total" },
      { label: "Domain APIs", value: "5 Services" },
      { label: "Gateway", value: "Ocelot" },
      { label: "Security", value: "JWT + Identity" },
    ],
    techStack: [
      "C#",
      "ASP.NET Core",
      "Ocelot",
      "Entity Framework Core",
      "SQL Server",
      "Stripe (Test Mode)",
    ],
    coverImage: "/projects/mango-mockup.jpg",
    links: {
      github: "https://github.com/ajaRyan/Mango_MicroServices",
    },
  },
  {
    slug: "bulky-mvc",
    title: "Bulky Book Store (MVC)",
    tagline: "N-tier ASP.NET Core MVC e-commerce platform using Repository, Unit of Work, and ASP.NET Identity.",
    category: "Full-Stack Web",
    featured: true,
    period: "2025 - 2026",
    role: "Full-Stack .NET Developer (Course + Extensions)",
    summary:
      "My first ASP.NET Core MVC web application built from a guided .NET course and extended with completed user-role management, security hardening, and catalog filtering.",
    problem:
      "E-commerce storefronts require clear separation between domain models, EF Core data access, and role-restricted admin/customer workflows.",
    solution:
      "Organized the solution into Models, Utility, DataAccess (Repository + Unit of Work), and Web layers with ASP.NET Identity role seeding, session-backed shopping cart, and order management.",
    architectureDetails: [
      "4-project N-tier solution isolating domain entities, utilities, EF Core repositories, and MVC controllers/views",
      "ASP.NET Core Identity with role-based Admin and Customer areas plus external OAuth login configuration",
      "Server-side shopping cart session tracking and multi-step order status lifecycle",
      "Automated EF Core database initializer and role seeding on startup",
    ],
    metrics: [
      { label: "Solution", value: "4 Projects" },
      { label: "Pattern", value: "Repo + UoW" },
      { label: "Routing", value: "MVC Areas" },
      { label: "Migrations", value: "17 EF Core" },
    ],
    techStack: [
      "C#",
      "ASP.NET Core MVC",
      "Razor Pages",
      "Entity Framework Core",
      "ASP.NET Identity",
      "SQL Server",
    ],
    coverImage: "/projects/bulky-mvc-mockup.jpg",
    links: {
      github: "https://github.com/ajaRyan/Bulky_MVC",
    },
  },
  {
    slug: "fake-money-hunter",
    title: "Fake Money Hunter",
    tagline: "2D counterfeit-banknote inspection game developed in Unity 6 with a five-person team.",
    category: "Game Development",
    featured: false,
    period: "2025",
    role: "Gameplay Programmer (Team of 5)",
    summary:
      "Collaborative 2D Unity game where players inspect banknotes, separate counterfeit bills from genuine currency, and store verified cash in a vault across progressive stages.",
    problem:
      "Teaching players to recognize counterfeit currency traits works best through tactile drag-and-drop inspection tools rather than static reading.",
    solution:
      "Built interactive drag-and-drop banknote inspection, UV-style scanner mechanics, vault drop slots, and audio feedback in C# inside Unity 6 using Universal Render Pipeline (URP).",
    architectureDetails: [
      "EventSystem-driven UI drag-and-drop interactions (IBeginDragHandler, IDragHandler, IEndDragHandler, IDropHandler)",
      "Multi-branch Git workflow coordinating gameplay programmers, UI/game designers, and audio composer",
      "AudioMixer volume controls, alert popups, and multi-scene level progression",
    ],
    metrics: [
      { label: "Team Size", value: "5 Members" },
      { label: "Engine", value: "Unity 6" },
      { label: "Pipeline", value: "URP 2D" },
      { label: "Role", value: "Co-Programmer" },
    ],
    techStack: ["Unity 6", "C#", "URP", "Input System", "uGUI"],
    coverImage: "/projects/fake-money-hunter-mockup.jpg",
    links: {
      github: "https://github.com/ajaRyan/Fake-Money-Hunter-Project",
    },
  },
];
