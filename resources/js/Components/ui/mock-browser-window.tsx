"use client";

import type React from "react";
import { useState } from "react";
import { ExternalLink, Lock, RotateCw, Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface BrowserWindowProps {
  children?: React.ReactNode;
  className?: string;
  url?: string;
  title?: string;
  tags?: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export function MockBrowserWindow({
  children,
  className,
  url = "https://project.anderasinggih.dev",
  title,
  tags = [],
  githubUrl,
  liveUrl,
}: BrowserWindowProps) {
  const [starred, setStarred] = useState(false);
  const [reloading, setReloading] = useState(false);

  const handleReload = () => {
    setReloading(true);
    setTimeout(() => setReloading(false), 500);
  };

  const cleanHost = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <div
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#0c0d12] shadow-[0_16px_50px_rgba(0,0,0,0.6)] transition-all duration-300 hover:border-white/[0.16]",
        className
      )}
    >
      {/* Top Chrome / Header Bar */}
      <div className="flex h-11 items-center justify-between border-b border-white/[0.06] bg-[#12131b] px-4">
        {/* macOS window control dots */}
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-white/20 transition-colors group-hover:bg-[#ff5f56]" />
          <span className="size-2.5 rounded-full bg-white/20 transition-colors group-hover:bg-[#ffbd2e]" />
          <span className="size-2.5 rounded-full bg-white/20 transition-colors group-hover:bg-[#27c93f]" />
        </div>

        {/* Address Pill */}
        <div className="flex h-7 items-center gap-1.5 rounded-full border border-white/[0.05] bg-white/[0.04] px-4 text-[11px] font-mono text-white/60">
          <Lock className="h-3 w-3 text-white/40" />
          <span className="truncate max-w-[200px] sm:max-w-xs">{cleanHost}</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 text-white/50">
          <button
            type="button"
            onClick={handleReload}
            aria-label="Reload preview"
            className="rounded-full p-1 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <RotateCw className={cn("h-3.5 w-3.5", reloading && "animate-spin")} />
          </button>
          <button
            type="button"
            onClick={() => setStarred(!starred)}
            aria-label="Bookmark"
            className="rounded-full p-1 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <Star className={cn("h-3.5 w-3.5", starred && "fill-amber-400 text-amber-400")} />
          </button>
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full p-1 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Main Preview Content */}
      <div className="relative min-h-[260px] overflow-hidden bg-[#090a0f]">
        {children}
      </div>

      {/* Footer Info (if title or tags provided) */}
      {(title || tags.length > 0) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] bg-[#101118] px-5 py-3.5">
          <div>
            {title && (
              <h3 className="font-sans text-sm font-semibold text-white/90">
                {title}
              </h3>
            )}
          </div>

          {tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/[0.06] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-white/60"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
