import { Head, Link, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import { ArrowLeft, Globe } from 'lucide-react';
import { PageProps } from '@/types';
import { ScrambleText } from '@/Components/ui/scramble-text';
import { OwnerMenu, StudioSectionId } from '@/Components/owner/OwnerMenu';
import { ThreadsTab } from '@/Components/owner/ThreadsTab';
import { ProjectsSection } from '@/Components/owner/ProjectsSection';
import { CategoriesSection } from '@/Components/owner/CategoriesSection';
import { IdentitySection } from '@/Components/owner/IdentitySection';
import { HeroMetricsSection } from '@/Components/owner/HeroMetricsSection';
import { AboutSection } from '@/Components/owner/AboutSection';
import { AppearanceSection, SystemInfoSection, SystemInfoData } from '@/Components/owner/SystemSection';
import { useSiteConfig, SiteConfig } from '@/data/siteConfig';
import { CategoryItem, ExperienceItem, ProjectDetailData } from '@/types/portfolio';
import { ThreadItem } from '@/types/thread';

interface OwnerSettingsProps extends PageProps {
  systemInfo?: SystemInfoData;
  categories?: CategoryItem[];
  projects?: ProjectDetailData[];
  experiences?: ExperienceItem[];
  threads?: ThreadItem[];
}

const SECTION_TITLES: Record<StudioSectionId, string> = {
  stream: 'Stream',
  projects: 'Projects',
  categories: 'Categories',
  identity: 'Identity & Socials',
  hero: 'Hero & Metrics',
  about: 'About & Experience',
  appearance: 'Footer & Preloader',
  system: 'System Info',
};

export default function Settings({
  systemInfo,
  categories = [],
  projects = [],
  experiences = [],
  threads = [],
}: OwnerSettingsProps) {
  const { config, saveConfig } = useSiteConfig();
  const [formState, setFormState] = useState<SiteConfig>(config);
  const [activeSection, setActiveSection] = useState<StudioSectionId | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setFormState(config);
  }, [config]);

  const handleSaveSettings = () => {
    setSaving(true);
    saveConfig(formState);
    router.post('/owner/settings', formState as any, {
      preserveScroll: true,
      onSuccess: () => {
        setSaving(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      },
      onError: () => {
        setSaving(false);
      },
    });
  };

  const desktopSection: StudioSectionId = activeSection || 'stream';
  const authorName = config.identity.fullName || 'Andera Singgih';
  const authorRole = config.identity.roleTitle || '';
  const authorAvatar = formState.identity.avatar || config.identity.avatar || '';

  const renderSection = (section: StudioSectionId) => {
    switch (section) {
      case 'stream':
        return (
          <ThreadsTab
            threads={threads}
            authorName={authorName}
            authorRole={authorRole}
            authorAvatar={authorAvatar}
          />
        );
      case 'projects':
        return <ProjectsSection projects={projects} />;
      case 'categories':
        return <CategoriesSection categories={categories} />;
      case 'identity':
        return (
          <IdentitySection
            formState={formState}
            setFormState={setFormState}
            onSave={handleSaveSettings}
            saving={saving}
            saved={saved}
          />
        );
      case 'hero':
        return (
          <HeroMetricsSection
            formState={formState}
            setFormState={setFormState}
            onSave={handleSaveSettings}
            saving={saving}
            saved={saved}
          />
        );
      case 'about':
        return (
          <AboutSection
            formState={formState}
            setFormState={setFormState}
            experiences={experiences}
            onSave={handleSaveSettings}
            saving={saving}
            saved={saved}
          />
        );
      case 'appearance':
        return (
          <AppearanceSection
            formState={formState}
            setFormState={setFormState}
            onSave={handleSaveSettings}
            saving={saving}
            saved={saved}
          />
        );
      case 'system':
        return <SystemInfoSection systemInfo={systemInfo} />;
    }
  };

  return (
    <>
      <Head title={`Studio — ${authorName}`} />

      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans pb-16 selection:bg-white selection:text-black">
        <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-black/95 backdrop-blur-md safe-top">
          <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-3.5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 min-w-0">
              {activeSection ? (
                <button
                  type="button"
                  onClick={() => setActiveSection(null)}
                  className="lg:hidden inline-flex items-center gap-1.5 font-sans text-sm text-white/80 hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{SECTION_TITLES[activeSection]}</span>
                </button>
              ) : null}

              <div className={activeSection ? 'hidden lg:flex items-baseline gap-2' : 'flex items-baseline gap-2'}>
                <span className="font-sans text-sm font-semibold tracking-tight text-white">
                  <ScrambleText text="Studio" revealDuration={600} trigger="mount" />
                </span>
                <span className="font-script text-2xl text-white/80 lowercase">
                  owner
                </span>
              </div>
            </div>

            <Link
              href="/"
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.04] px-3.5 font-sans text-xs text-white/85 hover:border-white/35 hover:text-white transition-colors"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>Public Site</span>
            </Link>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-3.5 sm:px-8 lg:px-12 pt-5 sm:pt-8">
          <div className="lg:hidden">
            {activeSection === null ? (
              <OwnerMenu
                activeSection={null}
                onSelect={setActiveSection}
                authorName={authorName}
                authorRole={authorRole}
                authorAvatar={authorAvatar}
                counts={{
                  threads: threads.length,
                  projects: projects.length,
                  categories: categories.length,
                }}
              />
            ) : (
              renderSection(activeSection)
            )}
          </div>

          <div className="hidden lg:grid lg:grid-cols-12 lg:gap-8 items-start">
            <aside className="lg:col-span-4">
              <OwnerMenu
                activeSection={desktopSection}
                onSelect={setActiveSection}
                authorName={authorName}
                authorRole={authorRole}
                authorAvatar={authorAvatar}
                counts={{
                  threads: threads.length,
                  projects: projects.length,
                  categories: categories.length,
                }}
              />
            </aside>
            <section className="lg:col-span-8">
              <div className="mb-5 pb-3 border-b border-white/[0.08]">
                <h1 className="font-sans text-xl font-normal tracking-tight text-white">
                  {SECTION_TITLES[desktopSection]}
                </h1>
              </div>
              {renderSection(desktopSection)}
            </section>
          </div>
        </main>
      </div>
    </>
  );
}
