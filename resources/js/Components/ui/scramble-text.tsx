"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";

interface ScrambleTextProps {
  text: string;
  className?: string;
  trigger?: "mount" | "hover" | "both";
  revealDuration?: number;
}

const UPPERCASE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE_CHARS = "abcdefghijklmnopqrstuvwxyz";
const NUMBER_CHARS = "0123456789";

function getRandomChar(targetChar: string): string {
  if (/[a-z]/.test(targetChar)) {
    return LOWERCASE_CHARS[Math.floor(Math.random() * LOWERCASE_CHARS.length)];
  }
  if (/[A-Z]/.test(targetChar)) {
    return UPPERCASE_CHARS[Math.floor(Math.random() * UPPERCASE_CHARS.length)];
  }
  if (/[0-9]/.test(targetChar)) {
    return NUMBER_CHARS[Math.floor(Math.random() * NUMBER_CHARS.length)];
  }
  return targetChar;
}

interface CharState {
  current: string;
  isResolved: boolean;
}

export function ScrambleText({
  text,
  className = "",
  trigger = "both",
  revealDuration = 950,
}: ScrambleTextProps) {
  const [chars, setChars] = useState<CharState[]>(() =>
    text.split("").map((c) => ({ current: c, isResolved: true }))
  );
  const isAnimating = useRef(false);
  const frameId = useRef<number | null>(null);

  const startScramble = useCallback(() => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    const length = text.length;
    const startTime = performance.now();
    let lastTick = 0;
    const tickInterval = 42;

    const resolveDelays = text.split("").map((_, i) => {
      const staggered = (i / Math.max(length, 1)) * (revealDuration * 0.65);
      const jitter = Math.random() * (revealDuration * 0.15);
      return staggered + jitter + revealDuration * 0.2;
    });

    const currentChars = text.split("").map((c) => ({
      current: c === " " ? " " : getRandomChar(c),
      isResolved: c === " ",
    }));
    setChars(currentChars);

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const shouldTick = now - lastTick >= tickInterval;

      if (shouldTick) {
        lastTick = now;
      }

      let allResolved = true;
      const nextChars: CharState[] = [];

      for (let i = 0; i < length; i++) {
        const target = text[i];
        if (target === " ") {
          nextChars.push({ current: " ", isResolved: true });
          continue;
        }

        const isResolved = elapsed >= resolveDelays[i];
        if (!isResolved) {
          allResolved = false;
        }

        if (isResolved) {
          nextChars.push({ current: target, isResolved: true });
        } else if (shouldTick) {
          nextChars.push({ current: getRandomChar(target), isResolved: false });
        } else {
          nextChars.push(chars[i] || { current: target, isResolved: false });
        }
      }

      setChars(nextChars);

      if (!allResolved) {
        frameId.current = requestAnimationFrame(animate);
      } else {
        setChars(text.split("").map((c) => ({ current: c, isResolved: true })));
        isAnimating.current = false;
      }
    };

    frameId.current = requestAnimationFrame(animate);
  }, [text, revealDuration]);

  useEffect(() => {
    if (trigger === "mount" || trigger === "both") {
      startScramble();
    }

    return () => {
      if (frameId.current) {
        cancelAnimationFrame(frameId.current);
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
      className={`inline-flex flex-wrap items-baseline font-sans ${className}`}
      onMouseEnter={handleMouseEnter}
    >
      {chars.map((item, index) => {
        if (item.current === " ") {
          return (
            <span key={index} className="inline-block whitespace-pre">
              {" "}
            </span>
          );
        }

        return (
          <span
            key={index}
            style={{
              filter: item.isResolved ? "blur(0px)" : "blur(1.2px)",
              opacity: item.isResolved ? 1 : 0.72,
              transform: item.isResolved ? "translateY(0)" : "translateY(-0.5px)",
              transition: "filter 220ms ease, opacity 220ms ease, transform 200ms ease",
              willChange: "filter, opacity, transform",
            }}
            className="inline-block select-none"
          >
            {item.current}
          </span>
        );
      })}
    </span>
  );
}
