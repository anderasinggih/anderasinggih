export interface ProjectGalleryItem {
  id: string;
  url: string;
  title: string;
  caption: string;
}

export interface ProjectDetailData {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  year: string;
  client: string;
  role: string;
  impact: string;
  coverImage: string;
  gallery: ProjectGalleryItem[];
  tags: string[];
  stats: {
    label: string;
    value: string;
    sub: string;
  };
  overview: string[];
  challenges: string[];
  solutions: string[];
  stack: {
    name: string;
    description: string;
  }[];
  liveUrl?: string;
  githubUrl?: string;
}

export const projectsData: ProjectDetailData[] = [
  {
    id: "omnipulse",
    category: "TELEMETRY & MONITORING",
    title: "OmniPulse — Cloud Infrastructure Telemetry",
    subtitle: "Real-time incident management, automated dispatch, and network SLA monitoring.",
    description:
      "Incident management and real-time network telemetry system. Provides proactive fault detection, SLA tracking, and ticket escalation workflows for distributed operations.",
    year: "2025",
    client: "Telecommunications & Infrastructure",
    role: "Lead Fullstack Engineer",
    impact: "40M+ daily events processed with 99.98% SLA compliance",
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      {
        id: "omni-1",
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
        title: "Telemetry Operations Console",
        caption: "Single-pane telemetry visualization showing optical route status, packet flow, and link degradation alerts."
      },
      {
        id: "omni-2",
        url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=80",
        title: "Distributed Worker Nodes",
        caption: "Multi-datacenter telemetry workers ingesting and normalizing high-frequency optical signals asynchronously."
      },
      {
        id: "omni-3",
        url: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1400&q=80",
        title: "SLA Automated Dispatch Workflow",
        caption: "Event-driven escalation engine routing critical incidents directly to field engineering coordinators."
      },
      {
        id: "omni-4",
        url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1400&q=80",
        title: "Packet Stream Inspection Engine",
        caption: "Deep packet header telemetry analyzer detecting route anomalies and micro-burst packet loss."
      },
      {
        id: "omni-5",
        url: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1400&q=80",
        title: "Multi-Region Latency Topography",
        caption: "Cross-regional mesh topology displaying real-time RTT jitter and fiber segment health."
      },
      {
        id: "omni-6",
        url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
        title: "Hardware Telemetry Interconnect",
        caption: "Direct SNMP/gRPC collector interface communicating with backbone transport hardware."
      }
    ],
    tags: ["Laravel 13", "React", "Inertia.js", "Tailwind CSS", "MySQL"],
    stats: {
      label: "SLA TRACKING",
      value: "99.98%",
      sub: "Zero Missed Escalations",
    },
    overview: [
      "OmniPulse is an operational monitoring platform designed to aggregate network telemetry, detect service degradation, and automate operational ticket workflows across nationwide fiber routes and optical transport networks.",
      "The system unifies multiple raw telemetry feeds into a coherent single-pane dashboard, reducing incident discovery time and automating multi-tiered escalations without human delays."
    ],
    challenges: [
      "High volume of continuous telemetry data requiring real-time parsing without choking the relational database engine.",
      "Strict SLA deadlines requiring automated escalation notifications via external dispatch channels within minutes of an alert state.",
      "Designing an intuitive user experience for NOC operators that remains responsive under heavy incident traffic."
    ],
    solutions: [
      "Architected background worker queues in Laravel to asynchronously ingest, normalize, and process incoming telemetry packets.",
      "Implemented an optimized MySQL schema with indexing strategies for fast historical querying and timeline aggregation.",
      "Developed a clean, reactive frontend with React and Inertia.js to render telemetry streams with zero page reloading and precise status feedback."
    ],
    stack: [
      { name: "Laravel 13", description: "Backend routing, queue processing, and authentication" },
      { name: "React 18 & Inertia.js", description: "Reactive single-page user interface without API boilerplate" },
      { name: "MySQL", description: "Relational data modeling, indexing, and SLA record keeping" },
      { name: "Tailwind CSS", description: "Custom typography, layout tokens, and minimalist dark aesthetics" }
    ]
  },
  {
    id: "vaultui",
    category: "DESIGN SYSTEM",
    title: "VaultUI Studio — Precision Component Suite",
    subtitle: "Curated interactive UI controls and layout components for modern web software.",
    description:
      "A collection of studio-grade interactive controls, canvas animations, and responsive layouts designed for web applications and developer tools.",
    year: "2025",
    client: "Studio Design System & Architecture",
    role: "UI & Frontend Architect",
    impact: "60+ production components used across 4 client web systems",
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      {
        id: "vault-1",
        url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=80",
        title: "Design Tokens & Composition",
        caption: "Refined minimalist token hierarchy with bespoke typography, dark palettes, and strict spatial rhythms."
      },
      {
        id: "vault-2",
        url: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1400&q=80",
        title: "Micro-Interaction Suite",
        caption: "Fluid canvas physics and accessible interactive controls tested across browsers with sub-pixel rendering."
      },
      {
        id: "vault-3",
        url: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1400&q=80",
        title: "Developer Documentation Sandboxes",
        caption: "Interactive component sandboxes and code previews for rapid developer integration."
      },
      {
        id: "vault-4",
        url: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1400&q=80",
        title: "Responsive Typography Matrix",
        caption: "Mathematical font scale definitions ensuring optimal legibility across mobile and widescreen viewports."
      },
      {
        id: "vault-5",
        url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80",
        title: "Dark Architecture Color Hierarchy",
        caption: "Pure black surface tokens with high-contrast neutral accents for maximum visual comfort."
      }
    ],
    tags: ["React 18", "TypeScript", "Tailwind CSS"],
    stats: {
      label: "COMPONENT SUITE",
      value: "60+ Elements",
      sub: "Bespoke Tokens",
    },
    overview: [
      "VaultUI is a component suite engineered to deliver high-craft, minimalist interfaces for modern SaaS platforms and developer dashboards.",
      "Every component is designed from scratch with strict typography, zero AI clichés, accessible semantics, and fluid performance."
    ],
    challenges: [
      "Eliminating UI bloat and generic template patterns while retaining an unmistakably refined, luxury minimalist feel.",
      "Ensuring buttery 60fps animations and micro-interactions without bloating the client JavaScript bundle.",
      "Strictly adhering to clean design tokens with no unnecessary third-party dependencies."
    ],
    solutions: [
      "Engineered bespoke canvas particle physics and interactive dock mechanisms with native transforms and minimal DOM recalculations.",
      "Strictly enforced type safety across all component props using TypeScript interfaces.",
      "Packaged components with plug-and-play Tailwind token compatibility for rapid integration into any Inertia or Next.js app."
    ],
    stack: [
      { name: "React 18", description: "Component composition and hooks architecture" },
      { name: "TypeScript", description: "Strict type declarations and autocompletion" },
      { name: "Tailwind CSS", description: "Utility-first design tokens and responsive scaling" },
      { name: "Motion", description: "Fluid spring-based transitions with reduced-motion support" }
    ]
  },
  {
    id: "netportal",
    category: "ENTERPRISE PORTAL",
    title: "NetPortal B2B — Corporate Dispatch & SLA",
    subtitle: "Operations portal with automated dispatch, ticket tracking, and multi-tenant reporting.",
    description:
      "Operations portal with automated SLA calculations, WhatsApp notification hooks, role-based security, and periodic report generation.",
    year: "2024",
    client: "Enterprise Services & Logistics",
    role: "Fullstack Developer",
    impact: "85% reduction in manual ticket reporting turnaround",
    coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      {
        id: "net-1",
        url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
        title: "B2B Tenant Dashboard",
        caption: "Multi-tenant portal presenting ticket histories and SLA compliance percentages."
      },
      {
        id: "net-2",
        url: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1400&q=80",
        title: "Automated Dispatch Gateway",
        caption: "Direct webhook hooks transmitting hourly updates to corporate WhatsApp groups."
      },
      {
        id: "net-3",
        url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
        title: "Corporate Audit Engine",
        caption: "One-click export tools generating verified PDF summaries for executive review."
      },
      {
        id: "net-4",
        url: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1400&q=80",
        title: "Real-Time SLA Heatmap",
        caption: "Visual SLA risk matrix categorizing tickets nearing breach thresholds."
      },
      {
        id: "net-5",
        url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
        title: "Collaborative Engineering Dispatch",
        caption: "Team coordination interface synchronizing on-duty field teams and dispatch supervisors."
      }
    ],
    tags: ["PHP 8.5", "Laravel Breeze", "MySQL", "REST API"],
    stats: {
      label: "REPORTING SPEED",
      value: "< 1 Sec",
      sub: "Instant PDF Generation",
    },
    overview: [
      "NetPortal B2B is an enterprise operations dispatch platform built for corporate clients to monitor troubleshooting tickets, verify SLA commitments, and receive automated progress reports.",
      "The system replaces manual spreadsheet logging with a unified role-governed platform connecting field engineers, dispatch coordinators, and corporate stakeholders."
    ],
    challenges: [
      "Integrating with third-party messaging gateways to broadcast real-time status updates reliably without message drops.",
      "Enforcing strict role-based access control (RBAC) across multiple corporate tenants and administrative divisions.",
      "Generating automated periodic summaries for management review without stalling server threads."
    ],
    solutions: [
      "Implemented scheduled Laravel console tasks and webhook integrations for dispatching scheduled hourly and daily progress digests.",
      "Designed an isolated multi-tenant relational schema to ensure complete data separation between corporate clients.",
      "Optimized query execution paths to produce audit reports and PDF exports in under one second."
    ],
    stack: [
      { name: "PHP 8.5 & Laravel", description: "Core enterprise backend, RBAC, and console task scheduling" },
      { name: "MySQL", description: "Relational persistence with foreign constraints and audit logs" },
      { name: "REST API & Webhooks", description: "Third-party dispatch gateway communication" },
      { name: "Blade & Inertia.js", description: "Administrative layouts and corporate dashboard interfaces" }
    ]
  },
  {
    id: "aegis-core",
    category: "SYSTEMS ARCHITECTURE",
    title: "Aegis Core — High-Throughput Event Broker",
    subtitle: "Distributed background message broker, asynchronous payload router, and fault-tolerant ingestion pipeline.",
    description:
      "High-concurrency data streaming pipeline capable of ingesting, validating, and distributing thousands of asynchronous payloads per second with guaranteed delivery.",
    year: "2024",
    client: "Data Infrastructure Group",
    role: "Backend & Systems Engineer",
    impact: "Over 12,000 req/sec sustained throughput with zero packet loss",
    coverImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      {
        id: "aegis-1",
        url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=80",
        title: "Broker Cluster Topography",
        caption: "Distributed ingestion architecture balancing incoming event queues across decoupled worker pools."
      },
      {
        id: "aegis-2",
        url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1400&q=80",
        title: "Payload Validation Pipeline",
        caption: "Strict schema verification and sanitize-on-the-fly middleware filtering malformed records in memory."
      },
      {
        id: "aegis-3",
        url: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1400&q=80",
        title: "Dead-Letter Queue Inspector",
        caption: "Self-healing diagnostic system automatically retrying transient network errors with exponential backoff."
      },
      {
        id: "aegis-4",
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
        title: "Throughput Metrics Dashboard",
        caption: "Real-time metrics visualizer rendering queue depth, worker saturation, and ingestion latency."
      }
    ],
    tags: ["PHP 8.5", "Redis Queues", "PostgreSQL", "Docker"],
    stats: {
      label: "THROUGHPUT",
      value: "12K+ req/s",
      sub: "Sub-5ms Latency",
    },
    overview: [
      "Aegis Core is a high-performance event broker and queue orchestration system engineered for distributed applications handling high-concurrency event ingestion.",
      "It provides resilient at-least-once message delivery, automatic dead-letter queue recovery, and real-time buffer management for data-intensive client workflows."
    ],
    challenges: [
      "Preventing database bottlenecks under sudden traffic spikes and continuous event streaming.",
      "Ensuring idempotent event processing so network retries never create duplicate database records.",
      "Maintaining high throughput while performing strict cryptographic and schema validation on every payload."
    ],
    solutions: [
      "Deployed memory-cached Redis queue clusters with partition keys for parallelized multi-worker execution.",
      "Implemented transactional outbox patterns and unique idempotency hashes across all downstream consumers.",
      "Streamlined payload parsing with zero-copy stream processing and compiled schema validators."
    ],
    stack: [
      { name: "PHP 8.5 & Swoole", description: "High-concurrency async runtime and non-blocking event loop" },
      { name: "Redis", description: "In-memory message queues, rate limiting, and pub/sub channels" },
      { name: "PostgreSQL", description: "Permanent state storage with partition tables for rapid append operations" },
      { name: "Docker", description: "Containerized deployment clusters with horizontal auto-scaling" }
    ]
  }
];
