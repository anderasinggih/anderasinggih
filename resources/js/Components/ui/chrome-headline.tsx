import React, { useRef, useState } from "react";
import { ScrambleText } from "./scramble-text";

export function ChromeHeadline() {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLHeadingElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y });
    setIsHovered(true);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <div className="relative inline-block w-full">
      <h1
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative font-sans text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.08] tracking-tight cursor-default select-none transition-[filter] duration-300 [&_*]:bg-inherit [&_*]:[background-clip:text] [&_*]:[-webkit-background-clip:text] [&_*]:[-webkit-text-fill-color:transparent]"
        style={{
          background: isHovered
            ? `radial-gradient(circle 320px at ${coords.x}% ${coords.y}%, #ffffff 0%, #f1f5f9 16%, #94a3b8 36%, #1a202c 50%, #94a3b8 64%, #e2e8f0 82%, #ffffff 100%)`
            : "linear-gradient(135deg, #ffffff 0%, #e2e8f0 35%, #94a3b8 50%, #e2e8f0 65%, #ffffff 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: isHovered
            ? "drop-shadow(0 0 16px rgba(255, 255, 255, 0.85)) drop-shadow(0 0 35px rgba(215, 235, 255, 0.45))"
            : "drop-shadow(0 0 3px rgba(255, 255, 255, 0.15))",
        }}
      >
        <span>Building </span>
        <ScrambleText text="robust web applications" revealDuration={1200} trigger="both" />
        <span> </span>
        <span className="font-script text-3xl sm:text-5xl lg:text-6xl lowercase">&</span>
        <span> maintainable systems.</span>
      </h1>

      <div
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
        style={{
          left: `${coords.x}%`,
          top: `${coords.y}%`,
          opacity: isHovered ? 1 : 0,
          width: "240px",
          height: "140px",
          background: "radial-gradient(ellipse at center, rgba(255,255,255,0.7) 0%, rgba(220,235,255,0.25) 35%, transparent 70%)",
          filter: "blur(14px)",
          mixBlendMode: "screen",
        }}
      />

      <div
        className="pointer-events-none absolute transition-opacity duration-200"
        style={{
          left: `${coords.x}%`,
          top: `${coords.y}%`,
          opacity: isHovered ? 1 : 0,
          width: "90px",
          height: "2px",
          background: "linear-gradient(90deg, transparent, #ffffff, transparent)",
          boxShadow: "0 0 14px #ffffff, 0 0 4px #ffffff",
          transform: "translate(-50%, -50%) rotate(-25deg)",
        }}
      />

      <div
        className="pointer-events-none absolute transition-opacity duration-200"
        style={{
          left: `${coords.x}%`,
          top: `${coords.y}%`,
          opacity: isHovered ? 1 : 0,
          width: "90px",
          height: "2px",
          background: "linear-gradient(90deg, transparent, #ffffff, transparent)",
          boxShadow: "0 0 14px #ffffff, 0 0 4px #ffffff",
          transform: "translate(-50%, -50%) rotate(65deg)",
        }}
      />
    </div>
  );
}
