import React from "react";
import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";
import { MockBrowserWindow } from "./mock-browser-window";
import { cn } from "@/lib/utils";

export interface ProjectData {
  id: string;
  category: string;
  title: string;
  description: string;
  url: string;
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
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <MockBrowserWindow
      url={project.url}
      title={project.title}
      tags={project.tags}
      liveUrl={project.liveUrl}
      className={cn("w-full", className)}
    >
      <div className="p-6 sm:p-7">
        <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
          <div className="flex-1 max-w-2xl lg:max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-wider text-white/60 mb-3">
              {project.category}
            </span>
            <Link
              href={`/projects/${project.id}`}
              className="group block"
            >
              <h3 className="font-sans text-xl sm:text-2xl font-normal tracking-tight text-white transition-colors group-hover:text-white/80">
                {project.title}
              </h3>
            </Link>
            <p className="mt-2.5 text-xs sm:text-sm text-white/60 leading-relaxed font-light text-justify">
              {project.description}
            </p>

            <div className="mt-5">
              <Link
                href={`/projects/${project.id}`}
                className="inline-flex items-center gap-1.5 font-sans text-xs text-white/70 transition-colors hover:text-white"
              >
                <span>View Case Study</span>
                <ArrowRight className="h-3.5 w-3.5 text-white/40" />
              </Link>
            </div>
          </div>

          {project.stats && (
            <div className="w-full md:w-72 shrink-0 rounded-xl border border-white/[0.08] bg-[#0c0c0c] p-4 shadow-xl">
              <div className="text-[11px] font-sans text-white/50 pb-2 border-b border-white/[0.06]">
                {project.stats.label}
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="font-sans text-2xl font-semibold tracking-tight text-white tabular-nums">
                  {project.stats.value}
                </span>
                <span className="font-sans text-xs text-emerald-400">
                  {project.stats.sub}
                </span>
              </div>
              {project.metricsSnippet}
            </div>
          )}
        </div>
      </div>
    </MockBrowserWindow>
  );
}
