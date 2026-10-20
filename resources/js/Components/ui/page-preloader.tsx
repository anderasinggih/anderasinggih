import React, { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';
import { ChromeStar } from './chrome-star';

export function PagePreloader() {
  const [isExiting, setIsExiting] = useState(false);
  const [isMounted, setIsMounted] = useState(true);

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout>;
    let showTimer: ReturnType<typeof setTimeout>;

    const initialTimer = setTimeout(() => {
      setIsExiting(true);
      hideTimer = setTimeout(() => {
        setIsMounted(false);
      }, 700);
    }, 1100);

    const removeStart = router.on('start', () => {
      showTimer = setTimeout(() => {
        setIsMounted(true);
        setIsExiting(false);
      }, 200);
    });

    const removeFinish = router.on('finish', () => {
      clearTimeout(showTimer);
      setIsExiting(true);
      hideTimer = setTimeout(() => {
        setIsMounted(false);
      }, 700);
    });

    return () => {
      clearTimeout(initialTimer);
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
      removeStart();
      removeFinish();
    };
  }, []);

  if (!isMounted) return null;

  return (
    <aside
      aria-label="Loading"
      aria-hidden={isExiting}
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-transparent pointer-events-none select-none transition-all duration-700 ease-out ${
        isExiting ? 'opacity-0 scale-90' : 'opacity-100 scale-100'
      }`}
    >
      <div className="relative flex items-center justify-center">
        <ChromeStar
          className="w-[160px] h-[160px] sm:w-[190px] sm:h-[190px]"
          enableScrollParallax={false}
          autoRotateSpeed={0.008}
          interactive={false}
        />
      </div>
    </aside>
  );
}
