import React, { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';
import { ChromeStar } from './chrome-star';
import { useSiteConfig } from '@/data/siteConfig';

export function PagePreloader() {
  const { config } = useSiteConfig();
  const [isExiting, setIsExiting] = useState(false);
  const [isMounted, setIsMounted] = useState(true);

  useEffect(() => {
    if (!config.engine.preloaderEnabled) {
      setIsMounted(false);
      return;
    }

    let hideTimer: ReturnType<typeof setTimeout>;
    let showTimer: ReturnType<typeof setTimeout>;

    const initialTimer = setTimeout(() => {
      setIsExiting(true);
      hideTimer = setTimeout(() => {
        setIsMounted(false);
      }, 700);
    }, 2200);

    const removeStart = router.on('start', () => {
      if (!config.engine.preloaderEnabled) return;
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
  }, [config.engine.preloaderEnabled]);

  if (!config.engine.preloaderEnabled || !isMounted) return null;

  return (
    <aside
      aria-label="Loading"
      aria-hidden={isExiting}
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-[3px] select-none transition-all duration-700 ease-out ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
      }`}
    >
      <div
        className={`relative flex items-center justify-center transition-transform duration-700 ease-out ${
          isExiting ? 'scale-90' : 'scale-100'
        }`}
      >
        <ChromeStar
          className="w-[160px] h-[160px] sm:w-[200px] sm:h-[200px]"
          enableScrollParallax={false}
          interactive={false}
          loadingMode={true}
          isExiting={isExiting}
        />
      </div>
    </aside>
  );
}
