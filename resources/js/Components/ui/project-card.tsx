import React from "react";
import { Link } from "@inertiajs/react";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProjectDetailData } from "@/data/projectsData";

interface ProjectCardProps {
  project: ProjectDetailData;
  layout?: "editorial" | "browser" | "masonry" | "photo-card" | "compact";
  className?: string;
}

export function ProjectCard({ project, layout = "editorial", className }: ProjectCardProps) {
  const photoCount = (project.gallery?.length || 0) + 1;

  if (layout === "compact") {
    return (
      <Link
        href={`/projects/${project.id}`}
        className={cn(
          "group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#070707] transition-all duration-300 hover:border-white/[0.22] hover:bg-[#0c0c0c] shadow-xl",
          className
        )}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#040404]">
          <img
            src={project.coverImage}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent opacity-85 transition-opacity group-hover:opacity-60" />
          
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
            <span className="rounded-full border border-white/[0.1] bg-black/70 px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-wider text-white/80 backdrop-blur-md">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/[0.1] bg-black/70 px-2.5 py-0.5 font-sans text-[10px] text-white/70 backdrop-blur-md">
              <Layers className="h-3 w-3 text-white/50" />
              <span>{photoCount} Photos</span>
            </span>
          </div>
        </div>

        <div className="p-5 flex flex-col justify-between flex-1">
          <div>
            <h3 className="font-sans text-base sm:text-lg font-normal text-white group-hover:text-white/80 transition-colors">
              {project.title}
            </h3>
            <p className="mt-2 text-xs text-white/55 line-clamp-2 text-justify leading-relaxed font-light">
              {project.description}
            </p>
          </div>

          <div className="mt-4 pt-3.5 border-t border-white/[0.06] flex items-center justify-between font-sans text-[11px] text-white/60">
            <span className="uppercase tracking-wider font-medium text-white/70 group-hover:text-white transition-colors">
              Explore Case Study
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-white/40 group-hover:text-white transition-colors" />
          </div>
        </div>
      </Link>
    );
  }

  if (layout === "masonry" || layout === "photo-card") {
    return (
      <Link
        href={`/projects/${project.id}`}
        className={cn(
          "group relative flex flex-col overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#070707] transition-all duration-300 hover:border-white/[0.22] hover:bg-[#0c0c0c] shadow-2xl",
          className
        )}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#040404]">
          <img
            src={project.coverImage}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent opacity-75" />
          
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <span className="rounded-full border border-white/[0.1] bg-black/75 px-3 py-1 font-sans text-[10px] uppercase tracking-wider text-white/90 backdrop-blur-md">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-black/75 px-3 py-1 font-sans text-[10px] text-white/70 backdrop-blur-md">
              <Layers className="h-3 w-3 text-white/50" />
              <span>{photoCount} Exhibits</span>
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
          <div>
            <div className="flex items-center justify-between text-xs text-white/45 mb-2 font-sans">
              <span>{project.client}</span>
              <span>{project.year}</span>
            </div>

            <h3 className="font-sans text-xl font-normal tracking-tight text-white transition-colors group-hover:text-white/80">
              {project.title}
            </h3>

            {project.impact && (
              <div className="mt-2.5 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-xs text-white/70 font-sans">
                <span className="text-white/40 mr-1.5">Impact:</span>
                <span className="text-white/90 font-medium">{project.impact}</span>
              </div>
            )}

            <p className="mt-3 text-xs sm:text-sm text-white/60 leading-relaxed font-light text-justify">
              {project.description}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-sans text-[10px] text-white/55"
                >
                  {tag}
                </span>
              ))}
            </div>

            <span className="inline-flex items-center gap-1.5 font-sans text-xs uppercase tracking-wider font-semibold text-white/80 group-hover:text-white transition-colors">
              <span>Explore Case Study</span>
              <ArrowRight className="h-3.5 w-3.5 text-white/40 group-hover:text-white transition-colors" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <div
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#070707] shadow-[0_20px_50px_rgba(0,0,0,0.8)] transition-all duration-300 hover:border-white/[0.18]",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#0c0c0c] px-6 py-3.5 text-xs text-white/50 font-sans">
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-white/70">
            {project.category}
          </span>
          <span className="hidden sm:inline text-white/35">•</span>
          <span className="hidden sm:inline text-white/50">{project.client}</span>
        </div>

        <div className="flex items-center gap-4 text-[11px]">
          <span className="inline-flex items-center gap-1.5 text-white/50">
            <Layers className="h-3.5 w-3.5 text-white/40" />
            <span>{photoCount} Exhibits</span>
          </span>
          <span className="text-white/40 font-mono">{project.year}</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row">
        <Link
          href={`/projects/${project.id}`}
          className="relative aspect-[16/10] lg:aspect-auto lg:w-[48%] overflow-hidden bg-[#040404] border-b lg:border-b-0 lg:border-r border-white/[0.06] block cursor-pointer"
        >
          <img
            src={project.coverImage}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] text-white/70 font-sans">
            <span className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded border border-white/10">
              Click to view case study & exhibits
            </span>
            <span className="bg-black/60 backdrop-blur-md px-2 py-1 rounded border border-white/10 text-white/50 font-mono">
              1 / {photoCount}
            </span>
          </div>
        </Link>

        <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 mb-2">
              <span className="font-sans text-[11px] uppercase tracking-wider text-white/40">
                {project.role}
              </span>
              {project.stats && (
                <span className="font-sans text-xs text-white/60">
                  <strong className="font-medium text-white">{project.stats.value}</strong> ({project.stats.sub})
                </span>
              )}
            </div>

            <Link
              href={`/projects/${project.id}`}
              className="group/title block"
            >
              <h3 className="font-sans text-xl sm:text-2xl font-normal tracking-tight text-white transition-colors group-hover/title:text-white/80">
                {project.title}
              </h3>
            </Link>

            {project.impact && (
              <div className="mt-3 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-xs font-sans text-white/75">
                <span className="text-white/40 uppercase tracking-wider text-[10px] block mb-0.5">Measurable Impact</span>
                <span className="text-white/90 font-normal">{project.impact}</span>
              </div>
            )}

            <p className="mt-4 text-xs sm:text-sm text-white/60 leading-relaxed font-light text-justify">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-white/[0.06] bg-white/[0.02] px-2.5 py-0.5 font-sans text-[11px] text-white/60"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-white/[0.06] flex items-center justify-between">
            <Link
              href={`/projects/${project.id}`}
              className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-wider font-semibold text-white/80 transition-colors hover:text-white"
            >
              <span>Explore Case Study</span>
              <ArrowRight className="h-3.5 w-3.5 text-white/40 group-hover:text-white transition-colors" />
            </Link>

            <span className="font-sans text-xs text-white/40">
              Complete Technical Dossier →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
