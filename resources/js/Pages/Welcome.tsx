import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useState, useEffect } from 'react';
import { 
  Code2, 
  Server, 
  Workflow, 
  Phone,
  Mail
} from 'lucide-react';

import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { Footer } from '@/Components/ui/footer';
import { MouseTrailCta } from '@/Components/ui/mouse-trail-cta';
import { KpiStrip } from '@/Components/ui/kpi-strip';
import { ProjectCard } from '@/Components/ui/project-card';
import { CapabilityCard, CapabilityData } from '@/Components/ui/capability-card';
import { ScrambleText } from '@/Components/ui/scramble-text';
import { ChromeStar } from '@/Components/ui/chrome-star';
import { useSiteConfig } from '@/data/siteConfig';
import { ThreadItem } from '@/types/thread';
import { formatRelativeDate } from '@/lib/media';

function GithubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

interface WelcomeProps extends PageProps {
  projects?: any[];
  latestThreads?: ThreadItem[];
  metrics?: any[];
  capabilities?: any[];
}

export default function Welcome({ auth, projects: dbProjects, latestThreads = [], metrics: dbMetrics, capabilities: dbCapabilities }: WelcomeProps) {
  const { config } = useSiteConfig();
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  const iconOptions = [
    <Server key="srv" className="h-4 w-4 text-white/80" />,
    <Code2 key="code" className="h-4 w-4 text-white/80" />,
    <Workflow key="wf" className="h-4 w-4 text-white/80" />
  ];

  const activeCapabilities = (dbCapabilities && dbCapabilities.length > 0) ? dbCapabilities : config.capabilities;
  const capabilities: CapabilityData[] = activeCapabilities.map((cap, i) => ({
    title: cap.title,
    description: cap.description,
    icon: iconOptions[i % iconOptions.length],
    tags: cap.tags,
  }));

  const activeMetrics = (dbMetrics && dbMetrics.length > 0) ? dbMetrics : config.metrics;
  const visibleProjects = (dbProjects || []).filter((p) => !p.is_hidden);

  return (
    <>
      <Head title={`${config.identity.fullName} — ${config.identity.roleTitle}`}>
        {config.identity.bio && <meta head-key="description" name="description" content={config.identity.bio.slice(0, 158)} />}
      </Head>

      <div className="relative min-h-screen bg-black text-[#f4f4f7] selection:bg-white selection:text-black font-sans pb-20">
        <MinimalNavbar />

        <main>
        <section id="hero" className="mx-auto max-w-7xl px-3.5 sm:px-8 lg:px-12 pt-14 pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="relative lg:col-span-7 max-w-2xl">
              {!isDesktop && (
                <div className="absolute inset-0 -top-8 -bottom-8 flex items-center justify-center pointer-events-none -z-0 overflow-visible opacity-70">
                  <ChromeStar className="w-[300px] h-[300px] sm:w-[380px] sm:h-[380px]" />
                </div>
              )}

              <div className="relative z-10">
                <p className="mb-4 font-sans text-xs text-white/50">
                  <ScrambleText text={config.hero.topBadge} revealDuration={1000} trigger="mount" />
                </p>

                <h1 className="font-sans text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.08] tracking-tight text-white">
                  {config.hero.headlineLead}{' '}
                  <ScrambleText text={config.hero.headlineScramble} revealDuration={1200} trigger="both" />{' '}
                  <span className="font-script text-3xl sm:text-5xl lg:text-6xl text-white/80 lowercase">&</span>{' '}
                  {config.hero.headlineTail}
                </h1>

                <p className="mt-6 font-sans text-sm sm:text-base leading-7 text-white/75 max-w-xl text-justify">
                  {config.identity.bio}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <MouseTrailCta 
                    label={config.hero.ctaPrimaryLabel} 
                    href="/contact"
                  />
                  <Link
                    href="/projects"
                    className="inline-flex h-11 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] px-6 font-sans text-xs font-semibold text-white/80 transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
                  >
                    <span>{config.hero.ctaSecondaryLabel}</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="hidden lg:flex lg:col-span-5 items-center justify-center">
              {isDesktop && (
                <ChromeStar className="w-full max-w-[520px] lg:max-w-[560px] aspect-square" />
              )}
            </div>
          </div>

          <div className="mt-16">
            <KpiStrip metrics={activeMetrics} />
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-7xl px-3.5 sm:px-8 lg:px-12 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10">
            <div>
              <p className="font-sans text-xs text-white/40 mb-1">
                Portfolio
              </p>
              <h2 className="font-sans text-2xl sm:text-3xl font-normal tracking-tight text-white">
                Selected <span className="font-script text-3xl sm:text-4xl text-white/85 lowercase">work</span>
              </h2>
            </div>
            <Link
              href="/projects"
              className="font-sans text-xs text-white/55 hover:text-white transition-colors"
            >
              View all →
            </Link>
          </div>

          <div className="space-y-10">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} layout="editorial" />
            ))}
          </div>
        </section>

        {latestThreads.length > 0 && (
          <section id="stream" className="mx-auto max-w-7xl px-3.5 sm:px-8 lg:px-12 py-14 border-t border-white/[0.06]">
            <div className="flex items-end justify-between gap-3 mb-8">
              <div>
                <p className="font-sans text-xs text-white/45 mb-1">
                  Stream
                </p>
                <h2 className="font-sans text-2xl sm:text-3xl font-normal tracking-tight text-white">
                  Latest <span className="font-script text-3xl sm:text-4xl text-white/85 lowercase">notes</span>
                </h2>
              </div>
              <Link
                href="/stream"
                className="font-sans text-xs text-white/55 hover:text-white transition-colors"
              >
                View all →
              </Link>
            </div>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {latestThreads.map((item) => (
                <Link
                  key={item.id}
                  href={`/stream/${item.slug}`}
                  className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 py-4 transition-colors hover:bg-white/[0.02]"
                >
                  <div className="min-w-0 flex-1 pr-4">
                    <p className="font-sans text-sm sm:text-base text-white/85 group-hover:text-white transition-colors truncate">
                      {item.title || item.body}
                    </p>
                    {item.title && (
                      <p className="mt-1 font-sans text-xs text-white/50 line-clamp-1">
                        {item.body}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-3 shrink-0 font-sans text-xs text-white/40">
                    {item.topic && <span>{item.topic}</span>}
                    <span>{formatRelativeDate(item.published_at || item.created_at)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section id="stack" className="mx-auto max-w-7xl px-3.5 sm:px-8 lg:px-12 py-16 border-t border-white/[0.06]">
          <div className="mb-10">
            <p className="font-sans text-xs text-white/45 mb-1">
              What I do
            </p>
            <h2 className="font-sans text-2xl sm:text-3xl font-normal tracking-tight text-white">
              Tools & <span className="font-script text-3xl sm:text-4xl text-white/85 lowercase">focus</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {capabilities.map((cap, idx) => (
              <CapabilityCard key={idx} data={cap} />
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-3.5 sm:px-8 lg:px-12 py-20 border-t border-white/[0.06]">
          <div className="rounded-[24px] border border-white/[0.08] bg-[#080808] p-5 sm:p-14 text-center max-w-3xl mx-auto shadow-2xl">
            <p className="font-sans text-xs text-white/50">
              Contact
            </p>
            <h2 className="mt-3 font-sans text-2xl sm:text-4xl font-normal tracking-tight text-white">
              Say <span className="font-script text-4xl sm:text-5xl text-white/85 lowercase">hello</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-white/75 leading-7 text-justify">
              {config.identity.availabilityText || 'Open for fullstack projects and engineering collaborations.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {config.identity.email && (
                <a
                  href={`mailto:${config.identity.email}`}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-6 font-sans text-xs font-semibold text-black shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Mail className="h-4 w-4 text-black" />
                  <span className="whitespace-nowrap">{config.identity.email}</span>
                </a>
              )}

              {config.identity.phone && (
                <a
                  href={`https://wa.me/${config.identity.phone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-6 font-sans text-xs font-semibold text-white transition-all hover:bg-white/[0.12] hover:border-white/40 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Phone className="h-3.5 w-3.5 text-white/80" />
                  <span className="whitespace-nowrap">WhatsApp</span>
                </a>
              )}

              {config.identity.socials?.github && (
                <a
                  href={config.identity.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 font-sans text-xs font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.08] whitespace-nowrap shrink-0"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span className="whitespace-nowrap">GitHub Profile</span>
                </a>
              )}
            </div>
          </div>
        </section>
        </main>

        <div className="mx-auto max-w-7xl px-3.5 sm:px-8 lg:px-12">
          <Footer />
        </div>
      </div>
    </>
  );
}
