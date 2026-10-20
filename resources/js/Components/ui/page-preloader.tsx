import React, { useEffect, useState } from 'react';
import { ChromeStar } from './chrome-star';
import { ScrambleText } from './scramble-text';

export function PagePreloader() {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isMounted, setIsMounted] = useState(true);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 14) + 6;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(() => {
            setIsMounted(false);
          }, 700);
        }, 220);
      } else {
        setProgress(current);
      }
    }, 60);

    return () => clearInterval(interval);
  }, []);

  if (!isMounted) return null;

  return (
    <aside
      aria-label="System Initializing"
      aria-hidden={isExiting}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black transition-all duration-700 ease-out select-none ${
        isExiting ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      <div className="relative flex flex-col items-center justify-center">
        <div className="relative flex items-center justify-center">
          <ChromeStar
            className="w-[170px] h-[170px] sm:w-[210px] sm:h-[210px]"
            enableScrollParallax={false}
            autoRotateSpeed={0.007}
            interactive={false}
          />
        </div>

        <div className="mt-4 flex flex-col items-center text-center">
          <div className="flex items-baseline gap-1 font-sans text-xs tracking-widest text-white/90">
            <span className="tabular-nums font-medium text-sm">
              {progress.toString().padStart(2, '0')}
            </span>
            <span className="text-[10px] text-white/40">%</span>
          </div>

          <div className="mt-3 h-[1px] w-32 overflow-hidden bg-white/10">
            <div
              className="h-full bg-white transition-all duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="mt-3 font-sans text-[10px] uppercase tracking-[0.25em] text-white/40">
            {progress < 100 ? (
              <ScrambleText text="INITIALIZING SYSTEM" revealDuration={800} trigger="mount" />
            ) : (
              <span className="text-white/80">SYSTEM READY</span>
            )}
          </p>
        </div>
      </div>
    </aside>
  );
}
