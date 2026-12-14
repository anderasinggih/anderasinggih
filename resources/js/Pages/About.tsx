import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useState, useEffect } from 'react';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { Footer } from '@/Components/ui/footer';
import { ScrambleText } from '@/Components/ui/scramble-text';
import { 
  Terminal, 
  Cpu, 
  Database, 
  CheckCircle2, 
  Phone, 
  MessageSquare, 
  Maximize2, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Layers
} from 'lucide-react';
import { useSiteConfig, defaultSiteConfig, AboutPhotoItem } from '@/data/siteConfig';
import { ImageWithSkeleton } from '@/Components/ui/skeleton';

interface AboutProps extends PageProps {
  photos?: AboutPhotoItem[];
  aboutContent?: {
    philosophy?: string;
    pillars?: { title: string; description: string; icon: string }[];
    competencies?: string[];
  };
  experiences?: {
    id: number;
    role: string;
    company: string;
    period: string;
    description: string;
    tags: string[];
  }[];
}

export default function About({ auth, photos: propPhotos, aboutContent: propAboutContent, experiences: propExperiences }: AboutProps) {
  const { config } = useSiteConfig();
  const photos = (propPhotos && propPhotos.length > 0 ? propPhotos : config.aboutPhotos) || [];
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const currentPhoto = photos[activePhotoIndex] || photos[0];

  const philosophyText: string = propAboutContent?.philosophy || config.aboutContent?.philosophy || "";
  const pillars = (propAboutContent?.pillars && propAboutContent.pillars.length > 0) ? propAboutContent.pillars : (config.aboutContent?.pillars || []);
  const competencies: string[] = (propAboutContent?.competencies && propAboutContent.competencies.length > 0) ? propAboutContent.competencies : (config.aboutContent?.competencies || []);
  const experiences = (propExperiences && propExperiences.length > 0) ? propExperiences : [];

  const nameParts = (config.identity.fullName || '').trim().split(/\s+/);
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((prev) => (prev !== null && photos.length > 0 ? (prev + 1) % photos.length : null));
      if (e.key === 'ArrowLeft') setLightboxIndex((prev) => (prev !== null && photos.length > 0 ? (prev - 1 + photos.length) % photos.length : null));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, photos.length]);

  return (
    <>
      <Head title={`About ${config.identity.fullName || 'Profile'} — ${config.identity.roleTitle || 'Software Engineer'}`}>
        {config.identity.bio && <meta head-key="description" name="description" content={config.identity.bio.slice(0, 158)} />}
      </Head>
      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans selection:bg-white selection:text-black">
        <MinimalNavbar />

        <main className="mx-auto max-w-7xl px-3.5 sm:px-8 lg:px-12 pt-14 pb-20">
          <div className="max-w-4xl mb-12 sm:mb-14">
            <p className="font-sans text-xs text-white/40 mb-2">
              <ScrambleText text="Engineer Profile" revealDuration={800} trigger="mount" />
            </p>
            <h1 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white">
              About {firstName && <span className="font-script text-4xl sm:text-6xl text-white/85 lowercase">{firstName.toLowerCase()}</span>}{' '}
              {lastName && <ScrambleText text={lastName.toLowerCase()} revealDuration={1000} trigger="both" />}
            </h1>
            {config.identity.bio && (
              <p className="mt-4 font-sans text-base sm:text-lg text-white/70 font-light leading-relaxed text-justify">
                {config.identity.bio}
              </p>
            )}
          </div>

          <div className="mb-20">
            <div className="rounded-2xl border border-white/[0.08] bg-[#070707] overflow-hidden shadow-2xl">
              <div 
                onClick={() => setLightboxIndex(activePhotoIndex)}
                className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10] w-full overflow-hidden bg-[#040404] group cursor-pointer"
              >
                <ImageWithSkeleton
                  key={currentPhoto.url}
                  src={currentPhoto.url}
                  alt={currentPhoto.title}
                  className={`contrast-105 group-hover:scale-105 ${
                    currentPhoto.category?.toUpperCase() === 'PORTRAIT' ? 'object-top' : 'object-center'
                  }`}
                  containerClassName="h-full w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 group-hover:opacity-50 transition-opacity pointer-events-none z-20" />
                
                <div className="absolute top-5 right-5 rounded-full border border-white/20 bg-black/60 p-3 text-white/70 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="h-4 w-4" />
                </div>

                <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="max-w-2xl">
                    <span className="rounded-full border border-white/15 bg-black/60 px-3 py-0.5 text-[10px] text-white/90 font-sans backdrop-blur-md inline-block mb-2">
                      {currentPhoto.category}
                    </span>
                    <div className="font-sans text-xl sm:text-2xl font-normal text-white">
                      {currentPhoto.title}
                    </div>
                    <div className="text-xs sm:text-sm text-white/70 font-light mt-1 line-clamp-2 text-justify">
                      {currentPhoto.caption}
                    </div>
                  </div>

                  <span className="text-xs text-white/50 font-mono self-start sm:self-end bg-black/60 px-3 py-1 rounded-full border border-white/10 backdrop-blur-md">
                    {String(activePhotoIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
                  </span>
                </div>
              </div>

              <div className="p-4 border-t border-white/[0.06] bg-[#050505]">
                <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-none">
                  {photos.map((item: AboutPhotoItem, idx: number) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      className={`relative h-20 w-32 shrink-0 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                        activePhotoIndex === idx
                          ? 'border-white scale-[1.03] shadow-md opacity-100 ring-1 ring-white/50'
                          : 'border-white/10 opacity-40 hover:opacity-80 hover:border-white/30'
                      }`}
                    >
                      <ImageWithSkeleton
                        src={item.url}
                        alt={item.title}
                        containerClassName="h-full w-full"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-20">
            <div className="lg:col-span-8 space-y-8">
              <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-4 sm:p-7 lg:p-9 shadow-xl">
                <div className="text-xs text-white/40 mb-3 font-sans">
                  Engineering Philosophy
                </div>
                <div className="space-y-4 text-sm sm:text-base text-white/65 font-light leading-relaxed text-justify">
                  {philosophyText.split('\n\n').map((para: string, pIdx: number) => (
                    <p key={pIdx}>
                      {para}
                    </p>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {pillars.map((pillar: { title: string; description: string; icon: string }, pilIdx: number) => (
                  <div key={pilIdx} className="rounded-xl border border-white/[0.06] bg-[#070707] p-4 sm:p-5 shadow-lg flex flex-col justify-between">
                    <div>
                      <div className="rounded-full bg-white/[0.06] p-2 w-fit mb-3">
                        {pillar.icon === 'Terminal' && <Terminal className="h-4 w-4 text-white/80" />}
                        {pillar.icon === 'Cpu' && <Cpu className="h-4 w-4 text-white/80" />}
                        {pillar.icon === 'Database' && <Database className="h-4 w-4 text-white/80" />}
                        {pillar.icon !== 'Terminal' && pillar.icon !== 'Cpu' && pillar.icon !== 'Database' && <Layers className="h-4 w-4 text-white/80" />}
                      </div>
                      <h3 className="font-sans text-sm font-medium text-white mb-1.5">{pillar.title}</h3>
                      <p className="text-xs text-white/55 font-light leading-relaxed text-justify">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-8 border-t border-white/[0.08]">
                <div className="flex items-baseline justify-between pb-3 border-b border-white/[0.06] mb-8">
                  <h2 className="font-sans text-xl sm:text-2xl font-normal text-white">
                    Experience <span className="font-script text-2xl sm:text-3xl text-white/80 lowercase">&</span> milestones
                  </h2>
                  {experiences.length > 0 && (
                    <span className="font-sans text-xs text-white/40">
                      {experiences[experiences.length - 1]?.period?.split('—')?.[0]?.trim() || '2019'} — Present
                    </span>
                  )}
                </div>

                <div className="space-y-6 font-sans">
                  {experiences.map((exp: any) => (
                    <div key={exp.id} className="rounded-2xl border border-white/[0.08] bg-[#070707] p-4 sm:p-7 lg:p-8 shadow-xl">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-sans text-white/50 mb-3">
                        <span className="font-medium text-white/90">{exp.role}</span>
                        <span className="font-sans text-[11px] text-white/40">{exp.period}</span>
                      </div>
                      <h3 className="text-lg font-normal text-white">{exp.company}</h3>
                      <p className="mt-3 text-xs sm:text-sm text-white/60 font-light text-justify leading-relaxed">
                        {exp.description}
                      </p>
                      {Array.isArray(exp.tags) && exp.tags.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {exp.tags.map((tag: string) => (
                            <span key={tag} className="rounded border border-white/[0.06] bg-white/[0.02] px-2.5 py-1 text-[11px] text-white/60 font-sans">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-4 sm:p-7 shadow-xl space-y-4">
                <h3 className="font-sans text-base font-normal text-white">
                  Available for Select Engagements
                </h3>
                <p className="text-xs text-white/50 font-light text-justify leading-relaxed">
                  {config.identity.availabilityText || 'Open for technical architecture consultations, fullstack client web systems, and custom operational tools.'}
                </p>
                <Link
                  href="/contact"
                  className="inline-flex h-11 w-full items-center justify-center rounded-full bg-white px-6 font-sans text-xs font-semibold text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Start a Dialogue</span>
                </Link>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-4 sm:p-7 lg:p-8 shadow-xl">
                <div className="text-xs text-white/40 mb-3 font-sans">
                  Core Technical Competencies
                </div>
                <div className="space-y-3 text-xs font-sans text-white/70">
                  {competencies.map((comp: string, compIdx: number) => (
                    <div key={compIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-white/50 shrink-0 mt-0.5" />
                      <span>{comp}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-6 shadow-xl space-y-3">
                <div className="text-xs text-white/40 font-sans">Direct Engineering Channels</div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between py-1 border-b border-white/[0.04]">
                    <span className="text-white/40 font-sans">Location</span>
                    <span className="text-white/80 font-sans">{config.identity.location}</span>
                  </div>
                  <div className="flex items-center justify-between py-1 border-b border-white/[0.04]">
                    <span className="text-white/40 font-sans">WhatsApp</span>
                    <a
                      href={`https://wa.me/${(config.identity.phone || '').replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-sans text-white/90 hover:text-white transition-colors"
                    >
                      WhatsApp
                    </a>
                  </div>
                  <div className="flex items-center justify-between py-1">
                    <span className="text-white/40 font-sans">Email</span>
                    <a
                      href={`mailto:${config.identity.email}`}
                      className="font-mono text-white/90 hover:text-white transition-colors"
                    >
                      {config.identity.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <section className="mt-20 pt-12 border-t border-white/[0.08]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="font-sans text-xs text-white/40 mb-2">
                  <ScrambleText text="Curated Visual Index" revealDuration={700} trigger="mount" />
                </p>
                <h2 className="font-sans text-2xl sm:text-4xl font-normal tracking-tight text-white">
                  Visual <span className="font-script text-3xl sm:text-5xl text-white/80 lowercase">environment</span> & archive
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-white/60 font-light max-w-2xl text-justify">
                  A visual archive exploring hardware telemetry, workstation ergonomics, embedded circuitry, and architectural perspectives.
                </p>
              </div>

              <div className="text-xs text-white/40 font-mono">
                {photos.length} Captured Frames
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {photos.map((item: AboutPhotoItem, idx: number) => (
                <div
                  key={item.id}
                  onClick={() => setLightboxIndex(idx)}
                  className="group rounded-2xl border border-white/[0.08] bg-[#070707] overflow-hidden shadow-lg hover:border-white/20 transition-all cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#040404]">
                    <ImageWithSkeleton
                      src={item.url}
                      alt={item.title}
                      className="contrast-105 group-hover:scale-105"
                      containerClassName="h-full w-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity pointer-events-none z-20" />
                    
                    <div className="absolute top-3 left-3 z-20">
                      <span className="rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 text-[10px] text-white/90 font-sans backdrop-blur-md">
                        {item.category}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3 rounded-full border border-white/15 bg-black/60 p-2 text-white/70 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity z-20">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-sans text-base font-medium text-white group-hover:text-white transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-white/60 font-light text-justify leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <Footer />
        </main>

        {lightboxIndex !== null && photos[lightboxIndex] && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-lg p-4 sm:p-8">
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 rounded-full border border-white/20 bg-white/[0.06] p-2.5 text-white/70 hover:text-white hover:bg-white/15 transition-colors cursor-pointer z-50"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setLightboxIndex((lightboxIndex - 1 + photos.length) % photos.length)}
              className="absolute left-2 sm:left-8 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/60 p-2 sm:p-3 text-white/70 hover:text-white hover:bg-black/80 transition-colors cursor-pointer z-50 backdrop-blur-md"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % photos.length)}
              className="absolute right-2 sm:right-8 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/60 p-2 sm:p-3 text-white/70 hover:text-white hover:bg-black/80 transition-colors cursor-pointer z-50 backdrop-blur-md"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="w-full max-w-5xl flex flex-col items-center px-2 sm:px-0">
              <div className="relative max-h-[65vh] sm:max-h-[80vh] w-full flex items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black">
                <img
                  src={photos[lightboxIndex].url}
                  alt={photos[lightboxIndex].title}
                  className="max-h-[65vh] sm:max-h-[80vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="mt-4 w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-center sm:text-left">
                <div>
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                    <span className="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 text-[11px] text-white/80 font-sans">
                      {photos[lightboxIndex].category}
                    </span>
                    <span className="font-mono text-xs text-white/40">
                      {String(lightboxIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-sans text-base sm:text-lg font-medium text-white">
                    {photos[lightboxIndex].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/60 font-light mt-1 max-w-2xl text-justify">
                    {photos[lightboxIndex].caption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
