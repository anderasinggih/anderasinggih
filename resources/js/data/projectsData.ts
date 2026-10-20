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
  url: string;
  liveUrl?: string;
  githubUrl?: string;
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
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      {
        id: "omni-1",
        url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
        title: "Telemetry Operations Console",
        caption: "Single-pane telemetry visualization showing optical route status and packet flow."
      },
      {
        id: "omni-2",
        url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
        title: "Distributed Node Clusters",
        caption: "Multi-datacenter telemetry workers ingesting high-frequency optical signals."
      },
      {
        id: "omni-3",
        url: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1200&q=80",
        title: "SLA Automated Dispatch",
        caption: "Event-driven workflow routing incidents directly to field engineering teams."
      }
    ],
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
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      {
        id: "vault-1",
        url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
        title: "Design Tokens & Composition",
        caption: "Refined minimalist token hierarchy with bespoke typography and dark aesthetics."
      },
      {
        id: "vault-2",
        url: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80",
        title: "Micro-Interaction Suite",
        caption: "Fluid canvas physics and accessible interactive controls tested across browsers."
      },
      {
        id: "vault-3",
        url: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1200&q=80",
        title: "Developer Documentation",
        caption: "Interactive sandboxes and code previews for rapid developer integration."
      }
    ],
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
    coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      {
        id: "net-1",
        url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        title: "B2B Tenant Dashboard",
        caption: "Multi-tenant portal presenting ticket histories and SLA compliance percentages."
      },
      {
        id: "net-2",
        url: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
        title: "Automated Dispatch Gateway",
        caption: "Direct webhook hooks transmitting hourly updates to corporate WhatsApp groups."
      },
      {
        id: "net-3",
        url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        title: "Corporate Audit Engine",
        caption: "One-click export tools generating verified PDF summaries for executive review."
      }
    ],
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
