import React, { useId, useState } from "react";
import { cn } from "@/lib/utils";

export interface TickerItem {
  id: string;
  label: string;
  detail?: string;
  status?: "live" | "stable" | "verified";
}

const DEFAULT_ITEMS: TickerItem[] = [
  { id: "1", label: "LARAVEL 13", detail: "CORE ENGINE", status: "stable" },
  { id: "2", label: "REACT 18", detail: "INERTIA STACK", status: "stable" },
  { id: "3", label: "99.98% SLA", detail: "UPTIME TARGET", status: "live" },
  { id: "4", label: "SUB-5MS", detail: "DISPATCH VELOCITY", status: "live" },
  { id: "5", label: "PHP 8.5", detail: "ASYNC RUNTIME", status: "stable" },
  { id: "6", label: "REDIS QUEUES", detail: "WORKER POOLS", status: "live" },
  { id: "7", label: "UNDER VERACIOUS COMMUNITY", detail: "ARCHIVE SIGNATURE", status: "verified" },
  { id: "8", label: "MYSQL 8", detail: "INDEXED SCHEMAS", status: "stable" },
  { id: "9", label: "TYPESCRIPT", detail: "STRICT CONTRACTS", status: "stable" },
  { id: "10", label: "REST APIS", detail: "JSON ARCHITECTURE", status: "stable" },
];

function TickerTrack({
  items,
  activeId,
  setActiveId,
  hidden,
}: {
  items: TickerItem[];
  activeId: string | null;
  setActiveId: (id: string | null) => void;
  hidden?: boolean;
}) {
  return (
    <div className="flex shrink-0 items-center gap-3 sm:gap-4 px-2" aria-hidden={hidden || undefined}>
      {items.map((item) => {
        const isHot = activeId === item.id;
        const isOther = activeId !== null && !isHot;

        return (
          <div
            key={item.id}
            onMouseEnter={() => setActiveId(item.id)}
            onMouseLeave={() => setActiveId(null)}
            className={cn(
              "flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#070707] px-4 py-1.5 transition-all duration-200 cursor-default select-none",
              isHot && "border-white/30 bg-[#111111]",
              isOther && "opacity-40"
            )}
          >
            {item.status === "live" && (
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
            )}

            {item.status === "verified" && (
              <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
            )}

            {item.status === "stable" && (
              <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
            )}

            <span className="font-sans text-xs font-semibold tracking-wider text-white">
              {item.label}
            </span>

            {item.detail && (
              <span className="font-sans text-[10px] uppercase tracking-widest text-white/40">
                {item.detail}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

interface ArchitectureTickerProps {
  items?: TickerItem[];
  className?: string;
}

export function ArchitectureTicker({
  items = DEFAULT_ITEMS,
  className,
}: ArchitectureTickerProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const animId = `arch-ticker-${useId().replace(/:/g, "")}`;
  const isPaused = activeId !== null;

  return (
    <div className={cn("relative w-full overflow-hidden border-y border-white/[0.06] bg-[#040404] py-3.5", className)}>
      <style>{`
        @keyframes ${animId} {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      <div
        className="w-full overflow-hidden"
        style={{
          maskImage: "linear-gradient(90deg, transparent, black 80px, black calc(100% - 80px), transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, black 80px, black calc(100% - 80px), transparent)",
        }}
      >
        <div
          className="flex w-max"
          style={{
            animation: `${animId} 38s linear infinite`,
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          <TickerTrack
            items={items}
            activeId={activeId}
            setActiveId={setActiveId}
          />
          <TickerTrack
            items={items}
            activeId={activeId}
            setActiveId={setActiveId}
            hidden
          />
        </div>
      </div>
    </div>
  );
}
