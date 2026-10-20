"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";

interface ScrambleTextProps {
  text: string;
  className?: string;
  trigger?: "mount" | "hover" | "both";
  speed?: number;
  revealDuration?: number;
  characterSet?: string;
}

const DEFAULT_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789$#@%&*<>[]{}";

export function ScrambleText({
  text,
  className = "",
  trigger = "both",
  speed = 35,
  revealDuration = 1200,
  characterSet = DEFAULT_CHARS,
}: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const isAnimating = useRef(false);
  const frameRef = useRef<number | null>(null);

  const startScramble = useCallback(() => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    const startTime = performance.now();
    const length = text.length;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / revealDuration, 1);
      const revealedCount = Math.floor(progress * length);

      let result = "";
      for (let i = 0; i < length; i++) {
        if (text[i] === " ") {
          result += " ";
        } else if (i < revealedCount) {
          result += text[i];
        } else {
          const randomIndex = Math.floor(Math.random() * characterSet.length);
          result += characterSet[randomIndex];
        }
      }

      setDisplayText(result);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        setDisplayText(text);
        isAnimating.current = false;
      }
    };

    frameRef.current = requestAnimationFrame(animate);
  }, [text, revealDuration, characterSet]);

  useEffect(() => {
    if (trigger === "mount" || trigger === "both") {
      startScramble();
    }

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [startScramble, trigger]);

  const handleMouseEnter = () => {
    if (trigger === "hover" || trigger === "both") {
      startScramble();
    }
  };

  return (
    <span
      className={`inline-block font-sans ${className}`}
      onMouseEnter={handleMouseEnter}
    >
      {displayText}
    </span>
  );
}
