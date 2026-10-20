export interface ProjectDetailData {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  year: string;
  client: string;
  role: string;
  url: string;
  liveUrl?: string;
  githubUrl?: string;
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
    url: "https://omni-analytics.internal",
    liveUrl: "#",
    tags: ["Laravel 13", "React", "Inertia.js", "Tailwind CSS", "MySQL"],
    stats: {
      label: "ARCHITECTURE",
      value: "Modular",
      sub: "REST API",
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
    client: "Open Source / Internal Studio",
    role: "UI & Frontend Architect",
    url: "https://vault-components.anderas.id",
    liveUrl: "#",
    tags: ["React 18", "TypeScript", "Tailwind CSS"],
    stats: {
      label: "COMPONENTS",
      value: "20+ Sets",
      sub: "Reusable",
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
    client: "Enterprise Services",
    role: "Fullstack Developer",
    url: "https://portal-b2b.client.co.id",
    liveUrl: "#",
    tags: ["PHP 8.5", "Laravel Breeze", "MySQL", "REST API"],
    stats: {
      label: "INTEGRATION",
      value: "Full Stack",
      sub: "Laravel & MySQL",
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
  }
];
