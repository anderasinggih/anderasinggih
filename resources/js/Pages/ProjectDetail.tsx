import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useState, useEffect, useCallback } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  ArrowUpRight, 
  CheckCircle2, 
  Layers, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Maximize2
} from 'lucide-react';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { Footer } from '@/Components/ui/footer';
import { ScrambleText } from '@/Components/ui/scramble-text';
import { projectsData, ProjectGalleryItem } from '@/data/projectsData';

interface ProjectDetailProps extends PageProps {
  slug: string;
}

export default function ProjectDetail({ slug }: ProjectDetailProps) {
  const project = projectsData.find((p) => p.id === slug) || projectsData[0];
  const nextProjectIndex = (projectsData.findIndex((p) => p.id === project.id) + 1) % projectsData.length;
  const nextProject = projectsData[nextProjectIndex];

  const allPhotos: ProjectGalleryItem[] = [
    {
      id: "hero-cover",
      url: project.coverImage,
      title: project.title,
      caption: project.subtitle
    },
    ...(project.gallery || [])
  ];

  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const handlePrevPhoto = useCallback(() => {
    setActivePhotoIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? allPhotos.length - 1 : prev - 1;
    });
  }, [allPhotos.length]);

  const handleNextPhoto = useCallback(() => {
    setActivePhotoIndex((prev) => {
      if (prev === null) return null;
      return prev === allPhotos.length - 1 ? 0 : prev + 1;
    });
  }, [allPhotos.length]);

  const handleCloseLightbox = useCallback(() => {
    setActivePhotoIndex(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePhotoIndex === null) return;
      if (e.key === "Escape") handleCloseLightbox();
      if (e.key === "ArrowLeft") handlePrevPhoto();
      if (e.key === "ArrowRight") handleNextPhoto();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhotoIndex, handleCloseLightbox, handlePrevPhoto, handleNextPhoto]);

  useEffect(() => {
    if (activePhotoIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [activePhotoIndex]);

  return (
    <>
      <Head title={`${project.title} — Anderas Singgih`} />

      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans pb-24 selection:bg-white selection:text-black">
        <MinimalNavbar />

        <main className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12 pt-14 pb-20">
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
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1 font-sans text-[11px] uppercase tracking-wider text-white/70">
                <ScrambleText text={project.category} revealDuration={700} trigger="mount" />
              </span>
              <span className="text-xs uppercase tracking-wider font-sans text-white/40">
                Technical Dossier
              </span>
            </div>

            <h1 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-normal leading-[1.1] tracking-tight text-white">
              {project.title}
            </h1>

            <p className="mt-5 font-sans text-base sm:text-lg lg:text-xl text-white/70 font-light leading-relaxed text-justify">
              {project.subtitle}
            </p>

            {(project.liveUrl || project.githubUrl) && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-5 font-sans text-xs font-semibold uppercase tracking-wider text-black shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span>Visit Live Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-black" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 font-sans text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-white/30 hover:bg-white/[0.08]"
                  >
                    <span>Source Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-white/50" />
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-7 rounded-2xl border border-white/[0.08] bg-[#070707] mb-14 shadow-xl">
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
                Engineering Role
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
                Key Stat
              </div>
              <div className="text-sm sm:text-base font-medium text-white">
                {project.stats.value}
              </div>
            </div>
          </div>

          <div className="mb-20">
            <div className="overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#070707] shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
              <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#0c0c0c] px-6 py-3.5 text-xs font-sans text-white/50">
                <div className="flex items-center gap-3">
                  <span className="rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-white/80">
                    {project.category}
                  </span>
                  <span className="text-white/40">•</span>
                  <span>Primary Architectural Exhibit</span>
                </div>

                <div className="flex items-center gap-4 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-white/50">
                    <Layers className="h-3.5 w-3.5 text-white/40" />
                    <span>{allPhotos.length} High-Res Exhibits</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActivePhotoIndex(0)}
                    className="inline-flex items-center gap-1 text-white/70 hover:text-white transition-colors cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Fullscreen</span>
                  </button>
                </div>
              </div>

              <div 
                onClick={() => setActivePhotoIndex(0)}
                className="group relative aspect-[16/9] w-full overflow-hidden bg-[#040404] cursor-pointer"
              >
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end p-6 sm:p-10">
                  <div className="max-w-2xl">
                    <span className="font-sans text-[11px] uppercase tracking-wider text-white/60 block mb-1">
                      Click image to inspect in full resolution ({allPhotos.length} exhibits available)
                    </span>
                    <h3 className="font-sans text-lg sm:text-2xl font-normal text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 mb-20">
            <div className="lg:col-span-2 space-y-14">
              <section>
                <h2 className="font-sans text-xl sm:text-2xl font-normal text-white mb-5">
                  Overview <span className="font-script text-2xl sm:text-3xl text-white/80 lowercase">&</span> architectural context
                </h2>
                <div className="space-y-4">
                  {project.overview.map((para, idx) => (
                    <p key={idx} className="font-sans text-sm sm:text-base text-white/65 font-light leading-relaxed text-justify">
                      {para}
                    </p>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-sans text-xl sm:text-2xl font-normal text-white mb-5">
                  Engineering <span className="font-script text-2xl sm:text-3xl text-white/80 lowercase">challenges</span>
                </h2>
                <div className="space-y-3">
                  {project.challenges.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-white/[0.06] bg-[#070707] p-5 shadow-lg"
                    >
                      <div className="font-sans text-xs uppercase tracking-wider text-white/40 mb-1">
                        Challenge 0{idx + 1}
                      </div>
                      <p className="font-sans text-xs sm:text-sm text-white/70 font-light text-justify leading-relaxed">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="font-sans text-xl sm:text-2xl font-normal text-white mb-5">
                  Applied <span className="font-script text-2xl sm:text-3xl text-white/80 lowercase">solutions</span>
                </h2>
                <div className="space-y-3">
                  {project.solutions.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-white/[0.06] bg-[#070707] p-5 shadow-lg flex items-start gap-4"
                    >
                      <div className="rounded-full bg-white/[0.06] p-1.5 mt-0.5 shrink-0">
                        <CheckCircle2 className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <div className="font-sans text-xs uppercase tracking-wider text-white/40 mb-1">
                          Solution 0{idx + 1}
                        </div>
                        <p className="font-sans text-xs sm:text-sm text-white/70 font-light text-justify leading-relaxed">
                          {item}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-8">
              <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-7 shadow-xl">
                <div className="text-xs uppercase tracking-widest text-white/40 mb-3 font-sans">
                  Client Impact
                </div>
                <div className="text-sm font-medium text-white leading-relaxed">
                  {project.impact}
                </div>
                <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-white/50">
                  <span>{project.stats.label}</span>
                  <span className="text-white font-medium">{project.stats.value}</span>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-7 shadow-xl">
                <h3 className="font-sans text-xs uppercase tracking-widest text-white/50 mb-5">
                  Technical Stack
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

              <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-7 text-center shadow-xl">
                <h3 className="font-sans text-base font-normal text-white">
                  Engage for High-Impact Projects
                </h3>
                <p className="mt-2 text-xs text-white/50 font-light leading-relaxed text-justify">
                  Have an architecture, fullstack system, or bespoke design requirement? Let's discuss your timeline and execution plan.
                </p>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-5 font-sans text-xs font-semibold uppercase tracking-wider text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="h-3.5 w-3.5 text-black" />
                </Link>
              </div>
            </div>
          </div>

          {project.gallery && project.gallery.length > 0 && (
            <section className="mb-20 pt-10 border-t border-white/[0.08]">
              <div className="flex items-baseline justify-between mb-8 pb-3 border-b border-white/[0.06]">
                <div>
                  <h2 className="font-sans text-xl sm:text-2xl font-normal text-white">
                    Visual <span className="font-script text-2xl sm:text-3xl text-white/80 lowercase">gallery</span> & interface exhibits
                  </h2>
                  <p className="text-xs text-white/40 font-light mt-1">
                    Click any image to inspect high-resolution details in fullscreen mode
                  </p>
                </div>
                <span className="font-sans text-xs text-white/40">
                  {project.gallery.length} Exhibits
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {project.gallery.map((item, index) => (
                  <div
                    key={item.id}
                    onClick={() => setActivePhotoIndex(index + 1)}
                    className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#070707] flex flex-col justify-between shadow-xl transition-all duration-300 hover:border-white/[0.2] hover:bg-[#0c0c0c] cursor-pointer"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#040404]">
                      <img
                        src={item.url}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="rounded-full bg-black/70 px-3 py-1 font-sans text-[11px] text-white border border-white/20 backdrop-blur-md">
                          Click to expand
                        </span>
                      </div>
                    </div>
                    <div className="p-5 sm:p-6">
                      <div className="flex items-center justify-between text-[11px] text-white/40 font-sans mb-1.5">
                        <span>EXHIBIT 0{index + 1}</span>
                        <span>HIGH RES</span>
                      </div>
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
                  <div className="text-[10px] uppercase tracking-wider text-white/40 font-sans">
                    Next Case Study
                  </div>
                  <div className="font-sans text-sm font-medium text-white group-hover:text-white/80 transition-colors">
                    {nextProject.title}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-white/50 group-hover:text-white transition-colors" />
              </Link>
            )}
          </div>

          <Footer />
        </main>

        {activePhotoIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-8 animate-in fade-in duration-200">
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between text-xs font-sans text-white/60 z-20">
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-wider text-white">
                  Exhibit {activePhotoIndex + 1} of {allPhotos.length}
                </span>
                <span className="hidden sm:inline font-medium text-white">
                  {allPhotos[activePhotoIndex].title}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCloseLightbox}
                aria-label="Close Lightbox"
                className="rounded-full border border-white/20 bg-white/10 p-2 text-white transition-all hover:bg-white hover:text-black cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handlePrevPhoto}
              aria-label="Previous Exhibit"
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 rounded-full border border-white/20 bg-black/60 p-3 text-white transition-all hover:bg-white hover:text-black cursor-pointer"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={handleNextPhoto}
              aria-label="Next Exhibit"
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 rounded-full border border-white/20 bg-black/60 p-3 text-white transition-all hover:bg-white hover:text-black cursor-pointer"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <div className="flex flex-col items-center justify-center max-w-6xl max-h-[85vh] w-full z-10 px-4 sm:px-12">
              <div className="relative max-h-[70vh] w-full flex items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#020202]">
                <img
                  src={allPhotos[activePhotoIndex].url}
                  alt={allPhotos[activePhotoIndex].title}
                  className="max-h-[70vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="mt-4 max-w-2xl text-center">
                <h3 className="font-sans text-base sm:text-lg font-normal text-white">
                  {allPhotos[activePhotoIndex].title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-white/60 font-light text-justify leading-relaxed">
                  {allPhotos[activePhotoIndex].caption}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
