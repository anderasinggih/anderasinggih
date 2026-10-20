"use client";

import React, { useEffect, useRef, useCallback } from "react";

interface ScrambleTextProps {
  text: string;
  className?: string;
  trigger?: "mount" | "hover" | "both";
  staggerMs?: number;
  revealDuration?: number;
}

const NARROW_LOWER = "ijltrf";
const WIDE_LOWER = "wmou";
const NORMAL_LOWER = "abcdefghknpqsvxyz";

const NARROW_UPPER = "IJLT";
const WIDE_UPPER = "WMQO";
const NORMAL_UPPER = "ABCDEFGHKNPRSUVXYZ";

const DIGITS = "0123456789";

function getAestheticChar(target: string): string {
  if (NARROW_LOWER.includes(target)) {
    return NARROW_LOWER[Math.floor(Math.random() * NARROW_LOWER.length)];
  }
  if (WIDE_LOWER.includes(target)) {
    return WIDE_LOWER[Math.floor(Math.random() * WIDE_LOWER.length)];
  }
  if (/[a-z]/.test(target)) {
    return NORMAL_LOWER[Math.floor(Math.random() * NORMAL_LOWER.length)];
  }
  if (NARROW_UPPER.includes(target)) {
    return NARROW_UPPER[Math.floor(Math.random() * NARROW_UPPER.length)];
  }
  if (WIDE_UPPER.includes(target)) {
    return WIDE_UPPER[Math.floor(Math.random() * WIDE_UPPER.length)];
  }
  if (/[A-Z]/.test(target)) {
    return NORMAL_UPPER[Math.floor(Math.random() * NORMAL_UPPER.length)];
  }
  if (/[0-9]/.test(target)) {
    return DIGITS[Math.floor(Math.random() * DIGITS.length)];
  }
  return target;
}

export function ScrambleText({
  text,
  className = "",
  trigger = "both",
  staggerMs = 24,
  revealDuration,
}: ScrambleTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isAnimating = useRef(false);
  const animFrameRef = useRef<number | null>(null);

  const effectiveStagger = revealDuration
    ? Math.max(14, Math.floor(revealDuration / Math.max(text.length, 1)))
    : staggerMs;

  const startScramble = useCallback(() => {
    if (isAnimating.current || !containerRef.current) return;
    isAnimating.current = true;

    const charSpans = containerRef.current.querySelectorAll<HTMLSpanElement>("[data-char-index]");
    if (charSpans.length === 0) {
      isAnimating.current = false;
      return;
    }

    const startTime = performance.now();
    const flipDuration = 120;
    const flipInterval = 38;

    charSpans.forEach((span) => {
      const target = span.getAttribute("data-original-char") || "";
      if (target !== " ") {
        span.style.textShadow = "0 0 5px rgba(255,255,255,0.7)";
        span.style.opacity = "0.9";
        span.style.transition = "text-shadow 260ms ease, opacity 260ms ease";
      }
    });

    const animate = (now: number) => {
      const elapsed = now - startTime;
      let allDone = true;

      charSpans.forEach((span) => {
        const index = Number(span.getAttribute("data-char-index"));
        const target = span.getAttribute("data-original-char") || "";

        if (target === " ") return;

        const charStartTime = index * effectiveStagger;
        const charEndTime = charStartTime + flipDuration;

        if (now < startTime + charStartTime) {
          allDone = false;
          return;
        }

        if (now >= startTime + charEndTime) {
          if (span.textContent !== target) {
            span.textContent = target;
            span.style.textShadow = "none";
            span.style.opacity = "1";
          }
        } else {
          allDone = false;
          const charElapsed = elapsed - charStartTime;
          const tick = Math.floor(charElapsed / flipInterval);
          const currentTickAttr = span.getAttribute("data-current-tick");

          if (currentTickAttr !== String(tick)) {
            span.setAttribute("data-current-tick", String(tick));
            span.textContent = getAestheticChar(target);
          }
        }
      });

      if (!allDone) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        charSpans.forEach((span) => {
          const target = span.getAttribute("data-original-char") || "";
          span.textContent = target;
          span.style.textShadow = "none";
          span.style.opacity = "1";
          span.removeAttribute("data-current-tick");
        });
        isAnimating.current = false;
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);
  }, [effectiveStagger]);

  useEffect(() => {
    if (trigger === "mount" || trigger === "both") {
      const timer = setTimeout(() => {
        startScramble();
      }, 60);
      return () => clearTimeout(timer);
    }

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [startScramble, trigger]);

  const handleMouseEnter = () => {
    if (trigger === "hover" || trigger === "both") {
      startScramble();
    }
  };

  const words = text.split(" ");
  let globalCharIndex = 0;

  return (
    <span
      ref={containerRef}
      className={`inline font-sans ${className}`}
      onMouseEnter={handleMouseEnter}
    >
      {words.map((word, wordIndex) => {
        const wordChars = word.split("");
        const renderedWord = (
          <span key={wordIndex} className="inline-block whitespace-nowrap">
            {wordChars.map((c, cIndex) => {
              const currentIndex = globalCharIndex++;
              return (
                <span
                  key={cIndex}
                  data-char-index={currentIndex}
                  data-original-char={c}
                  className="inline-block select-none"
                >
                  {c}
                </span>
              );
            })}
          </span>
        );

        if (wordIndex < words.length - 1) {
          const spaceIndex = globalCharIndex++;
          return (
            <React.Fragment key={wordIndex}>
              {renderedWord}
              <span
                data-char-index={spaceIndex}
                data-original-char=" "
                className="inline-block"
              >
                {" "}
              </span>
            </React.Fragment>
          );
        }

        return renderedWord;
      })}
    </span>
  );
}
