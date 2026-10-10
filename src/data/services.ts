export interface IService {
  id: string;
  title: string;
  description: string;
  iconName: "Globe" | "Smartphone" | "Monitor" | "Server" | "Layout" | "Layers";
  technologies: string[];
}

export class ServiceItem implements IService {
  constructor(
    public id: string,
    public title: string,
    public description: string,
    public iconName: "Globe" | "Smartphone" | "Monitor" | "Server" | "Layout" | "Layers",
    public technologies: string[]
  ) {}
}

export const services: ServiceItem[] = [
  new ServiceItem(
    "web-development",
    "Web Application Engineering",
    "High-performance modern web platforms engineered with Next.js, React, and TypeScript. Focused on streaming SSR, accessibility, and zero-jank responsiveness.",
    "Globe",
    ["Next.js", "React", "TypeScript", "Tailwind CSS"]
  ),
  new ServiceItem(
    "mobile-development",
    "Mobile App Development",
    "Robust multi-platform and native mobile applications crafted with Kotlin and React Native, featuring offline caching, smooth 60fps animations, and native bridging.",
    "Smartphone",
    ["Kotlin", "React Native", "Android", "iOS"]
  ),
  new ServiceItem(
    "desktop-development",
    "Desktop Software Solutions",
    "Reliable cross-environment desktop business applications engineered with C# and the .NET ecosystem, designed for performance, local data integrity, and system ergonomics.",
    "Monitor",
    ["C#", ".NET", "WPF", "MAUI"]
  ),
  new ServiceItem(
    "backend-api",
    "Backend & ASP.NET Web API",
    "Scalable, type-safe RESTful and event-driven backend services powered by ASP.NET Web API in C# and PostgreSQL, structured around clean architecture principles.",
    "Server",
    ["ASP.NET Web API", "C#", "PostgreSQL", "REST APIs"]
  ),
  new ServiceItem(
    "ui-engineering",
    "UI Systems & Design Systems",
    "Systematic design token implementations, accessible components compliant with WCAG standards, and crafted fluid interfaces with clean micro-interactions.",
    "Layout",
    ["Design Systems", "Tailwind CSS", "WCAG AA", "Framer Motion"]
  ),
  new ServiceItem(
    "architecture-consulting",
    "Systems & Clean Architecture",
    "Architectural audits, refactoring strategies, and clean code guidance to help development teams build scalable, testable, and maintainable software codebases.",
    "Layers",
    ["Clean Architecture", "Code Auditing", "Database Tuning", "System Design"]
  ),
];
