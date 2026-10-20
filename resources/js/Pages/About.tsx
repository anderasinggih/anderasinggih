import { Head } from '@inertiajs/react';
import { PageProps } from '@/types';
import { Cpu } from 'lucide-react';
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
          <span className="font-sans text-xs font-bold text-white">AS</span>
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
  ];

  return (
    <>
      <Head title="About — Anderas Singgih" />
      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans pb-36">
        <MinimalNavbar />

        <main className="mx-auto max-w-5xl px-6 pt-16 pb-16">
          <div className="max-w-3xl">
            <p className="font-sans text-xs uppercase tracking-widest text-white/40 mb-2">
              Profile
            </p>
            <h1 className="font-sans text-3xl sm:text-5xl font-normal tracking-tight text-white">
              About <span className="font-script text-3xl sm:text-5xl text-white/80 lowercase">anderas</span> singgih
            </h1>
            
            <div className="mt-8 space-y-6 text-sm sm:text-base text-white/65 font-light leading-relaxed text-justify">
              <p>
                I am a fullstack software developer with a focus on building dependable backends with modern PHP and Laravel, coupled with responsive, interactive frontend experiences built on React and TypeScript.
              </p>
              <p>
                My approach centers around architectural simplicity, performance, and clean code. Every system is built to be resilient, maintainable, and straightforward to operate.
              </p>
            </div>

            <div className="mt-14 pt-10 border-t border-white/[0.08]">
              <h2 className="font-sans text-xl font-medium text-white mb-6">
                Experience
              </h2>
              
              <div className="space-y-6 font-sans">
                <div className="rounded-2xl border border-white/[0.08] bg-[#080808] p-6 shadow-xl">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-sans text-white/50 mb-1.5">
                    <span className="font-medium text-white/80">FULLSTACK DEVELOPER</span>
                    <span>2024 — PRESENT</span>
                  </div>
                  <h3 className="text-base font-normal text-white">Independent & Client Projects</h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-white/60 font-light text-justify leading-relaxed">
                    Developing fullstack web applications, internal operational tools, automated reporting systems, and custom UI components using Laravel and React.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#080808] p-6 shadow-xl">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-sans text-white/50 mb-1.5">
                    <span className="font-medium text-white/80">WEB & SYSTEMS DEVELOPER</span>
                    <span>2022 — 2024</span>
                  </div>
                  <h3 className="text-base font-normal text-white">Enterprise Systems & Integrations</h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-white/60 font-light text-justify leading-relaxed">
                    Built operations dashboards, ticket dispatch integrations, SLA monitoring tools, and database schemas for web infrastructure.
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
    </>
  );
}
