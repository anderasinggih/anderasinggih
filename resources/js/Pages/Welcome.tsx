import { Head } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useState } from 'react';
import { 
  ArrowUpRight, 
  Terminal, 
  Layers, 
  Cpu, 
  Sparkles, 
  Mail, 
  ExternalLink,
  Code2,
  Database,
  Server,
  Workflow,
  CheckCircle2,
  Copy,
  Check
} from 'lucide-react';
import { MacOsDock, DockApp, DockTile } from '@/Components/ui/mac-os-dock';
import { MockBrowserWindow } from '@/Components/ui/mock-browser-window';
import { MouseTrailCta } from '@/Components/ui/mouse-trail-cta';

function GithubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}


export default function Welcome({
  auth,
}: PageProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("anderasinggih@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  // Dock items
  const dockItems: DockApp[] = [
    {
      id: "hero",
      label: "Overview",
      href: "#hero",
      icon: (
        <DockTile>
          <Terminal className="h-5 w-5 text-white/90" />
        </DockTile>
      ),
    },
    {
      id: "projects",
      label: "Selected Works",
      href: "#projects",
      icon: (
        <DockTile>
          <Layers className="h-5 w-5 text-sky-400" />
        </DockTile>
      ),
    },
    {
      id: "stack",
      label: "Capabilities",
      href: "#stack",
      icon: (
        <DockTile>
          <Cpu className="h-5 w-5 text-emerald-400" />
        </DockTile>
      ),
    },
    {
      id: "contact",
      label: "Contact",
      href: "#contact",
      icon: (
        <DockTile>
          <Mail className="h-5 w-5 text-amber-400" />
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
      <Head title="Anderas Singgih — Fullstack Engineer & Systems Developer" />

      {/* Main Container */}
      <div className="relative min-h-screen bg-[#08090d] text-[#f4f4f7] selection:bg-white selection:text-black font-sans pb-36">
        
        {/* Subtle grid background */}
        <div 
          className="pointer-events-none fixed inset-0 z-0 opacity-[0.035]"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Top Minimal Navigation Bar */}
        <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#08090d]/80 backdrop-blur-md">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
            
            {/* Identity / Monogram */}
            <div className="flex items-center gap-3">
              <span className="font-sans text-sm font-bold tracking-tight text-white">
                AS<span className="text-white/40 font-mono">.2026</span>
              </span>
              <span className="hidden sm:inline-block h-3 w-px bg-white/20" />
              <span className="hidden sm:inline-block font-mono text-[11px] text-white/50 tracking-wider">
                ANDINI ERASINGGIH
              </span>
            </div>

            {/* Live Status Pill */}
            <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-1 font-mono text-[11px] text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>AVAILABLE FOR WORK</span>
            </div>

            {/* Right Meta Info */}
            <div className="flex items-center gap-4 text-xs font-mono text-white/60">
              <span className="hidden md:inline-block">JAKARTA / GMT+7</span>
              <a 
                href="#contact" 
                className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-white/80 transition-colors hover:border-white/30 hover:text-white"
              >
                CONNECT
              </a>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section id="hero" className="relative z-10 mx-auto max-w-6xl px-6 pt-20 pb-16">
          <div className="max-w-3xl">
            {/* Archival metadata tag */}
            <div className="mb-6 inline-flex items-center gap-2 rounded border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-white/50">
              <span>[ INDEX // 01 ]</span>
              <span>·</span>
              <span>FULLSTACK SYSTEMS & DIGITAL CRAFT</span>
            </div>

            {/* Headline with Arial base + subtle Luxury Font accent */}
            <h1 className="font-sans text-4xl sm:text-6xl font-normal leading-[1.08] tracking-tight text-white">
              Engineering <span className="font-luxury italic font-medium text-white/95">high-precision</span> software & contemporary web products.
            </h1>

            {/* Lead description */}
            <p className="mt-6 font-sans text-base sm:text-lg leading-relaxed text-white/60 max-w-2xl font-light">
              Hi, I'm <strong className="font-normal text-white">Anderas Singgih</strong>. I build scalable fullstack architectures, interactive frontend applications, and clean interfaces with high attention to performance and craft.
            </p>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <MouseTrailCta 
                label="Let's build together" 
                href="#contact"
              />
              <a
                href="#projects"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-6 font-sans text-xs font-semibold uppercase tracking-wider text-white/80 transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
              >
                <span>View Archive</span>
                <span className="font-mono text-white/40">↓</span>
              </a>
            </div>
          </div>

          {/* KPI Strip / Key Metrics Row */}
          <div className="mt-20 grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-b border-white/[0.06] py-6 font-sans">
            <div className="p-2">
              <div className="font-mono text-[11px] uppercase tracking-wider text-white/40">
                PROVEN EXPERTISE
              </div>
              <div className="mt-1 font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Full-Stack
              </div>
              <div className="mt-0.5 text-xs text-white/50">
                PHP · Laravel · React · TS
              </div>
            </div>

            <div className="p-2 border-l border-white/[0.06]">
              <div className="font-mono text-[11px] uppercase tracking-wider text-white/40">
                SYSTEM ARCHITECTURE
              </div>
              <div className="mt-1 font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Scalable
              </div>
              <div className="mt-0.5 text-xs text-white/50">
                REST API · DB Schema · Auth
              </div>
            </div>

            <div className="p-2 border-t sm:border-t-0 sm:border-l border-white/[0.06]">
              <div className="font-mono text-[11px] uppercase tracking-wider text-white/40">
                DEPLOYMENT READY
              </div>
              <div className="mt-1 font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Optimized
              </div>
              <div className="mt-0.5 text-xs text-white/50">
                cPanel · VPS · Cloud Native
              </div>
            </div>

            <div className="p-2 border-t sm:border-t-0 sm:border-l border-white/[0.06]">
              <div className="font-mono text-[11px] uppercase tracking-wider text-white/40">
                INTERFACES
              </div>
              <div className="mt-1 font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Ultra-Clean
              </div>
              <div className="mt-0.5 text-xs text-white/50">
                Tailwind · Motion · Micro-delight
              </div>
            </div>
          </div>
        </section>

        {/* Selected Works Section */}
        <section id="projects" className="relative z-10 mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-white/40 mb-1">
                [ 02 // SELECTED WORKS ]
              </div>
              <h2 className="font-sans text-3xl font-normal tracking-tight text-white">
                Curated <span className="font-luxury italic font-medium">projects</span> & releases
              </h2>
            </div>
            <p className="font-mono text-xs text-white/50">
              EXPLORE ACTIVE BUILDS AND ARCHITECTURAL CASE STUDIES
            </p>
          </div>

          {/* Project Showcases */}
          <div className="space-y-12">
            
            {/* Project 1 */}
            <MockBrowserWindow
              url="https://omni-analytics.internal"
              title="OmniPulse — Cloud Infrastructure & Metrics Telemetry"
              tags={["Laravel 13", "React", "Inertia.js", "Tailwind CSS", "MySQL"]}
              liveUrl="#"
            >
              <div className="p-6 sm:p-8">
                <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
                  <div className="max-w-md">
                    <span className="inline-block rounded-full border border-sky-500/20 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] text-sky-400 mb-3">
                      ENTERPRISE MONITORING
                    </span>
                    <h3 className="font-sans text-xl font-medium text-white">
                      Real-time Network Telemetry & Incident Dispatch
                    </h3>
                    <p className="mt-2 text-sm text-white/60 leading-relaxed font-light">
                      Engineered a real-time event pipeline for network performance monitoring, automated ticket escalation, and system health status tracking.
                    </p>
                  </div>

                  {/* UI Preview Card */}
                  <div className="w-full md:w-80 rounded-xl border border-white/[0.08] bg-[#12131b] p-4 shadow-xl">
                    <div className="flex items-center justify-between text-xs font-mono text-white/50 pb-2 border-b border-white/[0.06]">
                      <span>NODE LATENCY</span>
                      <span className="text-emerald-400">12ms · HEALTHY</span>
                    </div>
                    <div className="mt-3 flex items-baseline justify-between">
                      <span className="font-sans text-2xl font-bold text-white">99.98%</span>
                      <span className="font-mono text-xs text-emerald-400">+0.12% MoM</span>
                    </div>
                    {/* Simulated mini chart bars */}
                    <div className="mt-3 flex items-end gap-1 h-8">
                      {[40, 65, 55, 80, 70, 90, 85, 95, 100, 92, 88, 96].map((val, i) => (
                        <div 
                          key={i} 
                          className="flex-1 rounded-t-sm bg-white/20 hover:bg-emerald-400 transition-colors"
                          style={{ height: `${val}%` }} 
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </MockBrowserWindow>

            {/* Project 2 */}
            <MockBrowserWindow
              url="https://vault-components.anderas.id"
              title="VaultUI Studio — High-fidelity Fintech & Trading Component Kit"
              tags={["React 18", "TypeScript", "Motion", "Tailwind"]}
              liveUrl="#"
            >
              <div className="p-6 sm:p-8">
                <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
                  <div className="max-w-md">
                    <span className="inline-block rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-400 mb-3">
                      DESIGN SYSTEM & UI VAULT
                    </span>
                    <h3 className="font-sans text-xl font-medium text-white">
                      Precision UI Components & Interactive Micro-animations
                    </h3>
                    <p className="mt-2 text-sm text-white/60 leading-relaxed font-light">
                      A specialized collection of studio-grade interactive controls, canvas animations, and responsive layouts designed for high-end web applications.
                    </p>
                  </div>

                  {/* UI Preview Card */}
                  <div className="w-full md:w-80 rounded-xl border border-white/[0.08] bg-[#12131b] p-4 shadow-xl">
                    <div className="flex items-center justify-between text-xs font-mono text-white/50 pb-2 border-b border-white/[0.06]">
                      <span>TOKEN ACCENT</span>
                      <span className="font-mono text-white/70">#08090D · DARK</span>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="h-9 flex-1 rounded-lg border border-white/10 bg-white/[0.06] flex items-center justify-center font-mono text-xs text-white/80">
                        Buttons
                      </div>
                      <div className="h-9 flex-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center font-mono text-xs text-emerald-400">
                        Charts
                      </div>
                      <div className="h-9 flex-1 rounded-lg border border-white/10 bg-white/[0.06] flex items-center justify-center font-mono text-xs text-white/80">
                        Docks
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </MockBrowserWindow>

            {/* Project 3 */}
            <MockBrowserWindow
              url="https://portal-b2b.client.co.id"
              title="NetPortal B2B — Corporate Management & Trouble Ticket Automation"
              tags={["PHP 8.5", "Laravel Breeze", "MySQL", "REST API"]}
              liveUrl="#"
            >
              <div className="p-6 sm:p-8">
                <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
                  <div className="max-w-md">
                    <span className="inline-block rounded-full border border-purple-500/20 bg-purple-500/10 px-2.5 py-0.5 font-mono text-[10px] text-purple-400 mb-3">
                      ENTERPRISE PORTAL
                    </span>
                    <h3 className="font-sans text-xl font-medium text-white">
                      Automated SLA Auditing & Multi-tenant Dispatch
                    </h3>
                    <p className="mt-2 text-sm text-white/60 leading-relaxed font-light">
                      Built for high-volume enterprise operations: automated report generation, WhatsApp and email hooks, multi-role access control, and SLA calculations.
                    </p>
                  </div>

                  {/* UI Preview Card */}
                  <div className="w-full md:w-80 rounded-xl border border-white/[0.08] bg-[#12131b] p-4 shadow-xl">
                    <div className="flex items-center justify-between text-xs font-mono text-white/50 pb-2 border-b border-white/[0.06]">
                      <span>DISPATCH STATUS</span>
                      <span className="text-emerald-400">SYNCED</span>
                    </div>
                    <div className="mt-3 space-y-2">
                      <div className="flex items-center justify-between text-xs text-white/70">
                        <span>Incident Tickets</span>
                        <span className="font-mono text-white">100% Processed</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
                        <div className="h-full bg-white/80 rounded-full w-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </MockBrowserWindow>

          </div>
        </section>

        {/* Capabilities & Tech Stack Section */}
        <section id="stack" className="relative z-10 mx-auto max-w-6xl px-6 py-16 border-t border-white/[0.06]">
          <div className="mb-10">
            <div className="font-mono text-[11px] uppercase tracking-wider text-white/40 mb-1">
              [ 03 // TECHNICAL CAPABILITIES ]
            </div>
            <h2 className="font-sans text-3xl font-normal tracking-tight text-white">
              Core <span className="font-luxury italic font-medium">technologies</span> & architectural disciplines
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Backend Column */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#0d0e14] p-6 transition-colors hover:border-white/[0.15]">
              <div className="flex items-center gap-2.5 text-white mb-4">
                <Server className="h-5 w-5 text-sky-400" />
                <h3 className="font-sans font-semibold text-base">Backend & Systems</h3>
              </div>
              <p className="text-xs text-white/60 leading-relaxed font-light mb-6">
                Clean, robust business logic with strict typing, secure authentications, and relational database designs.
              </p>
              <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                {["PHP 8.5", "Laravel 13", "RESTful APIs", "MySQL", "PostgreSQL", "Queue Workers", "Eloquent ORM"].map((item) => (
                  <span key={item} className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-white/80">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Frontend Column */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#0d0e14] p-6 transition-colors hover:border-white/[0.15]">
              <div className="flex items-center gap-2.5 text-white mb-4">
                <Code2 className="h-5 w-5 text-emerald-400" />
                <h3 className="font-sans font-semibold text-base">Frontend & Interaction</h3>
              </div>
              <p className="text-xs text-white/60 leading-relaxed font-light mb-6">
                Single-page apps, responsive interfaces, micro-interactions, and accessible UI with zero unnecessary bloat.
              </p>
              <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                {["React 18", "TypeScript", "Inertia.js", "Tailwind CSS", "Motion / Animations", "Vite", "Next.js"].map((item) => (
                  <span key={item} className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-white/80">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Tooling & Hosting */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#0d0e14] p-6 transition-colors hover:border-white/[0.15]">
              <div className="flex items-center gap-2.5 text-white mb-4">
                <Workflow className="h-5 w-5 text-amber-400" />
                <h3 className="font-sans font-semibold text-base">Hosting & Operations</h3>
              </div>
              <p className="text-xs text-white/60 leading-relaxed font-light mb-6">
                Deployment setups across shared hosting cPanel environments, Linux servers, and Git-driven deployment pipelines.
              </p>
              <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                {["cPanel / Shared Hosting", "Apache / Nginx", "Git / GitHub Actions", "Composer", "npm / Vite Bundling", "Linux CLI"].map((item) => (
                  <span key={item} className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-white/80">
                    {item}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="relative z-10 mx-auto max-w-6xl px-6 py-20 border-t border-white/[0.06]">
          <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-b from-[#111219] to-[#0a0b10] p-8 sm:p-14 text-center max-w-3xl mx-auto shadow-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              [ 04 // GET IN TOUCH ]
            </span>
            <h2 className="mt-3 font-sans text-3xl sm:text-5xl font-normal tracking-tight text-white">
              Ready to start a <span className="font-luxury italic font-medium">conversation?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm sm:text-base text-white/60 font-light leading-relaxed">
              Available for fullstack development, freelance contracts, or engineering collaborations. Feel free to reach out directly.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-8 font-sans text-xs font-semibold uppercase tracking-wider text-black shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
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
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-6 font-sans text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-white/30 hover:bg-white/[0.08]"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-white/50" />
              </a>
            </div>
          </div>

          {/* Footer credits */}
          <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-white/40 border-t border-white/[0.04] pt-6">
            <div>
              © 2026 ANDERAS SINGGIH. ALL RIGHTS RESERVED.
            </div>
            <div className="flex items-center gap-4">
              <span>LARAVEL 13</span>
              <span>·</span>
              <span>REACT 18</span>
              <span>·</span>
              <span>ARIAL TYPOGRAPHY</span>
            </div>
          </div>
        </section>

        {/* Floating macOS Dock at Bottom Center */}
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
