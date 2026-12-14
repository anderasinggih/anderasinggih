import React, { useState } from 'react';
import { cn } from '@/lib/utils';

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('animate-pulse rounded-md bg-white/[0.04]', className)}
      {...props}
    />
  );
}

interface ImageWithSkeletonProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  containerClassName?: string;
  aspectRatioClassName?: string;
  overlayGradient?: boolean;
}

export function ImageWithSkeleton({
  src,
  alt = 'Asset preview',
  className,
  containerClassName,
  aspectRatioClassName,
  overlayGradient = false,
  ...props
}: ImageWithSkeletonProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={cn('relative w-full overflow-hidden bg-[#040404]', aspectRatioClassName, containerClassName)}>
      {!isLoaded && (
        <div className="absolute inset-0 z-10 animate-pulse bg-white/[0.04]" />
      )}
      <img
        src={src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        className={cn(
          'h-full w-full object-cover transition-opacity duration-700 ease-out',
          isLoaded ? 'opacity-100' : 'opacity-0',
          className
        )}
        {...props}
      />
      {overlayGradient && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent pointer-events-none" />
      )}
    </div>
  );
}

export function ProjectCardSkeleton({ layout = 'editorial' }: { layout?: 'editorial' | 'masonry' | 'compact' }) {
  if (layout === 'compact') {
    return (
      <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#070707] shadow-xl">
        <div className="aspect-[4/3] w-full animate-pulse bg-white/[0.04]" />
        <div className="p-4 space-y-3">
          <div className="flex justify-between items-center">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-3 w-8" />
          </div>
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-full" />
        </div>
      </div>
    );
  }

  if (layout === 'masonry') {
    return (
      <div className="overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#070707] shadow-2xl">
        <div className="aspect-[16/10] w-full animate-pulse bg-white/[0.04]" />
        <div className="p-6 sm:p-7 space-y-4">
          <div className="flex justify-between items-center">
            <Skeleton className="h-3.5 w-24" />
            <Skeleton className="h-3.5 w-12" />
          </div>
          <Skeleton className="h-6 w-4/5" />
          <Skeleton className="h-8 w-full rounded-lg" />
          <div className="space-y-2 pt-1">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-5/6" />
          </div>
          <div className="pt-4 border-t border-white/[0.06] flex justify-between items-center">
            <div className="flex gap-2">
              <Skeleton className="h-5 w-14 rounded" />
              <Skeleton className="h-5 w-16 rounded" />
            </div>
            <Skeleton className="h-4 w-24" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#070707] shadow-xl">
      <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#0c0c0c] px-6 py-3.5">
        <div className="flex items-center gap-3">
          <Skeleton className="h-5 w-28 rounded-full" />
          <Skeleton className="h-4 w-20 hidden sm:block" />
        </div>
        <div className="flex items-center gap-4">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-10" />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row">
        <div className="aspect-[16/10] lg:aspect-auto lg:w-[48%] animate-pulse bg-white/[0.04] border-b lg:border-b-0 lg:border-r border-white/[0.06]" />
        <div className="p-6 sm:p-8 flex-1 space-y-5">
          <div className="flex justify-between items-center">
            <Skeleton className="h-3.5 w-32" />
            <Skeleton className="h-3.5 w-20" />
          </div>
          <Skeleton className="h-7 w-4/5" />
          <Skeleton className="h-10 w-full rounded-lg" />
          <div className="space-y-2 pt-1">
            <Skeleton className="h-3.5 w-full" />
            <Skeleton className="h-3.5 w-11/12" />
            <Skeleton className="h-3.5 w-3/4" />
          </div>
          <div className="flex gap-2 pt-2">
            <Skeleton className="h-6 w-16 rounded" />
            <Skeleton className="h-6 w-20 rounded" />
            <Skeleton className="h-6 w-16 rounded" />
          </div>
          <div className="pt-5 border-t border-white/[0.06] flex justify-between items-center">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-4 w-36 hidden sm:block" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectDetailSkeleton() {
  return (
    <div className="space-y-12">
      <div className="space-y-4 max-w-4xl">
        <Skeleton className="h-4 w-28" />
        <div className="flex items-center gap-3">
          <Skeleton className="h-6 w-32 rounded-full" />
          <Skeleton className="h-4 w-24" />
        </div>
        <Skeleton className="h-12 w-3/4" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-2/3" />
        <div className="flex gap-3 pt-2">
          <Skeleton className="h-10 w-36 rounded-full" />
          <Skeleton className="h-10 w-36 rounded-full" />
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-7 rounded-2xl border border-white/[0.08] bg-[#070707]">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-5 w-24" />
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#070707]">
        <div className="h-12 border-b border-white/[0.06] bg-[#0c0c0c] px-6 flex items-center justify-between">
          <Skeleton className="h-5 w-40 rounded-full" />
          <Skeleton className="h-4 w-28" />
        </div>
        <div className="aspect-[16/9] w-full animate-pulse bg-white/[0.04]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4">
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-7 w-48" />
            <div className="space-y-3">
              <Skeleton className="h-20 w-full rounded-xl" />
              <Skeleton className="h-20 w-full rounded-xl" />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <Skeleton className="h-32 w-full rounded-2xl" />
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
