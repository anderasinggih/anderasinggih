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

  const gridClass = media.length === 1
    ? 'grid-cols-1'
    : 'grid-cols-2';

  return (
    <>
      <div className={`mt-4 grid ${gridClass} gap-2`}>
        {media.map((item, idx) => {
          const isVideo = isVideoMedia(item.url, item.type);
          return (
            <div
              key={`${item.url}-${idx}`}
              onClick={() => !isVideo && setLightboxIndex(idx)}
              className={`relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#060606] ${
                media.length === 1 ? 'max-h-[460px]' : 'aspect-[4/3]'
              } ${!isVideo ? 'cursor-pointer group' : ''}`}
            >
              {isVideo ? (
                <video
                  src={item.url}
                  controls
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={item.url}
                  alt={item.alt || 'Thread media'}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              )}
            </div>
          );
        })}
      </div>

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
            alt={media[lightboxIndex].alt || 'Thread media'}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[92vw] rounded-xl object-contain"
          />
        </div>
      )}
    </>
  );
}
