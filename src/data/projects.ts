export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: "Distributed Systems" | "Full-Stack" | "Developer Tooling" | "Cloud Infrastructure";
  featured: boolean;
  period: string;
  role: string;
  summary: string;
  problem: string;
  solution: string;
  architectureDetails: string[];
  metrics: ProjectMetric[];
  techStack: string[];
  links: {
    github?: string;
    live?: string;
  };
}

export const projects: Project[] = [
  {
    slug: "strata-stream",
    title: "StrataStream",
    tagline: "Low-latency streaming event broker with real-time backpressure propagation.",
    category: "Distributed Systems",
    featured: true,
    period: "2024",
    role: "Lead Systems Architect",
    summary: "Engineered a distributed event replication engine processing over 120,000 events/sec per node with guaranteed $p99$ latency under 4ms.",
    problem: "Legacy message queues experienced cascading buffer starvation during traffic spikes, causing memory bloat and consumer lag across regional edge clusters.",
    solution: "Designed an asynchronous ring-buffer engine in Go and Rust utilizing memory-mapped disk journals and TCP-level flow control to propagate backpressure without dropping frames.",
    architectureDetails: [
      "Zero-copy socket forwarding using OS splice syscalls",
      "Raft consensus protocol for dynamic cluster partition rebalancing",
      "Append-only segment storage with zero lock contention across reader worker pools",
      "Prometheus & OpenTelemetry metrics exporter instrumented across internal queues",
    ],
    metrics: [
      { label: "Throughput", value: "120K ev/s" },
      { label: "P99 Latency", value: "< 3.8ms" },
      { label: "Memory Footprint", value: "-62%" },
      { label: "Availability", value: "99.995%" },
    ],
    techStack: ["Go", "Rust", "gRPC", "Raft Consensus", "Docker", "Prometheus"],
    links: {
      github: "https://github.com/example/stratastream",
      live: "https://stratastream.example.com",
    },
  },
  {
    slug: "chronos-db",
    title: "ChronosDB",
    tagline: "High-density time-series indexing engine tailored for telemetry telemetry telemetry monitoring.",
    category: "Distributed Systems",
    featured: true,
    period: "2023 - 2024",
    role: "Principal Engineer",
    summary: "A purpose-built columnar time-series storage engine providing 14x compression over vanilla Postgres for metric rollups.",
    problem: "Relational tables became bottlenecked when storing multi-terabyte infrastructure telemetry, driving up disk costs and degrading aggregation queries.",
    solution: "Implemented an LSM-tree (Log-Structured Merge-tree) with Gorilla floating-point XOR delta-compression and SIMD-accelerated range filters.",
    architectureDetails: [
      "Gorilla bit-packing algorithm achieving 1.37 bytes per float measurement",
      "Tiered storage manager offloading cold parquet blocks to S3 automatically",
      "Custom vector query engine executing parallel aggregations across memory mapped files",
    ],
    metrics: [
      { label: "Compression Ratio", value: "14.2x" },
      { label: "Query Speedup", value: "8.5x" },
      { label: "Storage Saved", value: "4.2 TB" },
    ],
    techStack: ["Rust", "Apache Arrow", "Parquet", "S3 API", "TypeScript CLI"],
    links: {
      github: "https://github.com/example/chronos-db",
    },
  },
  {
    slug: "nexus-cloud-console",
    title: "Nexus Orchestration Suite",
    tagline: "Collaborative multi-cloud infrastructure orchestration and deployment control plane.",
    category: "Full-Stack",
    featured: true,
    period: "2023",
    role: "Full-Stack Tech Lead",
    summary: "Production management console empowering engineering teams to coordinate ephemeral test environments and Kubernetes cluster states.",
    problem: "Engineers relied on brittle shell scripts and manual kubectl invocations, causing drift between preview staging and production clusters.",
    solution: "Built a reactive control plane with optimistic UI updates, WebSocket reconciliation streams, and declarative state validation.",
    architectureDetails: [
      "Next.js App Router frontend with real-time WebSockets synchronized via Redis PubSub",
      "Deterministic state machine validating multi-tier environment spin-ups",
      "Role-Based Access Control (RBAC) with audit logs persisted across all mutations",
    ],
    metrics: [
      { label: "Provisioning Time", value: "< 45s" },
      { label: "Deployment Failures", value: "-78%" },
      { label: "Active Nodes", value: "4,500+" },
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Go", "Kubernetes", "WebSockets"],
    links: {
      github: "https://github.com/example/nexus-orchestration",
      live: "https://nexus-preview.example.com",
    },
  },
  {
    slug: "atlas-query-builder",
    title: "Atlas GraphQL Gateway",
    tagline: "Federated schema stitching proxy with automated query cost budgeting.",
    category: "Developer Tooling",
    featured: false,
    period: "2022",
    role: "Backend Engineer",
    summary: "High-performance API gateway consolidating 18 disparate backend microservices into a unified federated GraphQL schema.",
    problem: "Frontend teams wrestled with over-fetching and cascading N+1 network requests across microservices.",
    solution: "Constructed a proxy caching layer with automatic query complexity analysis and DataLoader batching.",
    architectureDetails: [
      "AST parse tree traversal calculating computational cost prior to resolver execution",
      "Distributed cache warming layer backed by Redis cluster",
    ],
    metrics: [
      { label: "P95 Response", value: "24ms" },
      { label: "Network Trips", value: "-85%" },
    ],
    techStack: ["TypeScript", "Node.js", "GraphQL", "Redis", "OpenTelemetry"],
    links: {
      github: "https://github.com/example/atlas-gateway",
    },
  },
];
