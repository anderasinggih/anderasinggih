import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useState, useEffect, useCallback } from 'react';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Layers, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Maximize2,
  Share2,
  Check,
  Play,
  Video
} from 'lucide-react';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { Footer } from '@/Components/ui/footer';
import { ScrambleText } from '@/Components/ui/scramble-text';
import { ProjectGalleryItem } from '@/types/portfolio';
import { isVideoMedia } from '@/lib/media';
import { useSiteConfig } from '@/data/siteConfig';
import { ImageWithSkeleton } from '@/Components/ui/skeleton';

interface ProjectDetailProps extends PageProps {
  slug: string;
  project?: any;
  relatedProjects?: any[];
}

export default function ProjectDetail({ slug, project: dbProject, relatedProjects: dbRelated }: ProjectDetailProps) {
  const { config } = useSiteConfig();
  const project = dbProject;
  const prevProject = (dbRelated && dbRelated.length > 1) ? dbRelated[dbRelated.length - 1] : null;
  const nextProject = (dbRelated && dbRelated.length > 0) ? dbRelated[0] : null;

  const allPhotos: ProjectGalleryItem[] = (() => {
    const list: ProjectGalleryItem[] = [];
    const videoUrl = project.videoUrl || project.video_url;
    if (videoUrl) {
      list.push({
        id: "hero-video",
        url: videoUrl,
        title: project.title,
        caption: project.subtitle || project.description,
        type: 'video'
      });
    }
    if (project.coverImage && project.coverImage !== videoUrl) {
      list.push({
        id: "hero-cover",
        url: project.coverImage,
        title: project.title,
        caption: project.subtitle || project.description,
        type: isVideoMedia(project.coverImage) ? 'video' : 'image'
      });
    }
    if (Array.isArray(project.gallery)) {
      project.gallery.forEach((item: any, idx: number) => {
        if (item && item.url && item.url !== project.coverImage && item.url !== videoUrl) {
          list.push({
            id: item.id || `gallery-${idx}`,
            url: item.url,
            title: item.title || `${project.title} — Item 0${idx + 1}`,
            caption: item.caption || '',
            type: item.type || (isVideoMedia(item.url) ? 'video' : 'image')
          });
        }
      });
    }
    if (list.length === 0 && (project.coverImage || videoUrl)) {
      const fallbackUrl = project.coverImage || videoUrl;
      list.push({
        id: "hero-cover",
        url: fallbackUrl,
        title: project.title,
        caption: project.subtitle,
        type: isVideoMedia(fallbackUrl) ? 'video' : 'image'
      });
    }
    return list;
  })();

  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [slideTouchStart, setSlideTouchStart] = useState<number | null>(null);
  const [slideTouchEnd, setSlideTouchEnd] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  useEffect(() => {
    setCurrentSlide(0);
  }, [slug]);

  const goToNextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % allPhotos.length);
  }, [allPhotos.length]);

  const goToPrevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? allPhotos.length - 1 : prev - 1));
  }, [allPhotos.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const handleSlideTouchStart = (e: React.TouchEvent) => {
    setSlideTouchEnd(null);
    setSlideTouchStart(e.targetTouches[0].clientX);
  };

  const handleSlideTouchMove = (e: React.TouchEvent) => {
    setSlideTouchEnd(e.targetTouches[0].clientX);
  };

  const handleSlideTouchEnd = () => {
    if (slideTouchStart === null || slideTouchEnd === null) return;
    const distance = slideTouchStart - slideTouchEnd;
    const minDistance = 40;
    if (distance > minDistance) {
      goToNextSlide();
    } else if (distance < -minDistance) {
      goToPrevSlide();
    }
    setSlideTouchStart(null);
    setSlideTouchEnd(null);
  };

  const handleCopyLink = useCallback(() => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  }, []);

  const handlePrevPhoto = useCallback(() => {
    setActivePhotoIndex((prev) => {
      if (prev === null) return null;
      const next = prev === 0 ? allPhotos.length - 1 : prev - 1;
      setCurrentSlide(next);
      return next;
    });
  }, [allPhotos.length]);

  const handleNextPhoto = useCallback(() => {
    setActivePhotoIndex((prev) => {
      if (prev === null) return null;
      const next = prev === allPhotos.length - 1 ? 0 : prev + 1;
      setCurrentSlide(next);
      return next;
    });
  }, [allPhotos.length]);

  const handleCloseLightbox = useCallback(() => {
    setActivePhotoIndex(null);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEndX(null);
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return;
    const distance = touchStartX - touchEndX;
    const minDistance = 45;
    if (distance > minDistance) {
      handleNextPhoto();
    } else if (distance < -minDistance) {
      handlePrevPhoto();
    }
    setTouchStartX(null);
    setTouchEndX(null);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePhotoIndex === null) return;
      if (e.key === "Escape") handleCloseLightbox();
      if (e.key === "ArrowLeft") handlePrevPhoto();
      if (e.key === "ArrowRight") handleNextPhoto();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePhotoIndex, handleCloseLightbox, handlePrevPhoto, handleNextPhoto]);

  useEffect(() => {
    if (activePhotoIndex !== null) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [activePhotoIndex]);

  const authorName = config.identity.fullName || '';
  const pageTitle = authorName ? `${project.title} — ${authorName}` : project.title;
  const pageDescription = project.subtitle || project.description || '';
  const coverUrl = project.coverImage || '';

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        {pageDescription && <meta head-key="description" name="description" content={pageDescription} />}
        {authorName && <meta head-key="author" name="author" content={authorName} />}
        <meta head-key="og:type" property="og:type" content="article" />
        {authorName && <meta head-key="og:site_name" property="og:site_name" content={authorName} />}
        <meta head-key="og:title" property="og:title" content={pageTitle} />
        {pageDescription && <meta head-key="og:description" property="og:description" content={pageDescription} />}
        {coverUrl && <meta head-key="og:image" property="og:image" content={coverUrl} />}
        {coverUrl && <meta head-key="og:image:alt" property="og:image:alt" content={project.title} />}
        <meta head-key="twitter:card" name="twitter:card" content="summary_large_image" />
        <meta head-key="twitter:title" name="twitter:title" content={pageTitle} />
        <meta head-key="twitter:description" name="twitter:description" content={pageDescription} />
        {coverUrl && <meta head-key="twitter:image" name="twitter:image" content={coverUrl} />}
      </Head>

      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans pb-24 selection:bg-white selection:text-black">
        <MinimalNavbar />

        <main className="mx-auto max-w-7xl px-3.5 sm:px-8 lg:px-12 pt-14 pb-20">
          <div className="mb-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-sans text-white/50 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Projects</span>
            </Link>
          </div>

          <div className="mb-12 max-w-4xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1 font-sans text-[11px] text-white/70">
                <ScrambleText text={project.category} revealDuration={700} trigger="mount" />
              </span>
              <span className="text-xs font-sans text-white/40">
                Project Details
              </span>
            </div>

            <h1 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-normal leading-[1.1] tracking-tight text-white">
              {project.title}
            </h1>

            <p className="mt-5 font-sans text-base sm:text-lg lg:text-xl text-white/70 font-light leading-relaxed text-justify">
              {project.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center justify-center rounded-full border border-white/20 bg-white px-5 font-sans text-xs font-semibold text-black shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Visit Live Project</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-5 font-sans text-xs font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.08]"
                >
                  <span>Source Repository</span>
                </a>
              )}
              <button
                type="button"
                onClick={handleCopyLink}
                aria-label="Share project link"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 font-sans text-xs font-medium text-white/70 transition-colors hover:border-white/30 hover:bg-white/[0.08] hover:text-white cursor-pointer"
              >
                {copiedLink ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-white" />
                    <span>Project Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5 text-white/60" />
                    <span>Share Project</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 mb-10 sm:mb-14">
            <div className="rounded-xl sm:rounded-2xl border border-white/[0.08] bg-[#070707] p-3.5 sm:p-5 flex flex-col justify-between min-w-0 shadow-lg">
              <span className="text-[11px] sm:text-xs font-sans text-white/40 mb-1">
                Year
              </span>
              <span className="text-xs sm:text-sm lg:text-base font-medium text-white truncate">
                {project.year}
              </span>
            </div>

            <div className="rounded-xl sm:rounded-2xl border border-white/[0.08] bg-[#070707] p-3.5 sm:p-5 flex flex-col justify-between min-w-0 shadow-lg">
              <span className="text-[11px] sm:text-xs font-sans text-white/40 mb-1">
                Engineering Role
              </span>
              <span className="text-xs sm:text-sm lg:text-base font-medium text-white truncate" title={project.role}>
                {project.role}
              </span>
            </div>

            <div className="rounded-xl sm:rounded-2xl border border-white/[0.08] bg-[#070707] p-3.5 sm:p-5 flex flex-col justify-between min-w-0 shadow-lg">
              <span className="text-[11px] sm:text-xs font-sans text-white/40 mb-1">
                Client
              </span>
              <span className="text-xs sm:text-sm lg:text-base font-medium text-white truncate" title={project.client}>
                {project.client}
              </span>
            </div>

            <div className="rounded-xl sm:rounded-2xl border border-white/[0.08] bg-[#070707] p-3.5 sm:p-5 flex flex-col justify-between min-w-0 shadow-lg">
              <span className="text-[11px] sm:text-xs font-sans text-white/40 mb-1">
                Key Stat
              </span>
              <span className="text-xs sm:text-sm lg:text-base font-medium text-white truncate">
                {project.stats?.value || 'Production'}
              </span>
            </div>
          </div>

          <div className="mb-20 -mx-3.5 sm:mx-0">
            <div 
              className="overflow-hidden rounded-none sm:rounded-[22px] border-y sm:border border-white/[0.08] bg-[#070707] sm:shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#0c0c0c] px-4 sm:px-6 py-2.5 sm:py-3.5 gap-3 text-xs font-sans text-white/50 flex-nowrap">
                <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                  <span className="truncate max-w-[130px] sm:max-w-none rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-0.5 text-[10px] text-white/80 shrink-0 font-medium">
                    {project.category}
                  </span>
                  <span className="text-white/30 shrink-0">•</span>
                  <span className="text-[11px] font-mono text-white/80 tracking-wider whitespace-nowrap shrink-0">
                    <span className="hidden sm:inline">
                      {allPhotos[currentSlide] && isVideoMedia(allPhotos[currentSlide]?.url, allPhotos[currentSlide]?.type) ? 'VIDEO ' : 'PHOTO '}
                    </span>
                    {String(currentSlide + 1).padStart(2, '0')} / {String(allPhotos.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  {allPhotos.length > 1 && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={goToPrevSlide}
                        aria-label="Previous slide"
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 hover:border-white/30 hover:text-white transition-colors cursor-pointer shrink-0"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={goToNextSlide}
                        aria-label="Next slide"
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 hover:border-white/30 hover:text-white transition-colors cursor-pointer shrink-0"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setActivePhotoIndex(currentSlide)}
                    title="Inspect HD"
                    aria-label="Inspect photo in high definition"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 hover:border-white/30 hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div 
                className="group relative aspect-[16/9] w-full overflow-hidden bg-[#030303] select-none flex items-center justify-center"
                onTouchStart={handleSlideTouchStart}
                onTouchMove={handleSlideTouchMove}
                onTouchEnd={handleSlideTouchEnd}
              >
                {allPhotos.map((photo, index) => {
                  const isActive = index === currentSlide;
                  const isVideo = isVideoMedia(photo.url, photo.type);
                  return (
                    <div
                      key={photo.id || index}
                      className={`absolute inset-0 transition-opacity duration-700 ease-in-out flex items-center justify-center ${
                        isActive ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
                      }`}
                    >
                      {isVideo ? (
                        <div className="relative w-full h-full bg-black flex items-center justify-center">
                          <video
                            src={photo.url}
                            controls
                            playsInline
                            preload="metadata"
                            className="w-full h-full object-contain bg-black"
                          />
                        </div>
                      ) : (
                        <div
                          onClick={() => setActivePhotoIndex(currentSlide)}
                          className="w-full h-full cursor-pointer flex items-center justify-center"
                        >
                          <img
                            src={photo.url}
                            alt=""
                            aria-hidden="true"
                            className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-15 scale-105 pointer-events-none select-none"
                          />
                          <ImageWithSkeleton
                            src={photo.url}
                            alt={photo.title || project.title}
                            className="w-full h-full object-cover transition-transform duration-700"
                            containerClassName="w-full h-full flex items-center justify-center bg-transparent"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}

                {allPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        goToPrevSlide();
                      }}
                      aria-label="Previous photo"
                      className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white/80 backdrop-blur-md transition-all hover:border-white/40 hover:bg-black/90 hover:text-white hover:scale-105 active:scale-95 cursor-pointer opacity-0 group-hover:opacity-100"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        goToNextSlide();
                      }}
                      aria-label="Next photo"
                      className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white/80 backdrop-blur-md transition-all hover:border-white/40 hover:bg-black/90 hover:text-white hover:scale-105 active:scale-95 cursor-pointer opacity-0 group-hover:opacity-100"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>

              {Boolean(allPhotos[currentSlide]?.caption || (allPhotos[currentSlide]?.title && allPhotos[currentSlide]?.title !== project.title && !/^\d+$/.test(allPhotos[currentSlide]?.title.trim()))) && (
                <div className="border-t border-white/[0.06] bg-[#090909] px-4 sm:px-6 py-2.5 sm:py-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs">
                  {allPhotos[currentSlide]?.title && allPhotos[currentSlide]?.title !== project.title && !/^\d+$/.test(allPhotos[currentSlide]?.title.trim()) && (
                    <span className="font-sans text-[11px] sm:text-xs font-medium text-white/90 shrink-0">
                      {allPhotos[currentSlide].title}
                    </span>
                  )}
                  {allPhotos[currentSlide]?.caption && (
                    <span className="font-sans text-[11px] text-white/60 font-light text-justify sm:text-left leading-relaxed">
                      {allPhotos[currentSlide].caption}
                    </span>
                  )}
                </div>
              )}

              {allPhotos.length > 1 && (
                <div className="border-t border-white/[0.06] bg-[#0a0a0a] px-4 sm:px-6 py-3 sm:py-4">
                  <div className="flex items-center justify-between text-[11px] font-sans text-white/40 mb-2.5">
                    <span>GALLERY ({allPhotos.length})</span>
                    <span className="hidden sm:inline">Use arrows or click thumbnail to view</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-1 scroll-smooth snap-x scrollbar-none">
                    {allPhotos.map((photo, idx) => {
                      const isActive = idx === currentSlide;
                      const isVideo = isVideoMedia(photo.url, photo.type);
                      return (
                        <button
                          key={photo.id || idx}
                          type="button"
                          onClick={() => goToSlide(idx)}
                          className={`group relative shrink-0 aspect-[16/10] w-16 sm:w-24 overflow-hidden rounded-lg border transition-all cursor-pointer snap-start bg-black flex items-center justify-center ${
                            isActive
                              ? 'border-white ring-1 ring-white/60 opacity-100 scale-[1.02]'
                              : 'border-white/10 opacity-40 hover:opacity-85 hover:border-white/30'
                          }`}
                        >
                          {isVideo ? (
                            <div className="relative h-full w-full bg-[#0a0a0a] flex items-center justify-center">
                              <video
                                src={photo.url}
                                muted
                                preload="metadata"
                                className="h-full w-full object-cover opacity-60"
                              />
                              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                                <Play className="h-3.5 w-3.5 fill-white text-white drop-shadow" />
                              </div>
                            </div>
                          ) : (
                            <img
                              src={photo.url}
                              alt={photo.title || `Thumbnail 0${idx + 1}`}
                              className="h-full w-full object-cover"
                              loading="lazy"
                            />
                          )}
                          <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1 font-sans text-[9px] text-white/90">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16 mb-20">
            <div className="lg:col-span-2 space-y-12">
              {((project.overview && project.overview.length > 0) || project.description) && (
                <section>
                  <h2 className="font-sans text-xl sm:text-2xl font-normal text-white mb-5">
                    Overview <span className="font-script text-2xl sm:text-3xl text-white/80 lowercase">&</span> architectural context
                  </h2>
                  <div className="space-y-4">
                    {project.overview && project.overview.length > 0 ? (
                      project.overview.map((para: string, idx: number) => (
                        <p key={idx} className="font-sans text-sm sm:text-base text-white/65 font-light leading-relaxed text-justify">
                          {para}
                        </p>
                      ))
                    ) : project.description ? (
                      <p className="font-sans text-sm sm:text-base text-white/65 font-light leading-relaxed text-justify">
                        {project.description}
                      </p>
                    ) : null}
                  </div>
                </section>
              )}

              {project.challenges && project.challenges.length > 0 && (
                <section>
                  <h2 className="font-sans text-xl sm:text-2xl font-normal text-white mb-5">
                    Engineering <span className="font-script text-2xl sm:text-3xl text-white/80 lowercase">challenges</span>
                  </h2>
                  <div className="space-y-3">
                    {project.challenges.map((item: string, idx: number) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-white/[0.06] bg-[#070707] p-4 sm:p-5 shadow-lg"
                      >
                        <div className="font-sans text-xs text-white/40 mb-1">
                          Challenge 0{idx + 1}
                        </div>
                        <p className="font-sans text-xs sm:text-sm text-white/70 font-light text-justify leading-relaxed">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {project.solutions && project.solutions.length > 0 && (
                <section>
                  <h2 className="font-sans text-xl sm:text-2xl font-normal text-white mb-5">
                    Applied <span className="font-script text-2xl sm:text-3xl text-white/80 lowercase">solutions</span>
                  </h2>
                  <div className="space-y-3">
                    {project.solutions.map((item: string, idx: number) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-white/[0.06] bg-[#070707] p-4 sm:p-5 shadow-lg flex items-start gap-4"
                      >
                        <div className="rounded-full bg-white/[0.06] p-1.5 mt-0.5 shrink-0">
                          <CheckCircle2 className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <div className="font-sans text-xs text-white/40 mb-1">
                            Solution 0{idx + 1}
                          </div>
                          <p className="font-sans text-xs sm:text-sm text-white/70 font-light text-justify leading-relaxed">
                            {item}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <div className="space-y-6 sm:space-y-8">
              {project.impact && (
                <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-4 sm:p-6 lg:p-7 shadow-xl">
                  <div className="text-xs text-white/40 mb-3 font-sans">
                    Client Impact
                  </div>
                  <div className="text-sm font-medium text-white leading-relaxed">
                    {project.impact}
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-white/50">
                    <span>{project.stats?.label || 'Impact'}</span>
                    <span className="text-white font-medium">{project.stats?.value || 'Production'}</span>
                  </div>
                </div>
              )}

              {project.stack && project.stack.length > 0 && (
                <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-4 sm:p-6 lg:p-7 shadow-xl">
                  <h3 className="font-sans text-xs text-white/50 mb-5">
                    Technical Stack
                  </h3>
                  <div className="space-y-5">
                    {project.stack.map((item: any, idx: number) => (
                      <div key={idx} className="border-b border-white/[0.04] pb-4 last:border-none last:pb-0">
                        <div className="text-xs sm:text-sm font-medium text-white">
                          {item.name}
                        </div>
                        <div className="text-[11px] sm:text-xs text-white/50 font-light mt-1 text-justify leading-relaxed">
                          {item.description}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-4 sm:p-6 lg:p-7 text-center shadow-xl">
                <h3 className="font-sans text-base font-normal text-white">
                  Engage for High-Impact Projects
                </h3>
                <p className="mt-2 text-xs text-white/50 font-light leading-relaxed text-justify">
                  Have an architecture, fullstack system, or bespoke design requirement? Let's discuss your timeline and execution plan.
                </p>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-white px-5 font-sans text-xs font-semibold text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Start a Conversation</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-white/[0.08] pt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.id}`}
                className="group inline-flex items-center gap-3 text-left w-full sm:w-auto"
              >
                <div className="rounded-full border border-white/10 bg-white/[0.04] p-2 text-white/50 group-hover:border-white/30 group-hover:text-white transition-all shrink-0">
                  <ChevronLeft className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[11px] text-white/40 font-sans">
                    Previous Project
                  </div>
                  <div className="font-sans text-sm font-medium text-white group-hover:text-white/80 transition-colors">
                    {prevProject.title}
                  </div>
                </div>
              </Link>
            ) : (
              <Link
                href="/projects"
                className="font-sans text-xs text-white/50 hover:text-white transition-colors"
              >
                All Projects
              </Link>
            )}

            <Link
              href="/projects"
              className="hidden sm:inline-block font-sans text-xs text-white/40 hover:text-white transition-colors"
            >
              All Projects
            </Link>

            {nextProject && (
              <Link
                href={`/projects/${nextProject.id}`}
                className="group inline-flex items-center justify-end gap-3 text-right w-full sm:w-auto"
              >
                <div>
                  <div className="text-[11px] text-white/40 font-sans">
                    Next Project
                  </div>
                  <div className="font-sans text-sm font-medium text-white group-hover:text-white/80 transition-colors">
                    {nextProject.title}
                  </div>
                </div>
                <div className="rounded-full border border-white/10 bg-white/[0.04] p-2 text-white/50 group-hover:border-white/30 group-hover:text-white transition-all shrink-0">
                  <ChevronRight className="h-4 w-4" />
                </div>
              </Link>
            )}
          </div>

          <Footer />
        </main>

        {activePhotoIndex !== null && (
          <div 
            role="dialog"
            aria-modal="true"
            onClick={handleCloseLightbox}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/98 backdrop-blur-2xl p-2 sm:p-6 animate-in fade-in duration-200 select-none cursor-zoom-out"
          >
            <div 
              onClick={(e) => e.stopPropagation()}
              className="absolute top-3 sm:top-5 left-3 sm:left-6 right-3 sm:right-6 flex items-center justify-between text-xs font-sans text-white/60 z-30 cursor-default"
            >
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-mono text-white tracking-wider">
                  {String(activePhotoIndex + 1).padStart(2, '0')} / {String(allPhotos.length).padStart(2, '0')}
                </span>
                {allPhotos[activePhotoIndex].title && allPhotos[activePhotoIndex].title !== project.title && !/^\d+$/.test(allPhotos[activePhotoIndex].title.trim()) && (
                  <span className="hidden sm:inline font-medium text-white truncate max-w-md">
                    {allPhotos[activePhotoIndex].title}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={handleCloseLightbox}
                aria-label="Close Lightbox"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all hover:bg-white hover:text-black cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {allPhotos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrevPhoto();
                  }}
                  aria-label="Previous photo"
                  className="flex absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-30 h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-all hover:bg-white hover:text-black cursor-pointer backdrop-blur-md shadow-2xl"
                >
                  <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNextPhoto();
                  }}
                  aria-label="Next photo"
                  className="flex absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-30 h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-all hover:bg-white hover:text-black cursor-pointer backdrop-blur-md shadow-2xl"
                >
                  <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
                </button>
              </>
            )}

            <div 
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-center w-full h-full max-h-[94vh] max-w-[98vw] z-10 cursor-default p-1 sm:p-4"
            >
              {allPhotos[activePhotoIndex] && isVideoMedia(allPhotos[activePhotoIndex].url, allPhotos[activePhotoIndex].type) ? (
                <video
                  key={allPhotos[activePhotoIndex].url}
                  src={allPhotos[activePhotoIndex].url}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[90vh] sm:max-h-[92vh] max-w-full w-auto h-auto object-contain select-none shadow-2xl rounded"
                />
              ) : (
                <img
                  key={allPhotos[activePhotoIndex].url}
                  src={allPhotos[activePhotoIndex].url}
                  alt={allPhotos[activePhotoIndex].title || project.title}
                  className="max-h-[90vh] sm:max-h-[92vh] max-w-full w-auto h-auto object-contain animate-in fade-in zoom-in-95 duration-200 select-none shadow-2xl rounded"
                />
              )}

              {allPhotos[activePhotoIndex].caption && (
                <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-auto sm:max-w-xl text-center px-4 py-2 rounded-xl bg-black/80 border border-white/10 backdrop-blur-md z-30">
                  <p className="text-xs text-white/80 font-light leading-relaxed">
                    {allPhotos[activePhotoIndex].caption}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
