import React from "react";
import { Link } from "@inertiajs/react";
import { ArrowRight, ArrowUpRight, Eye } from "lucide-react";
import { MockBrowserWindow } from "./mock-browser-window";
import { cn } from "@/lib/utils";

export interface ProjectData {
  id: string;
  category: string;
  title: string;
  description: string;
  url: string;
  coverImage?: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  stats?: {
    label: string;
    value: string;
    sub: string;
  };
  metricsSnippet?: React.ReactNode;
}

interface ProjectCardProps {
  project: ProjectData;
  layout?: "browser" | "photo-card" | "compact";
  className?: string;
}

export function ProjectCard({ project, layout = "browser", className }: ProjectCardProps) {
  if (layout === "compact") {
    return (
      <Link
        href={`/projects/${project.id}`}
        className={cn(
          "group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080808] transition-all duration-300 hover:border-white/[0.22] hover:bg-[#0e0e0e]",
          className
        )}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#040404]">
          {project.coverImage ? (
            <img
              src={project.coverImage}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-white/[0.02]">
              <Eye className="h-6 w-6 text-white/30" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 transition-opacity group-hover:opacity-60" />
          <div className="absolute top-3 left-3">
            <span className="rounded-full border border-white/[0.1] bg-black/60 px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-wider text-white/70 backdrop-blur-md">
              {project.category}
            </span>
          </div>
        </div>

        <div className="p-4 sm:p-5 flex flex-col justify-between flex-1">
          <div>
            <h3 className="font-sans text-base sm:text-lg font-normal text-white group-hover:text-white/80 transition-colors">
              {project.title}
            </h3>
            <p className="mt-2 text-xs text-white/50 line-clamp-2 text-justify leading-relaxed font-light">
              {project.description}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-white/[0.05] flex items-center justify-between text-[11px] text-white/50">
            <span>Explore <span className="font-script text-sm text-white/70 lowercase">details</span></span>
            <ArrowUpRight className="h-3.5 w-3.5 text-white/40 group-hover:text-white transition-colors" />
          </div>
        </div>
      </Link>
    );
  }

  if (layout === "photo-card") {
    return (
      <Link
        href={`/projects/${project.id}`}
        className={cn(
          "group relative flex flex-col overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#080808] transition-all duration-300 hover:border-white/[0.2] hover:bg-[#0c0c0c] shadow-2xl",
          className
        )}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#040404]">
          {project.coverImage ? (
            <img
              src={project.coverImage}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-white/[0.02]">
              <Eye className="h-8 w-8 text-white/30" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-70" />
          <div className="absolute top-4 left-4">
            <span className="rounded-full border border-white/[0.1] bg-black/70 px-3 py-1 font-sans text-[10px] uppercase tracking-wider text-white/80 backdrop-blur-md">
              {project.category}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
          <div>
            <h3 className="font-sans text-xl font-normal tracking-tight text-white transition-colors group-hover:text-white/80">
              {project.title}
            </h3>
            <p className="mt-3 text-xs sm:text-sm text-white/60 leading-relaxed font-light text-justify">
              {project.description}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 font-sans text-[10px] text-white/60"
                >
                  {tag}
                </span>
              ))}
            </div>

            <span className="inline-flex items-center gap-1 font-sans text-xs text-white/70 group-hover:text-white transition-colors">
              <span>View <span className="font-script text-sm text-white/80 lowercase">case</span></span>
              <ArrowRight className="h-3.5 w-3.5 text-white/40 group-hover:text-white transition-colors" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <MockBrowserWindow
      url={project.url}
      title={project.title}
      tags={project.tags}
      liveUrl={project.liveUrl}
      className={cn("w-full", className)}
    >
      <div className="flex flex-col lg:flex-row">
        {project.coverImage && (
          <div className="relative aspect-[16/10] lg:aspect-auto lg:w-[45%] overflow-hidden bg-[#040404] border-b lg:border-b-0 lg:border-r border-white/[0.06]">
            <img
              src={project.coverImage}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent lg:hidden" />
          </div>
        )}

        <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-wider text-white/60">
                {project.category}
              </span>
              <span className="font-script text-sm text-white/40 lowercase">
                selected work
              </span>
            </div>

            <Link
              href={`/projects/${project.id}`}
              className="group block"
            >
              <h3 className="font-sans text-xl sm:text-2xl font-normal tracking-tight text-white transition-colors group-hover:text-white/80">
                {project.title}
              </h3>
            </Link>

            <p className="mt-3 text-xs sm:text-sm text-white/60 leading-relaxed font-light text-justify">
              {project.description}
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
            <Link
              href={`/projects/${project.id}`}
              className="inline-flex items-center gap-2 font-sans text-xs text-white/80 transition-colors hover:text-white"
            >
              <span>Explore Case <span className="font-script text-base text-white/90 lowercase">study</span></span>
              <ArrowRight className="h-3.5 w-3.5 text-white/40" />
            </Link>

            {project.stats && (
              <div className="flex items-center gap-3 text-xs">
                <span className="font-sans text-white/40">{project.stats.label}:</span>
                <span className="font-sans font-medium text-white">{project.stats.value}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </MockBrowserWindow>
  );
}
