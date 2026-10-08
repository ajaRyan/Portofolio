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
    period: "2023 — Present",
    role: "Staff / Principal Systems Engineer",
    company: "Vanguard Platform Labs",
    location: "San Francisco, CA (Remote)",
    description: "Driving architecture and core infrastructure for distributed edge telemetry and real-time streaming services.",
    keyContributions: [
      "Led migration of central telemetry cluster to Rust/Go, cutting p99 ingestion latency by 45% and annual compute cost by $180k.",
      "Mentored 12+ engineers across frontend and backend domains on performance profiling, type systems, and zero-downtime releases.",
      "Championed automated static testing pipelines enforcing zero-regression bundle limits.",
    ],
    technologies: ["Go", "Rust", "TypeScript", "Kubernetes", "gRPC", "Prometheus"],
  },
  {
    period: "2021 — 2023",
    role: "Senior Full-Stack Engineer",
    company: "Helios Cloud Infrastructure",
    location: "New York, NY (Remote)",
    description: "Spearheaded the development of the developer console and orchestration workflows.",
    keyContributions: [
      "Architected the Next.js control plane from scratch, achieving a 99+ Lighthouse performance score and instant client-side routing.",
      "Implemented zero-copy event bus integration for live infrastructure state streaming.",
      "Standardized UI component library with accessible Radix primitives and Tailwind design tokens.",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "WebSockets", "Docker", "Node.js"],
  },
  {
    period: "2019 — 2021",
    role: "Full-Stack Software Engineer",
    company: "Apex Systems & Services",
    location: "Austin, TX",
    description: "Built high-throughput customer portals and data aggregation pipelines.",
    keyContributions: [
      "Developed GraphQL federation gateway reducing frontend query roundtrips by 85%.",
      "Containerized legacy monolith services into modular Docker microservices managed by ECS.",
    ],
    technologies: ["TypeScript", "React", "Node.js", "GraphQL", "PostgreSQL", "AWS"],
  },
];
