import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ThreadMediaItem } from '@/types/thread';
import { isVideoMedia } from '@/lib/media';

interface ThreadMediaGridProps {
  media: ThreadMediaItem[];
}

export function ThreadMediaGrid({ media }: ThreadMediaGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!media || media.length === 0) return null;

  return (
    <>
      {media.length === 1 ? (
        <div className="mt-3">
          {isVideoMedia(media[0].url, media[0].type) ? (
            <video
              src={media[0].url}
              controls
              playsInline
              className="max-h-[540px] max-w-full w-auto h-auto rounded-xl border border-white/[0.1] bg-[#060606]"
            />
          ) : (
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              className="block max-w-full overflow-hidden rounded-xl border border-white/[0.1] bg-[#060606] cursor-pointer text-left"
            >
              <img
                src={media[0].url}
                alt={media[0].alt || 'Stream media'}
                loading="lazy"
                className="block max-h-[540px] max-w-full w-auto h-auto"
              />
            </button>
          )}
        </div>
      ) : (
        <div className="mt-3 flex gap-2 overflow-x-auto scrollbar-none snap-x pb-1">
          {media.map((item, idx) => {
            const isVideo = isVideoMedia(item.url, item.type);
            return (
              <div
                key={`${item.url}-${idx}`}
                onClick={() => !isVideo && setLightboxIndex(idx)}
                className={`shrink-0 snap-start overflow-hidden rounded-xl border border-white/[0.1] bg-[#060606] ${
                  !isVideo ? 'cursor-pointer' : ''
                }`}
              >
                {isVideo ? (
                  <video
                    src={item.url}
                    controls
                    playsInline
                    className="h-[280px] sm:h-[340px] w-auto max-w-[82vw]"
                  />
                ) : (
                  <img
                    src={item.url}
                    alt={item.alt || 'Stream media'}
                    loading="lazy"
                    className="block h-[280px] sm:h-[340px] w-auto max-w-none"
                  />
                )}
              </div>
            );
          })}
        </div>
      )}

      {lightboxIndex !== null && media[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close media"
            className="absolute right-5 top-5 flex size-10 items-center justify-center rounded-full border border-white/15 bg-black text-white/80 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {media.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex - 1 + media.length) % media.length);
                }}
                aria-label="Previous media"
                className="absolute left-5 flex size-10 items-center justify-center rounded-full border border-white/15 bg-black text-white/80 hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % media.length);
                }}
                aria-label="Next media"
                className="absolute right-5 flex size-10 items-center justify-center rounded-full border border-white/15 bg-black text-white/80 hover:text-white cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <img
            src={media[lightboxIndex].url}
            alt={media[lightboxIndex].alt || 'Stream media'}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[94vw] rounded-xl object-contain"
          />
        </div>
      )}
    </>
  );
}
