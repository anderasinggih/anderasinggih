import React, { useRef, useState } from "react";
import { ScrambleText } from "./scramble-text";

export function ChromeHeadline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState({ x: -500, y: -500 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setIsHovered(true);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative inline-block w-full cursor-default select-none"
    >
      <h1 className="font-sans text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.08] tracking-tight">
        <span
          className="inline transition-all duration-300"
          style={{
            backgroundImage: "linear-gradient(135deg, #ffffff 0%, #f1f5f9 18%, #cbd5e1 32%, #64748b 48%, #cbd5e1 62%, #f8fafc 82%, #ffffff 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Building <ScrambleText text="robust web applications" revealDuration={1200} trigger="both" />{" "}
          <span className="font-script text-3xl sm:text-5xl lg:text-6xl lowercase text-white/90">&</span>{" "}
          maintainable systems.
        </span>
      </h1>

      <div
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-150"
        style={{
          left: `${cursor.x}px`,
          top: `${cursor.y}px`,
          opacity: isHovered ? 1 : 0,
          width: "280px",
          height: "280px",
          background: "radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.6) 28%, rgba(200,225,255,0.2) 50%, transparent 70%)",
          mixBlendMode: "color-dodge",
          filter: "blur(2px)",
        }}
      />

      <div
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-150"
        style={{
          left: `${cursor.x}px`,
          top: `${cursor.y}px`,
          opacity: isHovered ? 1 : 0,
          width: "160px",
          height: "160px",
          background: "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,0.5) 20%, transparent 60%)",
          mixBlendMode: "screen",
          filter: "blur(1px)",
        }}
      />
    </div>
  );
}
