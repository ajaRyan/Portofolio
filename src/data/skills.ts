export interface Technology {
  id: string;
  name: string;
  role: string;
  detail: string;
  icon?: string; // Path or key to custom SVG/image file (e.g. /icons/nextjs.svg)
  proficiency?: number; // Float representation e.g. 0.95 (95%)
}

export interface SkillItem {
  name: string;
  level: "Advanced" | "Expert";
  proficiency: number; // Float representation between 0.0 and 1.0 (e.g. 0.95 = 95%, 1.0 = 100%)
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

export const starterPacks: StarterPack[] = [
  {
    id: "mobile-app-starter",
    title: "Mobile App Starter",
    tagline: "Cross-platform mobile client setup",
    description: "Production starter for iOS and Android mobile engineering with local persistence, native navigation, and push services.",
    technologies: [
      {
        id: "react-native",
        name: "React Native",
        role: "Client Runtime",
        detail: "Cross-platform architecture with Hermes engine, native bridging, and zero-jank 60fps animations.",
        icon: "/icons/react.svg",
      },
      {
        id: "typescript",
        name: "TypeScript",
        role: "Type Layer",
        detail: "Strict boundary typing across navigation routes, state stores, and external API responses.",
        icon: "/icons/typescript.svg",
      },
      {
        id: "tailwind",
        name: "Tailwind CSS (NativeWind)",
        role: "Styling System",
        detail: "Consistent design token compiler mapped directly into native StyleSheet primitives.",
        icon: "/icons/tailwind.svg",
      },
      {
        id: "firebase",
        name: "Firebase",
        role: "Cloud & Auth",
        detail: "Authentication, secure credential store, crash reporting, and real-time remote configuration.",
        icon: "/icons/firebase.svg",
      },
    ],
  },
  {
    id: "nextjs-starter",
    title: "Next.js Starter",
    tagline: "Fullstack web platform foundation",
    description: "Type-safe web starter featuring Next.js App Router, React Server Components, server actions, and fluid token layouts.",
    technologies: [
      {
        id: "nextjs",
        name: "Next.js",
        role: "Meta Framework",
        detail: "React Server Components, edge routing, automated bundle code-splitting, and streaming SSR.",
        icon: "/icons/csharp.svg",
      },
      {
        id: "react",
        name: "React",
        role: "UI Library",
        detail: "Declarative component composition, concurrent transitions, and accessible UI tree architecture.",
        icon: "/icons/react.svg",
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        role: "Utility CSS",
        detail: "Fluid clamp() typography, responsive spacing tokens, and zero-runtime CSS footprint.",
        icon: "/icons/tailwind.svg",
      },
      {
        id: "typescript",
        name: "TypeScript",
        role: "Type System",
        detail: "Strict compiler checks, generic payload contracts, and automated IDE inference.",
        icon: "/icons/typescript.svg",
      },
    ],
  },
  {
    id: "backend-core-kit",
    title: "Backend Core Kit",
    tagline: "High-throughput microservices kit",
    description: "Scalable backend service architecture with concurrent goroutines, gRPC streaming, and relational persistence.",
    technologies: [
      {
        id: "golang",
        name: "Go (Golang)",
        role: "Systems Language",
        detail: "Lightweight concurrency with goroutines, memory pooling, and sub-millisecond API response baselines.",
        icon: "/icons/golang.svg",
      },
      {
        id: "grpc",
        name: "gRPC & Protobuf",
        role: "RPC Transport",
        detail: "Strict binary contract serialization, bi-directional streaming, and automated multi-language stubs.",
        icon: "/icons/grpc.svg",
      },
      {
        id: "postgresql",
        name: "PostgreSQL",
        role: "Primary Database",
        detail: "ACID transactions, indexed JSONB lookups, connection pooling, and optimized query plans.",
        icon: "/icons/postgresql.svg",
      },
      {
        id: "docker",
        name: "Docker",
        role: "Containerization",
        detail: "Multi-stage scratch container builds yielding minimal 15MB production deployment images.",
        icon: "/icons/docker.svg",
      },
    ],
  },
  {
    id: "frontend-starter-kit",
    title: "Frontend Starter Kit",
    tagline: "Component library and design system boilerplate",
    description: "Accessible design token framework with keyboard accessibility primitives, motion orchestrations, and fluid styling.",
    technologies: [
      {
        id: "react",
        name: "React",
        role: "UI Foundation",
        detail: "Component lifecycle management, hooks architecture, and optimistic state updating.",
        icon: "/icons/react.svg",
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        role: "CSS System",
        detail: "Token-driven theme variables with dark/light mode compatibility and contrast conformance.",
        icon: "/icons/tailwind.svg",
      },
      {
        id: "framer-motion",
        name: "Framer Motion",
        role: "Motion Engine",
        detail: "Physics spring animations, layout transitions, and strict prefers-reduced-motion fallbacks.",
        icon: "/icons/motion.svg",
      },
    ],
  },
  {
    id: "distributed-event-starter",
    title: "Distributed Event Starter",
    tagline: "Streaming data & event pipeline",
    description: "Event-driven architecture setup for asynchronous message queues, high-capacity ingestion, and edge worker routing.",
    technologies: [
      {
        id: "kafka",
        name: "Apache Kafka",
        role: "Event Bus",
        detail: "Partitioned event log broker with backpressure control, consumer group failover, and durability.",
        icon: "/icons/kafka.svg",
      },
      {
        id: "cloudflare",
        name: "Cloudflare Edge",
        role: "Edge Runtime",
        detail: "V8 isolate serverless workers, distributed edge cache headers, and global low-latency proxying.",
        icon: "/icons/cloudflare.svg",
      },
      {
        id: "kubernetes",
        name: "Kubernetes",
        role: "Orchestration",
        detail: "Declarative cluster deployments, rolling zero-downtime updates, and automated pod scaling.",
        icon: "/icons/kubernetes.svg",
      },
    ],
  },
  {
    id: "data-pipeline-kit",
    title: "Data Pipeline Kit",
    tagline: "Analytical processing & batch automation",
    description: "Python automation pipeline with type-checked dataframes, scheduled tasks, and transactional warehouse export.",
    technologies: [
      {
        id: "python",
        name: "Python",
        role: "Scripting & Processing",
        detail: "Stream parsing, data validation with Pydantic, and scheduled automated worker routines.",
        icon: "/icons/python.svg",
      },
      {
        id: "postgresql",
        name: "PostgreSQL",
        role: "Storage & Analytics",
        detail: "Partitioned time-series tables, continuous aggregate views, and indexed extraction queries.",
        icon: "/icons/postgresql.svg",
      },
      {
        id: "docker",
        name: "Docker",
        role: "Runtime Sandbox",
        detail: "Reproducible compute container environment with isolated system dependencies.",
        icon: "/icons/docker.svg",
      },
    ],
  },
  {
    id: "rust-systems-starter",
    title: "Rust Systems Starter",
    tagline: "Memory-safe embedded and high-performance daemon",
    description: "High performance networking service with memory ownership guarantees, async runtime, and zero-cost abstractions.",
    technologies: [
      {
        id: "rust",
        name: "Rust",
        role: "Core Engine",
        detail: "Compile-time borrow checker, zero garbage collection pauses, and direct hardware memory efficiency.",
        icon: "/icons/rust.svg",
      },
      {
        id: "docker",
        name: "Docker",
        role: "Deployment",
        detail: "Static binary compilation for musl targets with alpine minimal runner images.",
        icon: "/icons/docker.svg",
      },
    ],
  },
  {
    id: "edge-web-kit",
    title: "Edge Web Kit",
    tagline: "Low latency edge serverless applications",
    description: "Ultra-fast global edge applications running in distributed edge datacenters close to worldwide visitors.",
    technologies: [
      {
        id: "nextjs",
        name: "Next.js",
        role: "Fullstack Framework",
        detail: "Edge runtime configuration with static pre-rendering and dynamic edge caching.",
        icon: "/icons/nextjs.svg",
      },
      {
        id: "cloudflare",
        name: "Cloudflare",
        role: "Edge Network",
        detail: "Global DNS, SSL termination, and edge key-value key distribution.",
        icon: "/icons/cloudflare.svg",
      },
      {
        id: "typescript",
        name: "TypeScript",
        role: "Safety Layer",
        detail: "Zero-runtime type annotations ensuring reliable payload contracts on edge nodes.",
        icon: "/icons/typescript.svg",
      },
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages & Core Systems",
    description: "Core computational foundations with a focus on memory safety, concurrency, and type soundness.",
    items: [
      { name: "TypeScript", level: "Expert", proficiency: 0.95, notes: "Strict compiler flags, AST transforms, template literal types", icon: "/icons/typescript.svg" },
      { name: "Go", level: "Expert", proficiency: 0.90, notes: "Goroutines, channels, low-alloc network daemons, pprof", icon: "/icons/golang.svg" },
      { name: "Rust", level: "Advanced", proficiency: 0.75, notes: "Memory ownership, async Tokio, FFI integration, SIMD", icon: "/icons/rust.svg" },
      { name: "SQL (PostgreSQL)", level: "Expert", proficiency: 0.88, notes: "Index tuning, EXPLAIN ANALYZE, query planner optimization", icon: "/icons/postgresql.svg" },
      { name: "Python", level: "Advanced", proficiency: 0.80, notes: "Data pipeline scripting, tooling, automation", icon: "/icons/python.svg" },
    ],
  },
  {
    category: "Frontend & Interface Engineering",
    description: "Building responsive, accessible, zero-slop user interfaces with fluid motion and high-contrast typography.",
    items: [
      { name: "Next.js & React", level: "Expert", proficiency: 0.96, notes: "App Router, Server Components, static export, hydration tuning", icon: "/icons/nextjs.svg" },
      { name: "Tailwind CSS", level: "Expert", proficiency: 0.92, notes: "Fluid clamp() tokens, responsive grids, custom design tokens", icon: "/icons/tailwind.svg" },
      { name: "Framer Motion", level: "Advanced", proficiency: 0.78, notes: "Physics springs, layout transitions, prefers-reduced-motion", icon: "/icons/motion.svg" },
      { name: "Accessibility (WCAG)", level: "Expert", proficiency: 0.85, notes: "Keyboard navigable primitives, high-contrast ratios, ARIA", icon: "/icons/wcag.svg" },
      { name: "State Machines", level: "Advanced", proficiency: 0.82, notes: "Deterministic UI flow control, optimistic reconciliations", icon: "/icons/state.svg" },
    ],
  },
  {
    category: "Distributed Architecture & Cloud",
    description: "Resilient backend services, message distribution, and automated container orchestration.",
    items: [
      { name: "Kubernetes & Docker", level: "Advanced", proficiency: 0.82, notes: "Declarative manifests, multi-stage images, Helm charts", icon: "/icons/kubernetes.svg" },
      { name: "gRPC & Protocol Buffers", level: "Expert", proficiency: 0.86, notes: "Contract-first streaming, binary payload efficiency", icon: "/icons/grpc.svg" },
      { name: "Kafka & Event Streams", level: "Advanced", proficiency: 0.74, notes: "Partition strategy, backpressure propagation, consumer lag tuning", icon: "/icons/kafka.svg" },
      { name: "Cloudflare & Edge Runtime", level: "Expert", proficiency: 0.88, notes: "Edge workers, static asset distribution, cache header tuning", icon: "/icons/cloudflare.svg" },
      { name: "Observability", level: "Advanced", proficiency: 0.79, notes: "OpenTelemetry, Prometheus metrics, distributed tracing", icon: "/icons/observability.svg" },
    ],
  },
];
