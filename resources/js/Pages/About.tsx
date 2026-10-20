import { Head } from '@inertiajs/react';
import { PageProps } from '@/types';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { ScrambleText } from '@/Components/ui/scramble-text';

export default function About({ auth }: PageProps) {
  return (
    <>
      <Head title="About — Anderas Singgih" />
      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans pb-20">
        <MinimalNavbar />

        <main className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12 pt-16 pb-20">
          <div className="max-w-4xl">
            <p className="font-sans text-xs uppercase tracking-widest text-white/40 mb-2">
              <ScrambleText text="Profile" revealDuration={800} trigger="mount" />
            </p>
            <h1 className="font-sans text-3xl sm:text-5xl font-normal tracking-tight text-white">
              About <span className="font-script text-3xl sm:text-5xl text-white/80 lowercase">anderas</span> <ScrambleText text="singgih" revealDuration={1000} trigger="both" />
            </h1>
            
            <div className="mt-8 space-y-6 text-sm sm:text-base lg:text-lg text-white/65 font-light leading-relaxed text-justify">
              <p>
                I am a fullstack software developer with a focus on building dependable backends with modern PHP and Laravel, coupled with responsive, interactive frontend experiences built on React and TypeScript.
              </p>
              <p>
                My approach centers around architectural simplicity, performance, <span className="font-script text-2xl text-white/80 lowercase">craft</span>, and clean code. Every system is built to be resilient, maintainable, and straightforward to operate.
              </p>
            </div>

            <div className="mt-16 pt-12 border-t border-white/[0.08]">
              <h2 className="font-sans text-xl sm:text-2xl font-medium text-white mb-8">
                Experience <span className="font-script text-2xl sm:text-3xl text-white/80 lowercase">&</span> milestones
              </h2>
              
              <div className="space-y-6 font-sans">
                <div className="rounded-2xl border border-white/[0.08] bg-[#080808] p-6 sm:p-8 shadow-xl">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-sans text-white/50 mb-2">
                    <span className="font-medium text-white/80">FULLSTACK DEVELOPER</span>
                    <span>2024 — PRESENT</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-normal text-white">Independent & Client Projects</h3>
                  <p className="mt-3 text-xs sm:text-sm text-white/60 font-light text-justify leading-relaxed">
                    Developing fullstack web applications, internal operational tools, automated reporting systems, and custom UI components using Laravel and React.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#080808] p-6 sm:p-8 shadow-xl">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-sans text-white/50 mb-2">
                    <span className="font-medium text-white/80">WEB & SYSTEMS DEVELOPER</span>
                    <span>2022 — 2024</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-normal text-white">Enterprise Systems & Integrations</h3>
                  <p className="mt-3 text-xs sm:text-sm text-white/60 font-light text-justify leading-relaxed">
                    Built operations dashboards, ticket dispatch integrations, SLA monitoring tools, and database schemas for web infrastructure.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-20 pt-10 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
              <div>
                © 2026 ANDERAS SINGGIH. ALL RIGHTS RESERVED.
              </div>
              <div className="tracking-widest uppercase text-[10px] text-white/35">
                UNDER VERACIOUS COMMUNITY
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
