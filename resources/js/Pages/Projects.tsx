import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useState } from 'react';
import {
  Grid2X2,
  Grid3X3,
  Rows
} from 'lucide-react';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { Footer } from '@/Components/ui/footer';
import { ProjectCard } from '@/Components/ui/project-card';
import { ProjectCardSkeleton } from '@/Components/ui/skeleton';
import { ScrambleText } from '@/Components/ui/scramble-text';
import { useSiteConfig } from '@/data/siteConfig';

interface ProjectsProps extends PageProps {
  projects?: any[];
  categories?: string[];
}

export default function Projects({ auth, projects: dbProjects, categories: dbCategories }: ProjectsProps) {
  const { config } = useSiteConfig();
  const [viewMode, setViewMode] = useState<"editorial" | "masonry" | "gallery">("masonry");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [isFiltering, setIsFiltering] = useState(false);

  const handleCategoryChange = (cat: string) => {
    if (cat === activeCategory) return;
    setIsFiltering(true);
    setActiveCategory(cat);
    setTimeout(() => {
      setIsFiltering(false);
    }, 180);
  };

  const categories = ["All", ...(dbCategories || [])];

  const visibleProjects = (dbProjects || []).filter((p) => !p.is_hidden);

  const filteredProjects = activeCategory === "All"
    ? visibleProjects
    : visibleProjects.filter((p) => p.category === activeCategory);

  return (
    <>
      <Head title={`Projects & Case Studies — ${config.identity.fullName || 'Archive'}`}>
        <meta
          head-key="description"
          name="description"
          content={`Curated archive of web applications, SaaS platforms, OSS monitoring dashboards, and fullstack engineering projects by ${config.identity.fullName || 'Andera Singgih'}.`}
        />
      </Head>
      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans pb-24 selection:bg-white selection:text-black">
        <MinimalNavbar />

        <main className="mx-auto max-w-7xl px-3.5 sm:px-8 lg:px-12 pt-14 pb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-sans text-xs text-white/40 mb-2">
                <ScrambleText text="Curated Archive" revealDuration={700} trigger="mount" />
              </p>
              <h1 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-normal leading-tight tracking-tight text-white">
                Visual <span className="font-script text-4xl sm:text-6xl lg:text-7xl text-white/85 lowercase">archive</span> & curated <span className="font-script text-4xl sm:text-6xl lg:text-7xl text-white/85 lowercase">works</span>
              </h1>
              <p className="mt-4 text-sm sm:text-base text-white/60 font-light max-w-2xl leading-relaxed text-justify">
                A curated collection of web applications, systems architecture, and technical projects engineered for high-performance operations.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex h-10 items-center justify-center rounded-full border border-white/20 bg-white px-5 font-sans text-xs font-semibold text-black shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Hire For Project</span>
              </Link>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 mb-10 border-y border-white/[0.08]">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`rounded-full px-3.5 py-1 font-sans text-xs transition-colors cursor-pointer ${activeCategory === cat
                      ? "bg-white text-black font-medium"
                      : "bg-white/[0.04] text-white/60 hover:text-white hover:bg-white/[0.08]"
                    }`}
                >
                  {cat === "All" ? "All Works" : cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 self-end sm:self-auto">
              <span className="font-sans text-xs text-white/40 mr-1 hidden sm:inline">
                Display:
              </span>
              <button
                type="button"
                onClick={() => setViewMode("editorial")}
                aria-label="Detailed 1-Column View"
                title="Detailed 1-Column View"
                className={`flex size-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${viewMode === "editorial"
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
                className={`hidden sm:flex size-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${viewMode === "masonry"
                    ? "border-white bg-white/10 text-white"
                    : "border-white/[0.08] text-white/40 hover:text-white"
                  }`}
              >
                <Grid2X2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("gallery")}
                aria-label="Compact Grid View"
                title="Compact Grid View"
                className={`flex size-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${viewMode === "gallery"
                    ? "border-white bg-white/10 text-white"
                    : "border-white/[0.08] text-white/40 hover:text-white"
                  }`}
              >
                <Grid3X3 className="h-4 w-4 hidden sm:block" />
                <Grid2X2 className="h-4 w-4 sm:hidden" />
              </button>
            </div>
          </div>

          {isFiltering ? (
            <>
              {viewMode === "editorial" && (
                <div className="space-y-8 sm:space-y-12">
                  <ProjectCardSkeleton layout="editorial" />
                  <ProjectCardSkeleton layout="editorial" />
                </div>
              )}

              {viewMode === "masonry" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-10">
                  <ProjectCardSkeleton layout="masonry" />
                  <ProjectCardSkeleton layout="masonry" />
                </div>
              )}

              {viewMode === "gallery" && (
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                  <ProjectCardSkeleton layout="compact" />
                  <ProjectCardSkeleton layout="compact" />
                  <ProjectCardSkeleton layout="compact" />
                  <ProjectCardSkeleton layout="compact" />
                </div>
              )}
            </>
          ) : filteredProjects.length === 0 ? (
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-12 text-center my-8">
              <p className="font-sans text-sm text-white/50">
                No projects found in this category.
              </p>
            </div>
          ) : (
            <>
              {viewMode === "editorial" && (
                <div className="space-y-8 sm:space-y-12">
                  {filteredProjects.map((p) => (
                    <ProjectCard key={p.id} project={p} layout="editorial" />
                  ))}
                </div>
              )}

              {viewMode === "masonry" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-10">
                  {filteredProjects.map((p) => (
                    <ProjectCard key={p.id} project={p} layout="masonry" />
                  ))}
                </div>
              )}

              {viewMode === "gallery" && (
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                  {filteredProjects.map((p) => (
                    <ProjectCard key={p.id} project={p} layout="compact" />
                  ))}
                </div>
              )}
            </>
          )}

          <Footer />
        </main>
      </div>
    </>
  );
}
