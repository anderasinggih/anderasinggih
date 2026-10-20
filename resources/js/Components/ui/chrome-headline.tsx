import React, { useRef, useState } from "react";
import { ScrambleText } from "./scramble-text";

export function ChromeHeadline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [angle, setAngle] = useState(175);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const normX = x / rect.width;
    setCoords({ x, y });
    setAngle(155 + normX * 40);
    setIsHovered(true);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setAngle(175);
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
          className="inline transition-all duration-150"
          style={{
            backgroundImage: isHovered
              ? `linear-gradient(${angle}deg, #ffffff 0%, #f1f5f9 22%, #94a3b8 44%, #1a222d 50%, #64748b 56%, #cbd5e1 76%, #ffffff 100%)`
              : "linear-gradient(180deg, #ffffff 0%, #f1f5f9 26%, #94a3b8 46%, #334155 50%, #64748b 54%, #e2e8f0 76%, #ffffff 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Building <ScrambleText text="robust web applications" revealDuration={1200} trigger="both" />{" "}
          <span className="font-script text-3xl sm:text-5xl lg:text-6xl lowercase">&</span>{" "}
          maintainable systems.
        </span>
      </h1>

      <div
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-150"
        style={{
          left: `${coords.x}px`,
          top: `${coords.y}px`,
          opacity: isHovered ? 1 : 0,
        }}
      >
        <div className="relative w-8 h-8 flex items-center justify-center">
          <div className="absolute w-12 h-[1.5px] bg-white blur-[0.5px] rotate-45 shadow-[0_0_8px_#ffffff]" />
          <div className="absolute w-12 h-[1.5px] bg-white blur-[0.5px] -rotate-45 shadow-[0_0_8px_#ffffff]" />
          <div className="absolute w-3.5 h-3.5 bg-white rounded-full blur-[1px] shadow-[0_0_12px_#ffffff]" />
        </div>
      </div>
    </div>
  );
}
