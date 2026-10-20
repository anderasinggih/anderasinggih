import React from "react";
import { cn } from "@/lib/utils";

export interface CapabilityData {
  title: string;
  description: string;
  icon: React.ReactNode;
  tags: string[];
}

interface CapabilityCardProps {
  data: CapabilityData;
  className?: string;
}

export function CapabilityCard({ data, className }: CapabilityCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col justify-between rounded-[20px] border border-white/[0.08] bg-[#0c0d13]/90 p-6 sm:p-7 shadow-xl backdrop-blur-sm transition-all duration-300 hover:border-white/[0.16] hover:bg-[#101118]",
        className
      )}
    >
      <div>
        <div className="flex items-center gap-3 text-white mb-3.5">
          <div className="flex size-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04]">
            {data.icon}
          </div>
          <h3 className="font-sans font-medium text-base text-white">
            {data.title}
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-white/55 leading-relaxed font-light mb-6 text-justify">
          {data.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5 font-mono text-[11px] pt-4 border-t border-white/[0.05]">
        {data.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-white/75"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
