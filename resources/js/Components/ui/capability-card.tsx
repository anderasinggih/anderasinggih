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
        "flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#060606] p-6 transition-colors duration-200 hover:border-white/[0.18]",
        className
      )}
    >
      <div>
        <div className="flex items-center gap-3 text-white mb-3">
          <div className="flex size-8 items-center justify-center rounded-lg border border-white/[0.08] bg-black">
            {data.icon}
          </div>
          <h3 className="font-sans font-medium text-base text-white">
            {data.title}
          </h3>
        </div>
        <p className="text-sm text-white/75 leading-relaxed mb-5 text-justify">
          {data.description}
        </p>
      </div>

      {data.tags.length > 0 && (
        <p className="font-sans text-xs text-white/45 pt-4 border-t border-white/[0.06]">
          {data.tags.join(' · ')}
        </p>
      )}
    </div>
  );
}
