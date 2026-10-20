import { Head } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Terminal, Cpu } from 'lucide-react';
import { BeamsBackground } from '@/Components/ui/beams-background';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { MacOsDock, DockApp, DockTile } from '@/Components/ui/mac-os-dock';

export default function About({ auth }: PageProps) {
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
      id: "about",
      label: "About",
      href: "/about",
      icon: (
        <DockTile>
          <Cpu className="h-5 w-5 text-emerald-400" />
        </DockTile>
      ),
    },
  ];

  return (
    <>
      <Head title="About — Anderas Singgih" />
      <BeamsBackground intensity="subtle">
        <div className="min-h-screen text-[#f4f4f7] font-sans pb-36">
          <MinimalNavbar />

          <main className="mx-auto max-w-5xl px-6 pt-12 pb-16">
            <div className="max-w-3xl">
              <div className="font-mono text-[11px] uppercase tracking-wider text-white/40 mb-2">
                [ DOSSIER // PROFILE ]
              </div>
              <h1 className="font-sans text-3xl sm:text-5xl font-normal tracking-tight text-white">
                About <span className="font-script text-3xl sm:text-5xl text-white/80 lowercase">anderas</span> <span className="font-luxury italic font-medium">singgih</span>
              </h1>
              
              <div className="mt-8 space-y-6 text-sm sm:text-base text-white/65 font-light leading-relaxed text-justify">
                <p>
                  I am a fullstack software developer with a strong focus on building dependable backends with modern PHP & Laravel, coupled with responsive, interactive frontend experiences built on React and TypeScript.
                </p>
                <p>
                  My engineering philosophy centers around architectural simplicity, performance optimization, and refined typography. Every system is built to be resilient, maintainable, and lightning-fast.
                </p>
              </div>

              {/* Timeline / Experience */}
              <div className="mt-14 pt-10 border-t border-white/[0.08]">
                <h2 className="font-sans text-xl font-medium text-white mb-6">
                  Experience & Background
                </h2>
                
                <div className="space-y-6 font-sans">
                  <div className="rounded-xl border border-white/[0.08] bg-[#0d0e14] p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono text-white/50 mb-1">
                      <span>FULLSTACK ENGINEER</span>
                      <span>2024 — PRESENT</span>
                    </div>
                    <h3 className="text-base font-medium text-white">Independent & Client Architectures</h3>
                    <p className="mt-2 text-xs sm:text-sm text-white/60 font-light text-justify">
                      Specialized in fullstack web systems, internal tools, high-volume automated dispatching, and custom UI design systems.
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/[0.08] bg-[#0d0e14] p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono text-white/50 mb-1">
                      <span>SYSTEMS & WEB DEVELOPER</span>
                      <span>2022 — 2024</span>
                    </div>
                    <h3 className="text-base font-medium text-white">Enterprise Infrastructure & Integrations</h3>
                    <p className="mt-2 text-xs sm:text-sm text-white/60 font-light">
                      Built operations dashboards, ticket dispatch integrations, SLA telemetry, and database optimizations for client infrastructure.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </main>

          <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
            <MacOsDock items={dockItems} activeIds={["about"]} />
          </div>
        </div>
      </BeamsBackground>
    </>
  );
}
