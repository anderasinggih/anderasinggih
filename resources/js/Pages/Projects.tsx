import { Head } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Layers } from 'lucide-react';
import { BeamsBackground } from '@/Components/ui/beams-background';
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
        "High-performance incident management and real-time network telemetry system. Provides proactive fault detection, SLA tracking, and ticket escalation workflows.",
      url: "https://omni-analytics.internal",
      tags: ["Laravel 13", "React", "Inertia.js", "Tailwind CSS", "MySQL"],
      liveUrl: "#",
      stats: {
        label: "NODE LATENCY",
        value: "14ms",
        sub: "+0.15% MoM",
      },
      metricsSnippet: (
        <div className="mt-3 flex items-end gap-1 h-7">
          {[45, 60, 52, 80, 72, 88, 78, 92, 100, 90, 85, 96].map((val, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm bg-white/20 hover:bg-emerald-400 transition-colors"
              style={{ height: `${val}%` }}
            />
          ))}
        </div>
      ),
    },
    {
      id: "vaultui",
      category: "DESIGN SYSTEM & INTERACTIVE UI",
      title: "VaultUI Studio — Precision Component Suite",
      description:
        "A collection of studio-grade interactive controls, canvas animations, and responsive layouts designed for high-end web applications and developer tools.",
      url: "https://vault-components.anderas.id",
      tags: ["React 18", "TypeScript", "Motion", "Tailwind CSS"],
      liveUrl: "#",
      stats: {
        label: "DESIGN SYSTEM",
        value: "60fps",
        sub: "Zero Jank",
      },
      metricsSnippet: (
        <div className="mt-3 flex items-center gap-1.5 font-mono text-[10px]">
          <span className="flex-1 rounded bg-white/[0.06] py-1 text-center text-white/70">
            Dock
          </span>
          <span className="flex-1 rounded bg-emerald-500/10 py-1 text-center text-emerald-400">
            Beams
          </span>
          <span className="flex-1 rounded bg-white/[0.06] py-1 text-center text-white/70">
            Browser
          </span>
        </div>
      ),
    },
    {
      id: "netportal",
      category: "ENTERPRISE AUTOMATION",
      title: "NetPortal B2B — Corporate Dispatch & SLA",
      description:
        "Multi-tenant corporate operations portal with automated SLA calculations, WhatsApp notification hooks, role-based security, and report generation.",
      url: "https://portal-b2b.client.co.id",
      tags: ["PHP 8.5", "Laravel Breeze", "MySQL", "REST API"],
      liveUrl: "#",
      stats: {
        label: "AUTOMATION",
        value: "100%",
        sub: "Automated",
      },
      metricsSnippet: (
        <div className="mt-3">
          <div className="h-1.5 w-full bg-white/[0.08] rounded-full overflow-hidden">
            <div className="h-full bg-emerald-400 rounded-full w-full" />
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
          <span className="font-mono text-xs font-bold text-white">AS</span>
        </DockTile>
      ),
    },
    {
      id: "projects",
      label: "Projects",
      href: "/projects",
      icon: (
        <DockTile>
          <Layers className="h-5 w-5 text-sky-400" />
        </DockTile>
      ),
    },
  ];

  return (
    <>
      <Head title="Projects Archive — Anderas Singgih" />
      <BeamsBackground intensity="subtle">
        <div className="min-h-screen text-[#f4f4f7] font-sans pb-36">
          <MinimalNavbar />

          <main className="mx-auto max-w-5xl px-6 pt-12 pb-16">
            <div className="mb-10">
              <div className="font-mono text-[11px] uppercase tracking-wider text-white/40 mb-2">
                [ ARCHIVE // WORKS ]
              </div>
              <h1 className="font-sans text-3xl sm:text-5xl font-normal tracking-tight text-white">
                Selected <span className="font-luxury italic font-medium">projects</span> <span className="font-script text-3xl sm:text-4xl text-white/70 lowercase">&</span> engineering cases
              </h1>
              <p className="mt-4 text-sm text-white/60 font-light max-w-2xl leading-relaxed">
                A chronological index of applications, libraries, and systems built with Laravel, React, and modern web architectures.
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
      </BeamsBackground>
    </>
  );
}
