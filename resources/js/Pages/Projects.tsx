import { Head } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Layers } from 'lucide-react';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { ProjectCard, ProjectData } from '@/Components/ui/project-card';
import { MacOsDock, DockApp, DockTile } from '@/Components/ui/mac-os-dock';

export default function Projects({ auth }: PageProps) {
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

  const dockItems: DockApp[] = [
    {
      id: "home",
      label: "Home",
      href: "/",
      icon: (
        <DockTile>
          <span className="font-sans text-xs font-bold text-white">AS</span>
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
  ];

  return (
    <>
      <Head title="Projects — Anderas Singgih" />
      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans pb-36">
        <MinimalNavbar />

        <main className="mx-auto max-w-5xl px-6 pt-16 pb-16">
          <div className="mb-10">
            <p className="font-sans text-xs uppercase tracking-widest text-white/40 mb-2">
              Portfolio
            </p>
            <h1 className="font-sans text-3xl sm:text-5xl font-normal tracking-tight text-white">
              Selected <span className="font-script text-3xl sm:text-5xl text-white/80 lowercase">projects</span>
            </h1>
            <p className="mt-4 text-sm text-white/60 font-light max-w-2xl leading-relaxed text-justify">
              A curated index of applications, libraries, and systems built with Laravel, React, and modern web architectures.
            </p>
          </div>

          <div className="space-y-8">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </main>

        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
          <MacOsDock items={dockItems} activeIds={["projects"]} />
        </div>
      </div>
    </>
  );
}
