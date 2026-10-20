import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Layers, ExternalLink } from 'lucide-react';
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

        <main className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12 pt-14">
          <div className="mb-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-sans text-white/50 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Archive</span>
            </Link>
          </div>

          <div className="mb-12 max-w-4xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-sans text-[11px] uppercase tracking-wider text-white/60">
                <ScrambleText text={project.category} revealDuration={700} trigger="mount" />
              </span>
              <span className="font-script text-base text-white/50 lowercase">
                case dossier
              </span>
            </div>

            <h1 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-normal leading-[1.1] tracking-tight text-white">
              {project.title}
            </h1>

            <p className="mt-5 font-sans text-base sm:text-lg lg:text-xl text-white/70 font-light leading-relaxed text-justify">
              {project.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-7 rounded-2xl border border-white/[0.08] bg-[#080808] mb-14 shadow-xl">
            <div>
              <div className="text-[11px] font-sans uppercase tracking-wider text-white/40 mb-1">
                Year
              </div>
              <div className="text-sm sm:text-base font-medium text-white">
                {project.year}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-sans uppercase tracking-wider text-white/40 mb-1">
                Role
              </div>
              <div className="text-sm sm:text-base font-medium text-white">
                {project.role}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-sans uppercase tracking-wider text-white/40 mb-1">
                Client / Context
              </div>
              <div className="text-sm sm:text-base font-medium text-white truncate">
                {project.client}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-sans uppercase tracking-wider text-white/40 mb-1">
                Architecture
              </div>
              <div className="text-sm sm:text-base font-medium text-white">
                {project.stats.value}
              </div>
            </div>
          </div>

          <div className="mb-20">
            <MockBrowserWindow
              url={project.url}
              title={project.title}
              tags={project.tags}
              liveUrl={project.liveUrl}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#040404]">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6 sm:p-10">
                  <div className="max-w-xl">
                    <span className="font-script text-2xl sm:text-3xl text-white/90 lowercase">
                      interface preview
                    </span>
                    <h3 className="font-sans text-lg sm:text-2xl font-normal text-white mt-1">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </div>
            </MockBrowserWindow>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 mb-20">
            <div className="lg:col-span-2 space-y-14">
              <section>
                <h2 className="font-sans text-xl sm:text-2xl font-normal text-white mb-5">
                  Overview <span className="font-script text-2xl sm:text-3xl text-white/80 lowercase">&</span> background
                </h2>
                <div className="space-y-5 text-sm sm:text-base text-white/65 font-light leading-relaxed text-justify">
                  {project.overview.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-sans text-xl sm:text-2xl font-normal text-white mb-5">
                  The <span className="font-script text-2xl sm:text-3xl text-white/80 lowercase">challenges</span>
                </h2>
                <div className="space-y-4">
                  {project.challenges.map((c, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-white/[0.06] bg-[#080808] p-5 text-xs sm:text-sm text-white/60 font-light text-justify leading-relaxed"
                    >
                      {c}
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-sans text-xl sm:text-2xl font-normal text-white mb-5">
                  Architectural <span className="font-script text-2xl sm:text-3xl text-white/80 lowercase">solutions</span>
                </h2>
                <div className="space-y-4">
                  {project.solutions.map((s, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3.5 rounded-xl border border-white/[0.06] bg-[#080808] p-5"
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

            <div className="space-y-8">
              <div className="rounded-2xl border border-white/[0.08] bg-[#080808] p-7 shadow-xl">
                <h3 className="font-sans text-sm uppercase tracking-wider text-white/50 mb-5">
                  Technical <span className="font-script text-lg text-white/75 lowercase">stack</span>
                </h3>
                <div className="space-y-5">
                  {project.stack.map((item, idx) => (
                    <div key={idx} className="border-b border-white/[0.04] pb-4 last:border-none last:pb-0">
                      <div className="text-xs sm:text-sm font-medium text-white">
                        {item.name}
                      </div>
                      <div className="text-[11px] sm:text-xs text-white/50 font-light mt-1 text-justify leading-relaxed">
                        {item.description}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#080808] p-7 text-center shadow-xl">
                <h3 className="font-sans text-base font-normal text-white">
                  Have <span className="font-script text-xl text-white/80 lowercase">inquiries?</span>
                </h3>
                <p className="mt-2 text-xs text-white/50 font-light leading-relaxed text-justify">
                  Need a similar system or technical consultation? Reach out anytime.
                </p>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-white px-5 font-sans text-xs font-semibold uppercase tracking-wider text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Contact Anderas
                </Link>
              </div>
            </div>
          </div>

          {project.gallery && project.gallery.length > 0 && (
            <section className="mb-20 pt-10 border-t border-white/[0.08]">
              <div className="flex items-baseline justify-between mb-8 pb-3 border-b border-white/[0.06]">
                <h2 className="font-sans text-xl sm:text-2xl font-normal text-white">
                  Visual <span className="font-script text-2xl sm:text-3xl text-white/80 lowercase">gallery</span> & interface exhibits
                </h2>
                <span className="font-sans text-xs text-white/40">
                  {project.gallery.length} Exhibits
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {project.gallery.map((item) => (
                  <div
                    key={item.id}
                    className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080808] flex flex-col justify-between shadow-xl transition-all duration-300 hover:border-white/[0.18]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#040404]">
                      <img
                        src={item.url}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5 sm:p-6">
                      <h4 className="font-sans text-sm font-medium text-white group-hover:text-white/85 transition-colors">
                        {item.title}
                      </h4>
                      <p className="mt-2 text-xs text-white/55 font-light text-justify leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="border-t border-white/[0.08] pt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
            <Link
              href="/projects"
              className="font-sans text-xs uppercase tracking-wider text-white/50 hover:text-white transition-colors"
            >
              ← All Case Studies
            </Link>

            {nextProject && (
              <Link
                href={`/projects/${nextProject.id}`}
                className="group inline-flex items-center gap-3 text-right"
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
