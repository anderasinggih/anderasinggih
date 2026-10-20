"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface BeamsBackgroundProps {
  children?: React.ReactNode;
  className?: string;
  intensity?: "subtle" | "medium" | "strong";
}

export function BeamsBackground({
  children,
  className,
  intensity = "subtle",
}: BeamsBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const beams = [
      { x: width * 0.15, angle: 35, speed: 0.0006, width: 220, opacity: 0.12, hue: 215 },
      { x: width * 0.45, angle: 25, speed: 0.0004, width: 340, opacity: 0.09, hue: 230 },
      { x: width * 0.75, angle: -30, speed: 0.0007, width: 280, opacity: 0.11, hue: 220 },
      { x: width * 0.90, angle: -40, speed: 0.0005, width: 200, opacity: 0.08, hue: 210 },
    ];

    let t = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const baseGrad = ctx.createRadialGradient(
        width * 0.5,
        0,
        50,
        width * 0.5,
        height * 0.6,
        width * 0.8
      );
      baseGrad.addColorStop(0, "rgba(35, 45, 75, 0.18)");
      baseGrad.addColorStop(0.5, "rgba(15, 20, 35, 0.08)");
      baseGrad.addColorStop(1, "rgba(8, 9, 13, 0)");
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, width, height);

      beams.forEach((beam, idx) => {
        const offset = Math.sin(t * beam.speed * 1000 + idx * 1.5) * 60;
        const currentX = beam.x + offset;
        const length = height * 1.4;

        ctx.save();
        ctx.translate(currentX, -50);
        ctx.rotate((beam.angle * Math.PI) / 180);

        const beamGrad = ctx.createLinearGradient(0, 0, 0, length);
        const alphaMultiplier = intensity === "subtle" ? 0.75 : intensity === "medium" ? 1.1 : 1.5;

        beamGrad.addColorStop(0, `hsla(${beam.hue}, 80%, 75%, ${beam.opacity * alphaMultiplier})`);
        beamGrad.addColorStop(0.35, `hsla(${beam.hue}, 85%, 65%, ${beam.opacity * 0.6 * alphaMultiplier})`);
        beamGrad.addColorStop(0.7, `hsla(${beam.hue}, 70%, 55%, ${beam.opacity * 0.2 * alphaMultiplier})`);
        beamGrad.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = beamGrad;
        ctx.fillRect(-beam.width / 2, 0, beam.width, length);

        ctx.restore();
      });

      t += 0.016;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [reduced, intensity]);

  return (
    <div className={cn("relative min-h-screen w-full overflow-hidden bg-[#08090d]", className)}>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
        aria-hidden="true"
      />
      <div 
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top,transparent_20%,#08090d_85%)]" 
        aria-hidden="true" 
      />
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.035]"
        style={{
          backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}

export function BeamsBackgroundDemo() {
  return <BeamsBackground />;
}
