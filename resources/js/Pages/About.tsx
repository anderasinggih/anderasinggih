import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { Footer } from '@/Components/ui/footer';
import { ScrambleText } from '@/Components/ui/scramble-text';
import { ArrowRight, Terminal, Cpu, Database, CheckCircle2 } from 'lucide-react';

export default function About({ auth }: PageProps) {
  return (
    <>
      <Head title="About — Anderas Singgih" />
      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans selection:bg-white selection:text-black">
        <MinimalNavbar />

        <main className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12 pt-14 pb-20">
          <div className="mb-12 border-b border-white/[0.08] pb-10">
            <p className="font-sans text-xs uppercase tracking-widest text-white/40 mb-2">
              <ScrambleText text="Profile Dossier" revealDuration={800} trigger="mount" />
            </p>
            <h1 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white">
              About <span className="font-script text-4xl sm:text-6xl text-white/85 lowercase">anderas</span> <ScrambleText text="singgih" revealDuration={1000} trigger="both" />
            </h1>
            <p className="mt-4 font-sans text-base sm:text-lg text-white/60 font-light max-w-3xl leading-relaxed text-justify">
              Fullstack software developer with a focus on building dependable backends with modern PHP and Laravel, coupled with responsive, interactive frontend experiences built on React and TypeScript.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-5 space-y-8">
              <div className="rounded-2xl border border-white/[0.08] bg-[#070707] overflow-hidden shadow-xl">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#040404]">
                  <img
                    src="/images/anderas-portrait.jpg"
                    alt="Anderas Singgih"
                    className="h-full w-full object-cover grayscale contrast-105 transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-white/50 font-sans">
                        Fullstack Software Developer
                      </div>
                      <div className="font-sans text-base font-normal text-white">
                        Anderas Singgih
                      </div>
                    </div>
                    <span className="rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/60 font-sans backdrop-blur-md">
                      Indonesia
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-7 sm:p-8 shadow-xl">
                <div className="text-xs uppercase tracking-widest text-white/40 mb-4 font-sans">
                  Engineering Philosophy
                </div>
                <div className="space-y-4 text-sm text-white/65 font-light leading-relaxed text-justify">
                  <p>
                    My approach centers around architectural simplicity, performance, <span className="font-script text-2xl text-white/85 lowercase">craft</span>, and clean code. Every system is built to be resilient, maintainable, and straightforward to operate without unnecessary complexity or bloated dependencies.
                  </p>
                  <p>
                    I prioritize maintainable code structures with strict separation of concerns, ensuring client applications remain agile, testable, and reliable under real-world operational loads.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-xl border border-white/[0.06] bg-[#070707] p-5 shadow-lg flex items-start gap-4">
                  <div className="rounded-full bg-white/[0.06] p-2 shrink-0">
                    <Terminal className="h-4 w-4 text-white/80" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-medium text-white mb-1">Architecture First</h3>
                    <p className="text-xs text-white/55 font-light leading-relaxed text-justify">
                      Systems structured with clean boundaries, domain isolation, and maintainable data contracts.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-[#070707] p-5 shadow-lg flex items-start gap-4">
                  <div className="rounded-full bg-white/[0.06] p-2 shrink-0">
                    <Cpu className="h-4 w-4 text-white/80" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-medium text-white mb-1">High Performance</h3>
                    <p className="text-xs text-white/55 font-light leading-relaxed text-justify">
                      Low-latency queries, asynchronous worker queues, and efficient client bundle delivery.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-[#070707] p-5 shadow-lg flex items-start gap-4">
                  <div className="rounded-full bg-white/[0.06] p-2 shrink-0">
                    <Database className="h-4 w-4 text-white/80" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-medium text-white mb-1">Data Reliability</h3>
                    <p className="text-xs text-white/55 font-light leading-relaxed text-justify">
                      Strict schema constraints, automated migrations, and dependable audit reporting pipelines.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-7 shadow-xl">
                <h3 className="font-sans text-base font-normal text-white">
                  Available for Select Engagements
                </h3>
                <p className="mt-2 text-xs text-white/50 font-light leading-relaxed text-justify">
                  Open for technical architecture consultations, fullstack client web systems, and custom operational tools.
                </p>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-5 font-sans text-xs font-semibold uppercase tracking-wider text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Start an Engineering Dialogue</span>
                  <ArrowRight className="h-3.5 w-3.5 text-black" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div className="flex items-baseline justify-between pb-3 border-b border-white/[0.06]">
                <h2 className="font-sans text-xl sm:text-2xl font-normal text-white">
                  Experience <span className="font-script text-2xl sm:text-3xl text-white/80 lowercase">&</span> milestones
                </h2>
                <span className="font-sans text-xs text-white/40">2022 — PRESENT</span>
              </div>

              <div className="space-y-6 font-sans">
                <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-7 sm:p-8 shadow-xl">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-sans text-white/50 mb-3">
                    <span className="font-medium text-white/90">FULLSTACK SOFTWARE DEVELOPER</span>
                    <span className="font-sans text-[11px] text-white/40">2024 — PRESENT</span>
                  </div>
                  <h3 className="text-lg font-normal text-white">Independent & Client Engineering</h3>
                  <p className="mt-3 text-xs sm:text-sm text-white/60 font-light text-justify leading-relaxed">
                    Engineering fullstack web applications, internal operational tools, automated reporting systems, and custom UI components using Laravel and React. Developing robust backend APIs and high-precision user interfaces for operational workflows.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {["Laravel 13", "React 18", "Inertia.js", "TypeScript", "Tailwind CSS", "MySQL"].map((tag) => (
                      <span key={tag} className="rounded border border-white/[0.06] bg-white/[0.02] px-2.5 py-1 text-[11px] text-white/60 font-sans">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-7 sm:p-8 shadow-xl">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-sans text-white/50 mb-3">
                    <span className="font-medium text-white/90">WEB & SYSTEMS DEVELOPER</span>
                    <span className="font-sans text-[11px] text-white/40">2022 — 2024</span>
                  </div>
                  <h3 className="text-lg font-normal text-white">Enterprise Systems & Integrations</h3>
                  <p className="mt-3 text-xs sm:text-sm text-white/60 font-light text-justify leading-relaxed">
                    Built operations dashboards, ticket dispatch integrations, SLA monitoring tools, and database schemas for web infrastructure. Integrated background automation jobs and messaging webhooks for high-availability reporting.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {["PHP 8", "Operations Dashboards", "REST APIs", "SLA Monitoring", "Relational Schemas"].map((tag) => (
                      <span key={tag} className="rounded border border-white/[0.06] bg-white/[0.02] px-2.5 py-1 text-[11px] text-white/60 font-sans">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-7 sm:p-8 shadow-xl">
                  <div className="text-xs uppercase tracking-widest text-white/40 mb-3 font-sans">
                    Core Technical Competencies
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans text-white/70">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-white/50 shrink-0 mt-0.5" />
                      <span>Fullstack Laravel & Inertia Architecture</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-white/50 shrink-0 mt-0.5" />
                      <span>Reactive React & TypeScript UI Components</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-white/50 shrink-0 mt-0.5" />
                      <span>Database Schema Design & Query Tuning</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-white/50 shrink-0 mt-0.5" />
                      <span>Asynchronous Worker Queues & Dispatchers</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Footer />
        </main>
      </div>
    </>
  );
}
