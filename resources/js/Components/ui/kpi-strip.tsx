import React from "react";
import { cn } from "@/lib/utils";

export interface KpiMetric {
  tag: string;
  value: string;
  label: string;
  change?: string;
  isPositive?: boolean;
}

interface KpiStripProps {
  metrics: KpiMetric[];
  className?: string;
}

export function KpiStrip({ metrics, className }: KpiStripProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl border border-white/[0.08] bg-white/[0.06] overflow-hidden",
        className
      )}
    >
      {metrics.map((m, idx) => (
        <div
          key={idx}
          className="flex flex-col justify-between bg-[#060606] p-4 sm:p-5"
        >
          <div>
            <div className="font-sans text-[11px] text-white/45">
              {m.tag}
            </div>
            <div className="mt-1.5 font-sans text-base sm:text-lg font-medium tracking-tight text-white">
              {m.value}
            </div>
          </div>
          <div className="mt-2 font-sans text-xs text-white/55">
            {m.label}
          </div>
        </div>
      ))}
    </div>
  );
}
