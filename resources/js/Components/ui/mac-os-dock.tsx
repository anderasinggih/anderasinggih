"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { RAISED } from "./control-classes";

const EASE = [0.16, 1, 0.3, 1] as const;
const FAR = 99999;
const REST = 44;
const PEAK = 58;
const RADIUS = 110;
const PLATE = "82%";
const ICON_SHADOW = "drop-shadow(0 2px 4px rgba(0,0,0,0.35))";

export type DockApp = {
  id: string;
  label: string;
  icon: ReactNode;
  href?: string;
  external?: boolean;
};

export function DockTile({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span aria-hidden className="flex h-full w-full items-center justify-center">
      <span
        className={cn(
          "relative flex items-center justify-center overflow-hidden rounded-[22%] bg-[#181920] text-foreground/90 border border-white/[0.08]",
          className
        )}
        style={{ width: PLATE, height: PLATE }}
      >
        <span className="relative flex">{children}</span>
      </span>
    </span>
  );
}

function DockItem({
  mouseX,
  reduce,
  label,
  hovered,
  active = false,
  onEnter,
  onClick,
  children,
}: {
  mouseX: MotionValue<number>;
  reduce: boolean;
  label: string;
  hovered: boolean;
  active?: boolean;
  onEnter: () => void;
  onClick?: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const dist = useTransform(mouseX, (x: number) => {
    const r = ref.current?.getBoundingClientRect();
    return r ? x - (r.x + r.width / 2) : FAR;
  });

  const raw = useTransform(dist, (d: number) => {
    const t = Math.min(1, Math.abs(d) / RADIUS);
    return REST + (PEAK - REST) * ((1 + Math.cos(Math.PI * t)) / 2);
  });
  const size = useSpring(raw, { mass: 0.1, stiffness: 240, damping: 18 });
  const bounce = useAnimationControls();

  const click = () => {
    if (!reduce) void bounce.start({ y: [0, -12, 0], transition: { duration: 0.4, ease: EASE } });
    onClick?.();
  };

  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      onPointerEnter={onEnter}
      onFocus={onEnter}
      onClick={click}
      className="relative flex flex-col items-center outline-none cursor-pointer"
    >
      <motion.span
        animate={bounce}
        style={{ width: reduce ? REST : size, height: reduce ? REST : size, filter: ICON_SHADOW }}
        className="relative z-10 block overflow-hidden rounded-[12px]"
      >
        {children}
      </motion.span>

      {active && (
        <span
          aria-hidden
          className="absolute -bottom-[2px] left-1/2 z-10 h-[3.5px] w-[3.5px] -translate-x-1/2 rounded-full bg-white shadow-[0_0_6px_#ffffff]"
        />
      )}

      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 10, scaleY: 0.5, x: "-50%" }}
            animate={{ opacity: 1, y: 0, scaleY: 1, x: "-50%" }}
            exit={{ opacity: 0, y: 10, scaleY: 0.5, x: "-50%" }}
            transition={{ duration: 0.22, ease: EASE }}
            style={{ transformOrigin: "bottom center" }}
            className="pointer-events-none absolute -top-10 left-1/2 z-20 whitespace-nowrap rounded-full border border-white/[0.1] bg-[#12131a] px-3 py-1 text-[11px] font-sans font-medium text-white shadow-xl backdrop-blur-md"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

export function MacOsDock({
  items,
  activeIds = [],
  onSelect,
  onCommand,
  className,
}: {
  items: DockApp[];
  activeIds?: string[];
  onSelect?: (item: DockApp) => void;
  onCommand?: () => void;
  className?: string;
}) {
  const reduce = !!useReducedMotion();
  const mouseX = useMotionValue(FAR);
  const [hovered, setHovered] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const copyTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const close = (refocus = false) => {
    setMenuOpen(false);
    if (refocus) slotRef.current?.querySelector("button")?.focus();
  };

  const run = (it: DockApp) => {
    onSelect?.(it);
    close(true);
  };

  const copyLink = () => {
    const done = () => {
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => {
        setCopied(false);
        close(true);
      }, 700);
    };
    const href = typeof location !== "undefined" ? location.href : "";
    navigator.clipboard?.writeText(href).then(done, done) ?? done();
  };

  useEffect(() => {
    if (!menuOpen) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
      const n = Number(e.key);
      if (Number.isInteger(n) && n >= 1 && n <= Math.min(9, items.length)) run(items[n - 1]);
    };
    const down = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", down);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointerdown", down);
    };
  });

  return (
    <div
      ref={rootRef}
      onPointerMove={(e) => {
        if (!reduce && e.pointerType !== "touch") mouseX.set(e.clientX);
      }}
      onPointerLeave={() => {
        mouseX.set(FAR);
        setHovered(null);
      }}
      className={cn(
        "relative flex items-end gap-2.5 rounded-[22px] border border-white/[0.08] bg-[#111218]/85 p-2.5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.65)]",
        className
      )}
    >
      {items.map((it) => (
        <DockItem
          key={it.id}
          mouseX={mouseX}
          reduce={reduce}
          label={it.label}
          hovered={hovered === it.id}
          active={activeIds.includes(it.id)}
          onEnter={() => setHovered(it.id)}
          onClick={() => {
            if (it.href) {
              if (it.external) {
                window.open(it.href, "_blank");
              } else {
                const el = document.querySelector(it.href);
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                } else {
                  window.location.href = it.href;
                }
              }
            }
            onSelect?.(it);
          }}
        >
          {it.icon}
        </DockItem>
      ))}

      <div className="mx-0.5 h-7 w-px self-center bg-white/[0.1]" />

      <div ref={slotRef} className="contents">
        <DockItem
          mouseX={mouseX}
          reduce={reduce}
          label="Menu (⌘K)"
          hovered={hovered === "⌘K" && !menuOpen}
          onEnter={() => setHovered("⌘K")}
          onClick={() => {
            setMenuOpen((o) => !o);
            onCommand?.();
          }}
        >
          <span className="flex h-full w-full items-center justify-center">
            <span
              className={cn(
                "flex items-center justify-center rounded-[22%] text-[11px] font-sans font-medium text-foreground/80 bg-white/[0.06] border border-white/[0.06]",
                RAISED
              )}
              style={{ width: PLATE, height: PLATE }}
            >
              ⌘K
            </span>
          </span>
        </DockItem>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="menu"
            aria-label="Commands"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: reduce ? 0 : 0.2, ease: EASE }}
            className="absolute bottom-full right-0 z-30 mb-3 w-[210px] rounded-[14px] border border-white/[0.1] bg-[#12131b]/95 p-1.5 shadow-2xl backdrop-blur-2xl"
          >
            <div className="px-2 py-1 text-[10px] uppercase font-sans tracking-wider text-white/40">
              Quick Navigation
            </div>
            {items.map((it, i) => (
              <button
                key={it.id}
                type="button"
                role="menuitem"
                onClick={() => {
                  if (it.href) {
                    if (it.external) {
                      window.open(it.href, "_blank");
                    } else {
                      const el = document.querySelector(it.href);
                      if (el) {
                        el.scrollIntoView({ behavior: "smooth" });
                      } else {
                        window.location.href = it.href;
                      }
                    }
                  }
                  run(it);
                }}
                className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[12px] font-sans text-white/80 transition-colors duration-150 hover:bg-white/[0.08] hover:text-white cursor-pointer"
              >
                <span>{it.label}</span>
                {i < 9 && <span className="text-[10px] font-sans text-white/40">{i + 1}</span>}
              </button>
            ))}
            <div className="my-1 h-px bg-white/[0.06]" />
            <button
              type="button"
              role="menuitem"
              onClick={copyLink}
              className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[12px] font-sans text-white/80 transition-colors duration-150 hover:bg-white/[0.08] hover:text-white cursor-pointer"
            >
              <span>{copied ? "Link Copied!" : "Share Profile"}</span>
              {copied && <Check className="h-3.5 w-3.5 text-emerald-400" strokeWidth={2.5} />}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
