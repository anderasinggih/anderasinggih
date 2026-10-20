import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useState } from 'react';
import { 
  Grid2X2, 
  Grid3X3, 
  Rows, 
  ArrowRight
} from 'lucide-react';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { ProjectCard } from '@/Components/ui/project-card';
import { ScrambleText } from '@/Components/ui/scramble-text';
import { projectsData } from '@/data/projectsData';

export default function Projects({ auth }: PageProps) {
  const [viewMode, setViewMode] = useState<"editorial" | "masonry" | "gallery">("masonry");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "TELEMETRY & MONITORING", "DESIGN SYSTEM", "ENTERPRISE PORTAL", "SYSTEMS ARCHITECTURE"];

  const filteredProjects = activeCategory === "All"
    ? projectsData
    : projectsData.filter((p) => p.category === activeCategory);

  return (
    <>
      <Head title="Visual Archive & Works — Anderas Singgih" />
      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans pb-24 selection:bg-white selection:text-black">
        <MinimalNavbar />

        <main className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12 pt-14 pb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-sans text-xs uppercase tracking-widest text-white/40 mb-2">
                <ScrambleText text="Curated Archive" revealDuration={700} trigger="mount" />
              </p>
              <h1 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-normal leading-tight tracking-tight text-white">
                Visual <span className="font-script text-4xl sm:text-6xl lg:text-7xl text-white/85 lowercase">archive</span> & curated <span className="font-script text-4xl sm:text-6xl lg:text-7xl text-white/85 lowercase">works</span>
              </h1>
              <p className="mt-4 text-sm sm:text-base text-white/60 font-light max-w-2xl leading-relaxed text-justify">
                A photographic and architectural dossier of web applications, telemetry engines, design systems, and distributed infrastructure engineered for high-stake operations.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-5 font-sans text-xs font-semibold uppercase tracking-wider text-black shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Hire For Project</span>
                <ArrowRight className="h-3.5 w-3.5 text-black" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 mb-10 border-y border-white/[0.08]">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-3.5 py-1 font-sans text-xs transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? "bg-white text-black font-medium"
                      : "bg-white/[0.04] text-white/60 hover:text-white hover:bg-white/[0.08]"
                  }`}
                >
                  {cat === "All" ? "All Works" : cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <span className="font-sans text-xs text-white/40 mr-1 hidden sm:inline">
                Display:
              </span>
              <button
                type="button"
                onClick={() => setViewMode("editorial")}
                aria-label="Editorial View"
                title="Editorial 1-Column View"
                className={`flex size-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                  viewMode === "editorial"
                    ? "border-white bg-white/10 text-white"
                    : "border-white/[0.08] text-white/40 hover:text-white"
                }`}
              >
                <Rows className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("masonry")}
                aria-label="Masonry 2-Column View"
                title="Dual 2-Column View"
                className={`flex size-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                  viewMode === "masonry"
                    ? "border-white bg-white/10 text-white"
                    : "border-white/[0.08] text-white/40 hover:text-white"
                }`}
              >
                <Grid2X2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("gallery")}
                aria-label="Gallery 3-Column View"
                title="Gallery 3-Column View"
                className={`flex size-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                  viewMode === "gallery"
                    ? "border-white bg-white/10 text-white"
                    : "border-white/[0.08] text-white/40 hover:text-white"
                }`}
              >
                <Grid3X3 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {viewMode === "editorial" && (
            <div className="space-y-12">
              {filteredProjects.map((p) => (
                <ProjectCard key={p.id} project={p} layout="editorial" />
              ))}
            </div>
          )}

          {viewMode === "masonry" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {filteredProjects.map((p) => (
                <ProjectCard key={p.id} project={p} layout="masonry" />
              ))}
            </div>
          )}

          {viewMode === "gallery" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((p) => (
                <ProjectCard key={p.id} project={p} layout="compact" />
              ))}
            </div>
          )}

          <div className="mt-20 pt-10 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
            <div>
              Curated by <strong className="font-normal text-white">Anderas Singgih</strong> <span className="font-script text-lg text-white/70 ml-1">craft</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <span className="tracking-widest uppercase text-[10px] text-white/35">
                UNDER VERACIOUS COMMUNITY
              </span>
              <Link
                href="/contact"
                className="text-white hover:underline underline-offset-4"
              >
                Start an engineering dialogue →
              </Link>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
