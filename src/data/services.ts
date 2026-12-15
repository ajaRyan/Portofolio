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
    "Cross-platform and native Android applications built with Kotlin Multiplatform and Jetpack Compose, with Ktor networking and encrypted local storage.",
    "Smartphone",
    ["Kotlin", "Kotlin Multiplatform", "Jetpack Compose", "Ktor"]
  ),
  new ServiceItem(
    "desktop-development",
    "Desktop Software Solutions",
    "Reliable desktop business applications engineered with C# and the .NET ecosystem, designed for local data integrity and daily operational workflows.",
    "Monitor",
    ["C#", ".NET", "Windows Desktop", "SQL Server"]
  ),
  new ServiceItem(
    "backend-api",
    "Backend & ASP.NET Core",
    "Type-safe RESTful APIs and microservices built with ASP.NET Core in C#, Entity Framework Core, and SQL Server using clean architecture.",
    "Server",
    ["ASP.NET Core", "C#", "SQL Server", "EF Core"]
  ),
  new ServiceItem(
    "ui-engineering",
    "UI Systems & Responsive Web",
    "Semantic HTML5, responsive CSS, Tailwind CSS design tokens, and accessible components that meet WCAG contrast and keyboard standards.",
    "Layout",
    ["HTML5", "CSS3", "Tailwind CSS", "WCAG AA"]
  ),
  new ServiceItem(
    "architecture-consulting",
    "Systems & Clean Architecture",
    "Structured layering, MVI and Repository patterns, and automated tests to keep web and mobile codebases maintainable.",
    "Layers",
    ["Clean Architecture", "MVI", "Repository Pattern", "xUnit"]
  ),
];
