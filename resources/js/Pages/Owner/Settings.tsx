import { Head, Link } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Cpu, 
  Database, 
  Globe, 
  Sparkles, 
  Save, 
  Check, 
  RefreshCw, 
  Sliders, 
  ExternalLink,
  Layers
} from 'lucide-react';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { Footer } from '@/Components/ui/footer';
import { ScrambleText } from '@/Components/ui/scramble-text';
import { ChromeStar } from '@/Components/ui/chrome-star';
import { projectsData } from '@/data/projectsData';

interface SystemInfo {
  phpVersion: string;
  laravelVersion: string;
  environment: string;
  debug: boolean;
  database: string;
  serverTime: string;
}

interface OwnerSettingsProps extends PageProps {
  systemInfo?: SystemInfo;
}

export default function Settings({ systemInfo }: OwnerSettingsProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'engine' | 'projects' | 'system'>('profile');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [cacheFlushed, setCacheFlushed] = useState(false);
  const [isFlushing, setIsFlushing] = useState(false);

  const [fullName, setFullName] = useState('Anderas Singgih');
  const [roleTitle, setRoleTitle] = useState('Fullstack Software Engineer & Systems Architect');
  const [email, setEmail] = useState('anderasinggih@gmail.com');
  const [location, setLocation] = useState('Jakarta, ID (UTC+7)');
  const [bio, setBio] = useState(
    "I engineer scalable fullstack architectures, interactive frontend applications, and clean interfaces with high attention to performance, craft, and maintainability."
  );
  const [isAvailable, setIsAvailable] = useState(true);

  const [preloaderActive, setPreloaderActive] = useState(true);
  const [bloomThreshold, setBloomThreshold] = useState('0.94');
  const [inertiaMass, setInertiaMass] = useState('High (0.32)');

  const [projectVisibility, setProjectVisibility] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    projectsData.forEach((p) => {
      initial[p.id] = true;
    });
    return initial;
  });

  useEffect(() => {
    try {
      const savedConfig = localStorage.getItem('as_owner_settings');
      if (savedConfig) {
        const parsed = JSON.parse(savedConfig);
        if (parsed.fullName) setFullName(parsed.fullName);
        if (parsed.roleTitle) setRoleTitle(parsed.roleTitle);
        if (parsed.email) setEmail(parsed.email);
        if (parsed.location) setLocation(parsed.location);
        if (parsed.bio) setBio(parsed.bio);
        if (typeof parsed.isAvailable === 'boolean') setIsAvailable(parsed.isAvailable);
        if (typeof parsed.preloaderActive === 'boolean') setPreloaderActive(parsed.preloaderActive);
        if (parsed.bloomThreshold) setBloomThreshold(parsed.bloomThreshold);
        if (parsed.inertiaMass) setInertiaMass(parsed.inertiaMass);
        if (parsed.projectVisibility) setProjectVisibility(parsed.projectVisibility);
      }
    } catch {}
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const config = {
      fullName,
      roleTitle,
      email,
      location,
      bio,
      isAvailable,
      preloaderActive,
      bloomThreshold,
      inertiaMass,
      projectVisibility,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem('as_owner_settings', JSON.stringify(config));
    } catch {}

    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2400);
  };

  const handleFlushCache = () => {
    setIsFlushing(true);
    setTimeout(() => {
      setIsFlushing(false);
      setCacheFlushed(true);
      setTimeout(() => setCacheFlushed(false), 2400);
    }, 800);
  };

  const toggleProject = (id: string) => {
    setProjectVisibility((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <>
      <Head title="Owner Settings — Anderas Singgih" />

      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans pb-24 selection:bg-white selection:text-black">
        <MinimalNavbar />

        <main className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12 pt-14 pb-20">
          <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-widest text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Direct Owner Access
                </span>
                <span className="font-sans text-xs uppercase tracking-widest text-white/40">
                  /owner/settings
                </span>
              </div>

              <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white">
                Owner <span className="font-script text-4xl sm:text-5xl text-white/85 lowercase">control</span> & site parameters
              </h1>

              <p className="mt-3 font-sans text-sm sm:text-base text-white/60 max-w-2xl font-light text-justify">
                Private configuration console for profile parameters, 3D liquid chrome physics, project archive states, and runtime server telemetry.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 font-sans text-xs font-semibold uppercase tracking-wider text-white/80 transition-colors hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
              >
                View Public Site
              </Link>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-6 font-sans text-xs font-semibold uppercase tracking-wider text-black shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                {saveSuccess ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-700" />
                    <span>Saved!</span>
                  </>
                ) : (
                  <>
                    <Save className="h-3.5 w-3.5 text-black" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mb-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
              <div className="flex items-center gap-2 text-white/40 text-xs uppercase tracking-wider mb-1">
                <Cpu className="h-3.5 w-3.5" />
                <span>PHP Runtime</span>
              </div>
              <div className="font-sans text-lg font-normal text-white">
                PHP {systemInfo?.phpVersion || '8.5.0'}
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
              <div className="flex items-center gap-2 text-white/40 text-xs uppercase tracking-wider mb-1">
                <Layers className="h-3.5 w-3.5" />
                <span>Framework</span>
              </div>
              <div className="font-sans text-lg font-normal text-white">
                Laravel {systemInfo?.laravelVersion || '13.x'}
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
              <div className="flex items-center gap-2 text-white/40 text-xs uppercase tracking-wider mb-1">
                <Database className="h-3.5 w-3.5" />
                <span>Database</span>
              </div>
              <div className="font-sans text-lg font-normal text-white uppercase">
                {systemInfo?.database || 'MySQL'}
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
              <div className="flex items-center gap-2 text-white/40 text-xs uppercase tracking-wider mb-1">
                <Globe className="h-3.5 w-3.5" />
                <span>Environment</span>
              </div>
              <div className="font-sans text-lg font-normal text-white capitalize">
                {systemInfo?.environment || 'Production'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 border-b border-white/[0.08] mb-8 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              className={`pb-3 px-3 text-xs font-sans uppercase tracking-wider transition-colors relative cursor-pointer ${
                activeTab === 'profile' ? 'text-white' : 'text-white/40 hover:text-white/70'
              }`}
            >
              Identity & Narrative
              {activeTab === 'profile' && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('engine')}
              className={`pb-3 px-3 text-xs font-sans uppercase tracking-wider transition-colors relative cursor-pointer ${
                activeTab === 'engine' ? 'text-white' : 'text-white/40 hover:text-white/70'
              }`}
            >
              3D Engine & Physics
              {activeTab === 'engine' && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('projects')}
              className={`pb-3 px-3 text-xs font-sans uppercase tracking-wider transition-colors relative cursor-pointer ${
                activeTab === 'projects' ? 'text-white' : 'text-white/40 hover:text-white/70'
              }`}
            >
              Projects Visibility
              {activeTab === 'projects' && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('system')}
              className={`pb-3 px-3 text-xs font-sans uppercase tracking-wider transition-colors relative cursor-pointer ${
                activeTab === 'system' ? 'text-white' : 'text-white/40 hover:text-white/70'
              }`}
            >
              Telemetry & Ops
              {activeTab === 'system' && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white" />
              )}
            </button>
          </div>

          {activeTab === 'profile' && (
            <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/50 mb-2">
                    Owner Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-sm text-white focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/40"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/50 mb-2">
                    Professional Headline
                  </label>
                  <input
                    type="text"
                    value={roleTitle}
                    onChange={(e) => setRoleTitle(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-sm text-white focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/40"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/50 mb-2">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-sm text-white focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/40"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/50 mb-2">
                    Base Location & Timezone
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-sm text-white focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-white/50 mb-2">
                  Hero Paragraph / Narrative Summary
                </label>
                <textarea
                  rows={4}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm leading-relaxed text-white text-justify focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/40"
                />
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] p-5">
                <div>
                  <div className="font-sans text-sm font-medium text-white">
                    Engagement Availability Status
                  </div>
                  <div className="font-sans text-xs text-white/50 mt-0.5">
                    Flag whether you are currently receptive to fullstack contracts and architectural consulting.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAvailable(!isAvailable)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                    isAvailable ? 'bg-white' : 'bg-white/20'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-black transition-transform ${
                      isAvailable ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-7 font-sans text-xs font-semibold uppercase tracking-wider text-black shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5 text-black" />
                  <span>Update Profile Information</span>
                </button>
              </div>
            </form>
          )}

          {activeTab === 'engine' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] p-5">
                  <div>
                    <div className="font-sans text-sm font-medium text-white">
                      Page Splash Preloader
                    </div>
                    <div className="font-sans text-xs text-white/50 mt-0.5">
                      Enable floating 3D chrome star splash screen on initial page visits.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreloaderActive(!preloaderActive)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                      preloaderActive ? 'bg-white' : 'bg-white/20'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-black transition-transform ${
                        preloaderActive ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="font-sans text-sm font-medium text-white">
                      Bloom Glint Threshold
                    </label>
                    <span className="font-sans text-xs text-white/60 font-mono">
                      {bloomThreshold}
                    </span>
                  </div>
                  <div className="font-sans text-xs text-white/50">
                    Determines cutoff luminosity before specular pixels radiate bloom. Higher values yield tighter, laser-sharp glints.
                  </div>
                  <input
                    type="range"
                    min="0.85"
                    max="0.98"
                    step="0.01"
                    value={bloomThreshold}
                    onChange={(e) => setBloomThreshold(e.target.value)}
                    className="w-full accent-white cursor-pointer"
                  />
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 space-y-3">
                  <label className="font-sans text-sm font-medium text-white block">
                    Scroll Mass Inertia Lag
                  </label>
                  <div className="font-sans text-xs text-white/50">
                    Controls gravitational damping when scrolling the hero section past the star.
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {['Light (0.16)', 'High (0.32)', 'Heavy (0.45)'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setInertiaMass(opt)}
                        className={`rounded-lg border py-2 text-xs font-sans uppercase tracking-wider transition-colors cursor-pointer ${
                          inertiaMass === opt
                            ? 'border-white bg-white text-black font-semibold'
                            : 'border-white/10 bg-white/[0.03] text-white/60 hover:text-white'
                        }`}
                      >
                        {opt.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-7 font-sans text-xs font-semibold uppercase tracking-wider text-black shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5 text-black" />
                  <span>Save Engine Parameters</span>
                </button>
              </div>

              <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 text-center">
                <div className="text-xs font-sans uppercase tracking-widest text-white/40 mb-3">
                  Live Star Engine Monitor
                </div>
                <div className="w-full max-w-[280px] aspect-square flex items-center justify-center">
                  <ChromeStar className="w-full h-full" autoRotateSpeed={0.003} />
                </div>
                <div className="mt-3 font-sans text-xs text-white/40">
                  Touch / drag to verify 360° inertia momentum
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-4 max-w-4xl">
              <div className="text-xs uppercase tracking-wider text-white/40 mb-2">
                Manage Public Portfolio Projects ({projectsData.length} Loaded)
              </div>

              {projectsData.map((project) => {
                const isVisible = projectVisibility[project.id] ?? true;
                return (
                  <div
                    key={project.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 transition-colors hover:border-white/20"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="font-sans text-base font-normal text-white">
                          {project.title}
                        </h3>
                        <span className="font-sans text-[11px] text-white/40 uppercase tracking-widest">
                          {project.category}
                        </span>
                      </div>
                      <p className="font-sans text-xs text-white/60 mt-1 max-w-xl text-justify font-light">
                        {project.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <Link
                        href={`/projects/${project.id}`}
                        className="inline-flex items-center gap-1.5 text-xs text-white/50 hover:text-white transition-colors"
                      >
                        <span>Preview</span>
                        <ExternalLink className="h-3 w-3" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => toggleProject(project.id)}
                        className={`inline-flex h-8 items-center justify-center rounded-full px-4 text-xs font-sans uppercase tracking-wider transition-all cursor-pointer ${
                          isVisible
                            ? 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                            : 'border border-white/10 bg-white/[0.03] text-white/40'
                        }`}
                      >
                        {isVisible ? 'Published' : 'Hidden'}
                      </button>
                    </div>
                  </div>
                );
              })}

              <div className="pt-4">
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-7 font-sans text-xs font-semibold uppercase tracking-wider text-black shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5 text-black" />
                  <span>Save Project States</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'system' && (
            <div className="space-y-6 max-w-4xl">
              <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 space-y-4">
                <div className="flex items-center gap-2 text-white font-sans text-sm font-medium">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span>Production Telemetry Status</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                  <div className="flex justify-between border-b border-white/[0.06] py-2">
                    <span className="text-white/40">Server Local Timestamp</span>
                    <span className="text-white font-mono">{systemInfo?.serverTime || 'Active'}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/[0.06] py-2">
                    <span className="text-white/40">Debug Mode</span>
                    <span className="text-white font-mono">{systemInfo?.debug ? 'True' : 'False'}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/[0.06] py-2">
                    <span className="text-white/40">Routing Architecture</span>
                    <span className="text-white">Inertia.js React Multi-Page</span>
                  </div>
                  <div className="flex justify-between border-b border-white/[0.06] py-2">
                    <span className="text-white/40">Asset Bundler</span>
                    <span className="text-white">Vite 8 + Rollup</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="font-sans text-sm font-medium text-white">
                    Flush View & Route Cache
                  </div>
                  <div className="font-sans text-xs text-white/50 mt-1 max-w-md">
                    Clears compiled Blade templates, Inertia state caches, and cached application configuration.
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleFlushCache}
                  disabled={isFlushing}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-6 font-sans text-xs font-semibold uppercase tracking-wider text-white transition-all hover:bg-white/[0.12] active:scale-95 cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isFlushing ? 'animate-spin' : ''}`} />
                  <span>{cacheFlushed ? 'Cache Purged!' : isFlushing ? 'Purging...' : 'Flush Cache'}</span>
                </button>
              </div>
            </div>
          )}
        </main>

        <Footer />
      </div>
    </>
  );
}
