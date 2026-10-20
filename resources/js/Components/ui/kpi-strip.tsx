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
        "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-[20px] border border-white/[0.08] bg-white/[0.06] overflow-hidden shadow-xl",
        className
      )}
    >
      {metrics.map((m, idx) => (
        <div
          key={idx}
          className="flex flex-col justify-between bg-[#080808] p-5 sm:p-6 transition-colors duration-200 hover:bg-[#101010]"
        >
          <div>
            <div className="font-sans text-[10.5px] uppercase tracking-wider text-white/40">
              {m.tag}
            </div>
            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="font-sans text-2xl sm:text-3xl font-medium tracking-tight text-white tabular-nums">
                {m.value}
              </span>
              {m.change && (
                <span
                  className={cn(
                    "font-sans text-[11px]",
                    m.isPositive ? "text-emerald-400" : "text-white/40"
                  )}
                >
                  {m.change}
                </span>
              )}
            </div>
          </div>
          <div className="mt-3 text-xs text-white/50 font-light">
            {m.label}
          </div>
        </div>
      ))}
    </div>
  );
}
