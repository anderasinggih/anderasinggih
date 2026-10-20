import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { ScrambleText } from '@/Components/ui/scramble-text';
import { ArrowRight, Terminal, Cpu, Database } from 'lucide-react';

export default function About({ auth }: PageProps) {
  return (
    <>
      <Head title="About — Anderas Singgih" />
      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans selection:bg-white selection:text-black">
        <MinimalNavbar />

        <main className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12 pt-14 pb-20">
          <div className="mx-auto max-w-4xl">
            <div className="text-center sm:text-left mb-8">
              <p className="font-sans text-xs uppercase tracking-widest text-white/40 mb-2">
                <ScrambleText text="Profile Dossier" revealDuration={800} trigger="mount" />
              </p>
              <h1 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white">
                About <span className="font-script text-4xl sm:text-6xl text-white/85 lowercase">anderas</span> <ScrambleText text="singgih" revealDuration={1000} trigger="both" />
              </h1>
            </div>
            
            <div className="space-y-6 text-sm sm:text-base lg:text-lg text-white/65 font-light leading-relaxed text-justify">
              <p>
                I am a fullstack software developer with a focus on building dependable backends with modern PHP and Laravel, coupled with responsive, interactive frontend experiences built on React and TypeScript.
              </p>
              <p>
                My approach centers around architectural simplicity, performance, <span className="font-script text-2xl sm:text-3xl text-white/85 lowercase">craft</span>, and clean code. Every system is built to be resilient, maintainable, and straightforward to operate without unnecessary complexity or bloated dependencies.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-5 shadow-lg">
                <Terminal className="h-5 w-5 text-white/60 mb-3" />
                <h3 className="font-sans text-sm font-medium text-white mb-1">Architecture First</h3>
                <p className="text-xs text-white/50 font-light leading-relaxed text-justify">
                  Systems structured with clean boundaries, domain isolation, and maintainable data contracts.
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-5 shadow-lg">
                <Cpu className="h-5 w-5 text-white/60 mb-3" />
                <h3 className="font-sans text-sm font-medium text-white mb-1">High Performance</h3>
                <p className="text-xs text-white/50 font-light leading-relaxed text-justify">
                  Low-latency queries, asynchronous worker queues, and efficient client bundle delivery.
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-5 shadow-lg">
                <Database className="h-5 w-5 text-white/60 mb-3" />
                <h3 className="font-sans text-sm font-medium text-white mb-1">Data Reliability</h3>
                <p className="text-xs text-white/50 font-light leading-relaxed text-justify">
                  Strict schema constraints, automated migrations, and dependable audit reporting pipelines.
                </p>
              </div>
            </div>

            <div className="mt-16 pt-12 border-t border-white/[0.08]">
              <div className="flex items-baseline justify-between mb-8">
                <h2 className="font-sans text-xl sm:text-2xl font-normal text-white">
                  Experience <span className="font-script text-2xl sm:text-3xl text-white/80 lowercase">&</span> milestones
                </h2>
                <span className="font-mono text-xs text-white/40">2022 — PRESENT</span>
              </div>
              
              <div className="space-y-6 font-sans">
                <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-6 sm:p-8 shadow-xl">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-sans text-white/50 mb-2">
                    <span className="font-medium text-white/80">FULLSTACK SOFTWARE DEVELOPER</span>
                    <span>2024 — PRESENT</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-normal text-white">Independent & Client Engineering</h3>
                  <p className="mt-3 text-xs sm:text-sm text-white/60 font-light text-justify leading-relaxed">
                    Engineering fullstack web applications, internal operational tools, automated reporting systems, and custom UI components using Laravel and React. Developing robust backend APIs and high-precision user interfaces for operational workflows.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-6 sm:p-8 shadow-xl">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-sans text-white/50 mb-2">
                    <span className="font-medium text-white/80">WEB & SYSTEMS DEVELOPER</span>
                    <span>2022 — 2024</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-normal text-white">Enterprise Systems & Integrations</h3>
                  <p className="mt-3 text-xs sm:text-sm text-white/60 font-light text-justify leading-relaxed">
                    Built operations dashboards, ticket dispatch integrations, SLA monitoring tools, and database schemas for web infrastructure. Integrated background automation jobs and messaging webhooks for high-availability reporting.
                  </p>
                </div>
              </div>

              <div className="mt-12 rounded-2xl border border-white/[0.08] bg-[#070707] p-8 text-center shadow-xl">
                <h3 className="font-sans text-lg font-normal text-white">
                  Interested in collaborating or discussing an architecture?
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-white/55 font-light max-w-xl mx-auto text-justify leading-relaxed">
                  Available for fullstack development, backend architectural design, and modern UI engineering.
                </p>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-6 font-sans text-xs font-semibold uppercase tracking-wider text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Start an Engineering Dialogue</span>
                  <ArrowRight className="h-3.5 w-3.5 text-black" />
                </Link>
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
        </main>
      </div>
    </>
  );
}
