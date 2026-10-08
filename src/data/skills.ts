export interface SkillCategory {
  category: string;
  description: string;
  items: {
    name: string;
    level: "Advanced" | "Expert";
    notes?: string;
  }[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages & Core Systems",
    description: "Core computational foundations with a focus on memory safety, concurrency, and type soundness.",
    items: [
      { name: "TypeScript", level: "Expert", notes: "Strict compiler flags, AST transforms, template literal types" },
      { name: "Go", level: "Expert", notes: "Goroutines, channels, low-alloc network daemons, pprof" },
      { name: "Rust", level: "Advanced", notes: "Memory ownership, async Tokio, FFI integration, SIMD" },
      { name: "SQL (PostgreSQL)", level: "Expert", notes: "Index tuning, EXPLAIN ANALYZE, query planner optimization" },
      { name: "Python", level: "Advanced", notes: "Data pipeline scripting, tooling, automation" },
    ],
  },
  {
    category: "Frontend & Interface Engineering",
    description: "Building responsive, accessible, zero-slop user interfaces with fluid motion and high-contrast typography.",
    items: [
      { name: "Next.js & React", level: "Expert", notes: "App Router, Server Components, static export, hydration tuning" },
      { name: "Tailwind CSS", level: "Expert", notes: "Fluid clamp() tokens, responsive grids, custom design tokens" },
      { name: "Framer Motion", level: "Advanced", notes: "Physics springs, layout transitions, prefers-reduced-motion" },
      { name: "Accessibility (WCAG)", level: "Expert", notes: "Keyboard navigable primitives, high-contrast ratios, ARIA" },
      { name: "State Machines", level: "Advanced", notes: "Deterministic UI flow control, optimistic reconciliations" },
    ],
  },
  {
    category: "Distributed Architecture & Cloud",
    description: "Resilient backend services, message distribution, and automated container orchestration.",
    items: [
      { name: "Kubernetes & Docker", level: "Advanced", notes: "Declarative manifests, multi-stage images, Helm charts" },
      { name: "gRPC & Protocol Buffers", level: "Expert", notes: "Contract-first streaming, binary payload efficiency" },
      { name: "Kafka & Event Streams", level: "Advanced", notes: "Partition strategy, backpressure propagation, consumer lag tuning" },
      { name: "Cloudflare & Edge Runtime", level: "Expert", notes: "Edge workers, static asset distribution, cache header tuning" },
      { name: "Observability", level: "Advanced", notes: "OpenTelemetry, Prometheus metrics, distributed tracing" },
    ],
  },
];
