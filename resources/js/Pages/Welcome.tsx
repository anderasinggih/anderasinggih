import { Head } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useState } from 'react';
import { 
  ArrowUpRight, 
  Terminal, 
  Layers, 
  Cpu, 
  Mail, 
  Code2, 
  Server, 
  Workflow, 
  Copy, 
  Check 
} from 'lucide-react';

import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { MacOsDock, DockApp, DockTile } from '@/Components/ui/mac-os-dock';
import { MouseTrailCta } from '@/Components/ui/mouse-trail-cta';
import { KpiStrip, KpiMetric } from '@/Components/ui/kpi-strip';
import { ProjectCard, ProjectData } from '@/Components/ui/project-card';
import { CapabilityCard, CapabilityData } from '@/Components/ui/capability-card';

function GithubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export default function Welcome({ auth }: PageProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("anderasinggih@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const metrics: KpiMetric[] = [
    {
      tag: "CORE TECH",
      value: "PHP & TS",
      change: "Modern Stack",
      isPositive: true,
      label: "Laravel, React, Inertia.js",
    },
    {
      tag: "DATABASES",
      value: "SQL",
      change: "Relational",
      isPositive: true,
      label: "MySQL, PostgreSQL & Schema Design",
    },
    {
      tag: "ENGINEERING",
      value: "Fullstack",
      change: "End-to-End",
      isPositive: true,
      label: "APIs, Frontend & Clean Architecture",
    },
    {
      tag: "DEPLOYMENT",
      value: "Production",
      change: "Multi-Platform",
      isPositive: true,
      label: "Shared Hosting, VPS & Linux",
    },
  ];

  const projects: ProjectData[] = [
    {
      id: "omnipulse",
      category: "TELEMETRY & MONITORING",
      title: "OmniPulse — Cloud Infrastructure Telemetry",
      description:
        "Incident management and real-time network telemetry system. Provides proactive fault detection, SLA tracking, and ticket escalation workflows for distributed operations.",
      url: "https://omni-analytics.internal",
      tags: ["Laravel 13", "React", "Inertia.js", "Tailwind CSS", "MySQL"],
      liveUrl: "#",
      stats: {
        label: "ARCHITECTURE",
        value: "Modular",
        sub: "REST API",
      },
      metricsSnippet: (
        <div className="mt-3 flex items-end gap-1 h-7">
          {[45, 60, 52, 80, 72, 88, 78, 92, 100, 90, 85, 96].map((val, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm bg-white/20 hover:bg-white/40 transition-colors"
              style={{ height: `${val}%` }}
            />
          ))}
        </div>
      ),
    },
    {
      id: "vaultui",
      category: "DESIGN SYSTEM",
      title: "VaultUI Studio — Precision Component Suite",
      description:
        "A collection of studio-grade interactive controls, canvas animations, and responsive layouts designed for web applications and developer tools.",
      url: "https://vault-components.anderas.id",
      tags: ["React 18", "TypeScript", "Tailwind CSS"],
      liveUrl: "#",
      stats: {
        label: "COMPONENTS",
        value: "20+ Sets",
        sub: "Reusable",
      },
      metricsSnippet: (
        <div className="mt-3 flex items-center gap-1.5 font-sans text-[10px]">
          <span className="flex-1 rounded bg-white/[0.06] py-1 text-center text-white/70">
            Dock
          </span>
          <span className="flex-1 rounded bg-white/[0.08] py-1 text-center text-white/90">
            Navigation
          </span>
          <span className="flex-1 rounded bg-white/[0.06] py-1 text-center text-white/70">
            Browser
          </span>
        </div>
      ),
    },
    {
      id: "netportal",
      category: "ENTERPRISE PORTAL",
      title: "NetPortal B2B — Corporate Dispatch & SLA",
      description:
        "Operations portal with automated SLA calculations, WhatsApp notification hooks, role-based security, and periodic report generation.",
      url: "https://portal-b2b.client.co.id",
      tags: ["PHP 8.5", "Laravel Breeze", "MySQL", "REST API"],
      liveUrl: "#",
      stats: {
        label: "INTEGRATION",
        value: "Full Stack",
        sub: "Laravel & MySQL",
      },
      metricsSnippet: (
        <div className="mt-3">
          <div className="h-1.5 w-full bg-white/[0.08] rounded-full overflow-hidden">
            <div className="h-full bg-white/60 rounded-full w-full" />
          </div>
        </div>
      ),
    },
  ];

  const capabilities: CapabilityData[] = [
    {
      title: "Backend & Systems",
      description:
        "Clean, robust business logic with strict typing, secure authentications, and relational database designs.",
      icon: <Server className="h-4 w-4 text-white/80" />,
      tags: ["PHP 8.5", "Laravel 13", "RESTful APIs", "MySQL", "PostgreSQL", "Queue Workers"],
    },
    {
      title: "Frontend & Interaction",
      description:
        "Single-page apps, responsive interfaces, micro-interactions, and accessible UI with zero unnecessary bloat.",
      icon: <Code2 className="h-4 w-4 text-white/80" />,
      tags: ["React 18", "TypeScript", "Inertia.js", "Tailwind CSS", "Vite"],
    },
    {
      title: "Hosting & Operations",
      description:
        "Deployment setups across shared hosting cPanel environments, Linux servers, and Git-driven deployment pipelines.",
      icon: <Workflow className="h-4 w-4 text-white/80" />,
      tags: ["cPanel / Shared Hosting", "Apache / Nginx", "Git", "Composer", "npm / Vite"],
    },
  ];

  const dockItems: DockApp[] = [
    {
      id: "hero",
      label: "Overview",
      href: "/",
      icon: (
        <DockTile>
          <Terminal className="h-5 w-5 text-white/90" />
        </DockTile>
      ),
    },
    {
      id: "projects",
      label: "Projects",
      href: "/projects",
      icon: (
        <DockTile>
          <Layers className="h-5 w-5 text-white/80" />
        </DockTile>
      ),
    },
    {
      id: "about",
      label: "About",
      href: "/about",
      icon: (
        <DockTile>
          <Cpu className="h-5 w-5 text-white/80" />
        </DockTile>
      ),
    },
    {
      id: "contact",
      label: "Contact",
      href: "/contact",
      icon: (
        <DockTile>
          <Mail className="h-5 w-5 text-white/80" />
        </DockTile>
      ),
    },
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/anderasinggih",
      external: true,
      icon: (
        <DockTile>
          <GithubIcon className="h-5 w-5 text-white/90" />
        </DockTile>
      ),
    },
  ];

  return (
    <>
      <Head title="Anderas Singgih — Fullstack Engineer" />

      <div className="relative min-h-screen bg-black text-[#f4f4f7] selection:bg-white selection:text-black font-sans pb-36">
        <MinimalNavbar />

        <section id="hero" className="mx-auto max-w-5xl px-6 pt-16 pb-12">
          <div className="max-w-3xl">
            <p className="mb-4 font-sans text-xs uppercase tracking-widest text-white/50">
              Fullstack Software Engineer
            </p>

            <h1 className="font-sans text-4xl sm:text-6xl font-normal leading-[1.1] tracking-tight text-white">
              Building robust web applications <span className="font-script text-3xl sm:text-5xl text-white/80 lowercase">&</span> maintainable systems.
            </h1>

            <p className="mt-6 font-sans text-sm sm:text-base leading-relaxed text-white/60 max-w-2xl font-light text-justify">
              Hi, I'm <strong className="font-normal text-white">Anderas Singgih</strong>. I build scalable fullstack architectures, interactive frontend applications, and clean interfaces with high attention to performance, maintainability, and code quality.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MouseTrailCta 
                label="Get in touch" 
                href="/contact"
              />
              <a
                href="/projects"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-6 font-sans text-xs font-semibold uppercase tracking-wider text-white/80 transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
              >
                <span>View Projects</span>
                <span className="font-sans text-white/40">→</span>
              </a>
            </div>
          </div>

          <div className="mt-14">
            <KpiStrip metrics={metrics} />
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-5xl px-6 py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <p className="font-sans text-xs uppercase tracking-widest text-white/40 mb-1">
                Portfolio
              </p>
              <h2 className="font-sans text-2xl sm:text-3xl font-normal tracking-tight text-white">
                Selected <span className="font-script text-2xl sm:text-3xl text-white/80 lowercase">projects</span>
              </h2>
            </div>
            <p className="font-sans text-xs text-white/45">
              Production web applications and tools
            </p>
          </div>

          <div className="space-y-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        <section id="stack" className="mx-auto max-w-5xl px-6 py-14 border-t border-white/[0.06]">
          <div className="mb-8">
            <p className="font-sans text-xs uppercase tracking-widest text-white/40 mb-1">
              Skills
            </p>
            <h2 className="font-sans text-2xl sm:text-3xl font-normal tracking-tight text-white">
              Core <span className="font-script text-2xl sm:text-3xl text-white/80 lowercase">technologies</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {capabilities.map((cap, idx) => (
              <CapabilityCard key={idx} data={cap} />
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-5xl px-6 py-16 border-t border-white/[0.06]">
          <div className="rounded-[24px] border border-white/[0.08] bg-[#080808] p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-2xl">
            <p className="font-sans text-xs uppercase tracking-widest text-white/50">
              Contact
            </p>
            <h2 className="mt-3 font-sans text-2xl sm:text-4xl font-normal tracking-tight text-white">
              Let's start a <span className="font-script text-3xl sm:text-5xl text-white/80 lowercase">conversation</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-xs sm:text-sm text-white/60 font-light leading-relaxed text-justify">
              Available for fullstack web development, backend engineering, and client projects. Feel free to reach out directly via email.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-7 font-sans text-xs font-semibold uppercase tracking-wider text-black shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span>Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-black/70" />
                    <span>anderasinggih@gmail.com</span>
                  </>
                )}
              </button>

              <a
                href="https://github.com/anderasinggih"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-6 font-sans text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-white/30 hover:bg-white/[0.08]"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-white/50" />
              </a>
            </div>
          </div>

          <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-[11px] text-white/40 border-t border-white/[0.04] pt-6">
            <div>
              © 2026 ANDERAS SINGGIH. ALL RIGHTS RESERVED.
            </div>
            <div className="flex items-center gap-4">
              <span>LARAVEL 13</span>
              <span>·</span>
              <span>REACT 18</span>
              <span>·</span>
              <span>ARIAL & PINYON SCRIPT</span>
            </div>
          </div>
        </section>

        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
          <MacOsDock 
            items={dockItems}
            activeIds={["hero"]}
          />
        </div>
      </div>
    </>
  );
}
