import React from "react";
import { Link } from "@inertiajs/react";
import { Layers, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProjectDetailData } from "@/types/portfolio";
import { isVideoMedia } from "@/lib/media";
import { ImageWithSkeleton } from "./skeleton";

interface ProjectCardProps {
  project: ProjectDetailData;
  layout?: "editorial" | "masonry" | "compact";
  className?: string;
}

export function ProjectCard({ project, layout = "editorial", className }: ProjectCardProps) {
  const photoCount = (project.gallery?.length || 0) + 1;
  const primaryMedia = project.videoUrl || project.video_url || project.coverImage;
  const isVideo = isVideoMedia(primaryMedia);

  if (layout === "compact") {
    return (
      <Link
        href={`/projects/${project.id}`}
        className={cn(
          "group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#070707] transition-all duration-300 hover:border-white/[0.22] hover:bg-[#0c0c0c] shadow-xl block cursor-pointer",
          className
        )}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#040404]">
          {isVideo ? (
            <video
              src={primaryMedia}
              muted
              loop
              playsInline
              autoPlay
              preload="metadata"
              className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <ImageWithSkeleton
              src={project.coverImage}
              alt={project.title}
              className="group-hover:scale-105"
              containerClassName="h-full w-full"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent opacity-85 transition-opacity group-hover:opacity-60 pointer-events-none z-20" />
          
          <div className="absolute top-2 sm:top-3 left-2 sm:left-3 right-2 sm:right-3 flex items-center justify-between z-20">
            <span className="rounded-full border border-white/[0.1] bg-black/70 px-2 py-0.5 font-sans text-[9px] sm:text-[10px] text-white/80 backdrop-blur-md truncate max-w-[85px] sm:max-w-none">
              {project.category}
            </span>
            {isVideo ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-white/[0.1] bg-black/70 px-2 py-0.5 font-sans text-[9px] sm:text-[10px] text-white/80 backdrop-blur-md">
                <Play className="h-2.5 w-2.5 fill-white text-white" />
                <span>Video</span>
              </span>
            ) : (
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-white/[0.1] bg-black/70 px-2.5 py-0.5 font-sans text-[10px] text-white/70 backdrop-blur-md">
                <Layers className="h-3 w-3 text-white/50" />
                <span>{photoCount}</span>
              </span>
            )}
          </div>
        </div>

        <div className="p-3 sm:p-5 flex flex-col justify-between flex-1">
          <div>
            <div className="flex items-center justify-between text-[10px] sm:text-xs text-white/40 mb-1 font-sans">
              <span className="truncate">{project.client}</span>
              <span>{project.year}</span>
            </div>
            <h3 className="font-sans text-xs sm:text-base font-normal text-white group-hover:text-white/80 transition-colors line-clamp-1 sm:line-clamp-2">
              {project.title}
            </h3>
            <p className="mt-1.5 text-xs text-white/55 line-clamp-2 text-justify leading-relaxed font-light hidden sm:block">
              {project.description}
            </p>
          </div>

          <div className="mt-3 pt-2.5 border-t border-white/[0.06] flex items-center justify-between font-sans text-[10px] sm:text-[11px] text-white/60">
            <span className="font-medium text-white/70 group-hover:text-white transition-colors">
              View Project
            </span>
          </div>
        </div>
      </Link>
    );
  }

  if (layout === "masonry") {
    return (
      <Link
        href={`/projects/${project.id}`}
        className={cn(
          "group relative flex flex-col overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#070707] transition-all duration-300 hover:border-white/[0.22] hover:bg-[#0c0c0c] shadow-2xl block cursor-pointer",
          className
        )}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#040404]">
          {isVideo ? (
            <video
              src={primaryMedia}
              muted
              loop
              playsInline
              autoPlay
              preload="metadata"
              className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <ImageWithSkeleton
              src={project.coverImage}
              alt={project.title}
              className="group-hover:scale-105"
              containerClassName="h-full w-full"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent opacity-75 pointer-events-none z-20" />
          
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
            <span className="rounded-full border border-white/[0.1] bg-black/75 px-3 py-1 font-sans text-[10px] text-white/90 backdrop-blur-md">
              {project.category}
            </span>
            {isVideo ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-black/75 px-3 py-1 font-sans text-[10px] text-white/90 backdrop-blur-md">
                <Play className="h-3 w-3 fill-white text-white" />
                <span>Video</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-black/75 px-3 py-1 font-sans text-[10px] text-white/70 backdrop-blur-md">
                <Layers className="h-3 w-3 text-white/50" />
                <span>{photoCount} Photos</span>
              </span>
            )}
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

            <span className="font-sans text-xs font-semibold text-white/80 group-hover:text-white transition-colors">
              View Project
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/projects/${project.id}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#070707] shadow-[0_20px_50px_rgba(0,0,0,0.8)] transition-all duration-300 hover:border-white/[0.22] hover:bg-[#0c0c0c] block cursor-pointer",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#0c0c0c] px-4 sm:px-6 py-3 sm:py-3.5 text-xs text-white/50 font-sans transition-colors group-hover:bg-[#111111]">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <span className="rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-0.5 text-[10px] text-white/70 shrink-0">
            {project.category}
          </span>
          <span className="hidden sm:inline text-white/35">•</span>
          <span className="hidden sm:inline text-white/50 truncate">{project.client}</span>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 text-[11px] shrink-0">
          {isVideo ? (
            <span className="inline-flex items-center gap-1.5 text-white/80">
              <Play className="h-3 w-3 fill-white text-white" />
              <span>Video</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-white/50">
              <Layers className="h-3.5 w-3.5 text-white/40" />
              <span className="hidden sm:inline">{photoCount} Photos</span>
              <span className="sm:hidden">{photoCount}</span>
            </span>
          )}
          <span className="text-white/40 font-sans">{project.year}</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row">
        <div className="relative aspect-[16/10] lg:aspect-auto lg:w-[48%] overflow-hidden bg-[#040404] border-b lg:border-b-0 lg:border-r border-white/[0.06] block min-h-[220px]">
          {isVideo ? (
            <video
              src={primaryMedia}
              muted
              loop
              playsInline
              autoPlay
              preload="metadata"
              className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <ImageWithSkeleton
              src={project.coverImage}
              alt={project.title}
              className="group-hover:scale-105"
              containerClassName="h-full w-full min-h-[220px]"
            />
          )}
        </div>

        <div className="p-5 sm:p-8 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 mb-2">
              <span className="font-sans text-[11px] text-white/40">
                {project.role}
              </span>
              {project.stats && (
                <span className="font-sans text-xs text-white/60">
                  <strong className="font-medium text-white">{project.stats.value}</strong> ({project.stats.sub})
                </span>
              )}
            </div>

            <h3 className="font-sans text-xl sm:text-2xl font-normal tracking-tight text-white transition-colors group-hover:text-white/80">
              {project.title}
            </h3>

            {project.impact && (
              <div className="mt-3 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-xs font-sans text-white/75">
                <span className="text-white/40 text-[10px] block mb-0.5">Measurable Impact</span>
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
            <span className="font-sans text-xs font-semibold text-white/80 transition-colors group-hover:text-white">
              View Project
            </span>

            <span className="hidden sm:inline font-sans text-xs text-white/40 group-hover:text-white/70 transition-colors">
              Project Details
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
