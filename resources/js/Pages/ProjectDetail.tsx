import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { MockBrowserWindow } from '@/Components/ui/mock-browser-window';
import { ScrambleText } from '@/Components/ui/scramble-text';
import { projectsData } from '@/data/projectsData';

interface ProjectDetailProps extends PageProps {
  slug: string;
}

export default function ProjectDetail({ slug }: ProjectDetailProps) {
  const project = projectsData.find((p) => p.id === slug) || projectsData[0];
  const nextProjectIndex = (projectsData.findIndex((p) => p.id === project.id) + 1) % projectsData.length;
  const nextProject = projectsData[nextProjectIndex];

  return (
    <>
      <Head title={`${project.title} — Anderas Singgih`} />

      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans pb-24 selection:bg-white selection:text-black">
        <MinimalNavbar />

        <main className="mx-auto max-w-5xl px-6 pt-12">
          <div className="mb-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-sans text-white/50 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Archive</span>
            </Link>
          </div>

          <div className="mb-10 max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-sans text-[11px] uppercase tracking-wider text-white/60 mb-4">
              <ScrambleText text={project.category} revealDuration={900} trigger="mount" />
            </span>

            <h1 className="font-sans text-3xl sm:text-5xl font-normal leading-tight tracking-tight text-white">
              {project.title}
            </h1>

            <p className="mt-4 font-sans text-base sm:text-lg text-white/70 font-light leading-relaxed text-justify">
              {project.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl border border-white/[0.08] bg-[#080808] mb-12">
            <div>
              <div className="text-[11px] font-sans uppercase tracking-wider text-white/40 mb-1">
                Year
              </div>
              <div className="text-sm font-medium text-white">
                {project.year}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-sans uppercase tracking-wider text-white/40 mb-1">
                Role
              </div>
              <div className="text-sm font-medium text-white">
                {project.role}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-sans uppercase tracking-wider text-white/40 mb-1">
                Client / Context
              </div>
              <div className="text-sm font-medium text-white truncate">
                {project.client}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-sans uppercase tracking-wider text-white/40 mb-1">
                Architecture
              </div>
              <div className="text-sm font-medium text-white">
                {project.stats.value}
              </div>
            </div>
          </div>

          <div className="mb-16">
            <MockBrowserWindow
              url={project.url}
              title={project.title}
              tags={project.tags}
              liveUrl={project.liveUrl}
            >
              <div className="p-8 sm:p-12 flex flex-col items-center justify-center min-h-[340px] text-center">
                <div className="size-12 rounded-2xl border border-white/[0.1] bg-white/[0.04] flex items-center justify-center mb-4">
                  <Layers className="h-6 w-6 text-white/80" />
                </div>
                <h3 className="font-sans text-xl font-normal text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-white/50 max-w-md font-light text-justify">
                  {project.description}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-sans text-xs text-white/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </MockBrowserWindow>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <div className="md:col-span-2 space-y-12">
              <section>
                <h2 className="font-sans text-xl font-normal text-white mb-4">
                  Overview <span className="font-script text-2xl text-white/70 lowercase">&</span> background
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-white/65 font-light leading-relaxed text-justify">
                  {project.overview.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-sans text-xl font-normal text-white mb-4">
                  The challenges
                </h2>
                <div className="space-y-3">
                  {project.challenges.map((c, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-white/[0.06] bg-[#080808] p-4 text-xs sm:text-sm text-white/60 font-light text-justify"
                    >
                      {c}
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-sans text-xl font-normal text-white mb-4">
                  Engineering solutions
                </h2>
                <div className="space-y-3">
                  {project.solutions.map((s, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-[#080808] p-4"
                    >
                      <CheckCircle2 className="h-4 w-4 text-white/80 shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-white/70 font-light text-justify leading-relaxed">
                        {s}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-white/[0.08] bg-[#080808] p-6">
                <h3 className="font-sans text-sm uppercase tracking-wider text-white/50 mb-4">
                  Technical Stack
                </h3>
                <div className="space-y-4">
                  {project.stack.map((item, idx) => (
                    <div key={idx} className="border-b border-white/[0.04] pb-3 last:border-none last:pb-0">
                      <div className="text-xs font-medium text-white">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-white/50 font-light mt-0.5 text-justify">
                        {item.description}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#080808] p-6 text-center">
                <h3 className="font-sans text-base font-normal text-white">
                  Have inquiries?
                </h3>
                <p className="mt-2 text-xs text-white/50 font-light leading-relaxed text-justify">
                  Need a similar system or technical consultation? Reach out anytime.
                </p>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex h-10 w-full items-center justify-center rounded-full bg-white px-4 font-sans text-xs font-semibold uppercase tracking-wider text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Contact Anderas
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-white/[0.08] pt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <Link
              href="/projects"
              className="font-sans text-xs uppercase tracking-wider text-white/50 hover:text-white transition-colors"
            >
              ← All Case Studies
            </Link>

            {nextProject && (
              <Link
                href={`/projects/${nextProject.id}`}
                className="group inline-flex items-center gap-2 text-right"
              >
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-white/40">
                    Next Project
                  </div>
                  <div className="font-sans text-sm font-medium text-white group-hover:text-white/80 transition-colors">
                    {nextProject.title}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-white/50 group-hover:text-white transition-colors" />
              </Link>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
