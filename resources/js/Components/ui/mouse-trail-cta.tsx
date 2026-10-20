"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type Particle = { x: number; y: number; vx: number; vy: number; born: number; size: number };

const LIFE_MS = 600;
const GRAVITY_R = 140;
const SPAWN_GAP_MS = 28;

export function MouseTrailCta({
  label = "Get in touch",
  href = "#contact",
  className,
  onClick,
}: {
  label?: string;
  href?: string;
  className?: string;
  onClick?: () => void;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pillRef = useRef<HTMLAnchorElement | null>(null);
  const reduced = useReducedMotion() ?? false;

  useEffect(() => {
    if (reduced) return;
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const pill = pillRef.current;
    if (!root || !canvas || !pill) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let running = false;
    let onScreen = true;
    let lastSpawn = 0;
    let charge = 0;
    const particles: Particle[] = [];
    let ink = "rgba(255, 255, 255, 0.85)";

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const r = root.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(root);

    const pillCenter = () => {
      const rr = root.getBoundingClientRect();
      const pr = pill.getBoundingClientRect();
      return { x: pr.left - rr.left + pr.width / 2, y: pr.top - rr.top + pr.height / 2, rx: pr.width / 2 };
    };

    const applyCharge = () => {
      const t = charge;
      pill.style.boxShadow =
        t > 0.02
          ? `0 0 ${Math.round(24 * t)}px rgba(255, 255, 255, ${0.25 * t}), inset 0 1px 0 0 rgba(255, 255, 255, ${0.4 * t})`
          : "";
    };

    const tick = (now: number) => {
      raf = 0;
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = ink;

      const c = pillCenter();
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        const age = (now - p.born) / LIFE_MS;
        if (age >= 1) {
          particles.splice(i, 1);
          continue;
        }
        const dx = c.x - p.x;
        const dy = c.y - p.y;
        const d = Math.hypot(dx, dy);
        if (d < GRAVITY_R && d > 1) {
          const pull = (1 - d / GRAVITY_R) * 0.9;
          p.vx += (dx / d) * pull;
          p.vy += (dy / d) * pull;
        }
        if (d < c.rx + 10) {
          charge = Math.min(1, charge + 0.08);
          particles.splice(i, 1);
          continue;
        }
        p.vx *= 0.92;
        p.vy *= 0.92;
        p.x += p.vx;
        p.y += p.vy;
        const fade = 1 - age;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.4, 0, Math.PI * 2);
        ctx.globalAlpha = 0.15 * fade;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.75, 0, Math.PI * 2);
        ctx.globalAlpha = 0.9 * fade;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      charge = Math.max(0, charge - 0.012);
      applyCharge();

      if (onScreen && (particles.length > 0 || charge > 0.01)) raf = requestAnimationFrame(tick);
      else running = false;
    };

    const ensureLoop = () => {
      if (!running && onScreen) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastSpawn < SPAWN_GAP_MS) return;
      lastSpawn = now;
      const r = root.getBoundingClientRect();
      particles.push({
        x: e.clientX - r.left + (Math.random() - 0.5) * 6,
        y: e.clientY - r.top + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        born: now,
        size: Math.random() < 0.5 ? 1 : 2,
      });
      if (particles.length > 80) particles.shift();
      ensureLoop();
    };

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (!onScreen && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
        running = false;
      } else if (onScreen) ensureLoop();
    });
    io.observe(root);
    root.addEventListener("mousemove", onMove);

    return () => {
      root.removeEventListener("mousemove", onMove);
      io.disconnect();
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <div
      ref={rootRef}
      className={cn("relative flex items-center justify-center overflow-hidden py-3", className)}
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />
      <a
        ref={pillRef}
        href={href}
        onClick={onClick}
        className="relative z-10 inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-7 font-sans text-xs font-semibold uppercase tracking-wider text-black shadow-lg transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
      >
        <span>{label}</span>
        <span className="text-black/60">→</span>
      </a>
    </div>
  );
}
