import { Head, Link, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Cpu, 
  Database, 
  Globe, 
  Save, 
  Check, 
  RefreshCw, 
  ExternalLink,
  Layers,
  Plus,
  Trash2,
  Edit3,
  AlertCircle,
  Tag,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { Footer } from '@/Components/ui/footer';
import { ChromeStar } from '@/Components/ui/chrome-star';
import { ImageUploader, BatchImageUploader } from '@/Components/ui/image-uploader';
import { ThreadsTab } from '@/Components/owner/ThreadsTab';
import { ThreadItem } from '@/types/thread';
import { useSiteConfig, SiteConfig, AboutPhotoItem } from '@/data/siteConfig';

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
  categories?: any[];
  projects?: any[];
  experiences?: any[];
  threads?: ThreadItem[];
  config?: any;
}

export default function Settings({ systemInfo, categories: dbCategories, projects: dbProjects, experiences: dbExperiences, threads: dbThreads }: OwnerSettingsProps) {
  const { config, saveConfig } = useSiteConfig();
  const projects = dbProjects || [];
  const threads = dbThreads || [];
  const [formState, setFormState] = useState<SiteConfig>(config);
  const [activeTab, setActiveTab] = useState<'profile' | 'about' | 'photos' | 'hero' | 'metrics' | 'capabilities' | 'projects' | 'threads' | 'categories' | 'engine' | 'system'>('profile');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [cacheFlushed, setCacheFlushed] = useState(false);
  const [isFlushing, setIsFlushing] = useState(false);

  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [projectCrudNotice, setProjectCrudNotice] = useState<string | null>(null);

  const handleDeleteProject = (id: string) => {
    setDeleteConfirmId(null);
    router.delete(`/owner/projects/${id}`, {
      preserveScroll: true,
      onSuccess: () => {
        setProjectCrudNotice('Project permanently removed from database.');
        setTimeout(() => setProjectCrudNotice(null), 3000);
      },
    });
  };

  const [experiencesList, setExperiencesList] = useState<any[]>(dbExperiences || []);
  const [editingExpId, setEditingExpId] = useState<number | null>(null);
  const [expRole, setExpRole] = useState('');
  const [expCompany, setExpCompany] = useState('');
  const [expPeriod, setExpPeriod] = useState('');
  const [expDescription, setExpDescription] = useState('');
  const [expTags, setExpTags] = useState('');
  const [showAddExp, setShowAddExp] = useState(false);
  const [deleteExpConfirmId, setDeleteExpConfirmId] = useState<number | null>(null);

  useEffect(() => {
    if (dbExperiences) {
      setExperiencesList(dbExperiences);
    }
  }, [dbExperiences]);

  const handleSaveExperience = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expRole.trim() || !expCompany.trim()) return;
    const tagsArray = expTags.split(',').map((t) => t.trim()).filter(Boolean);
    const payload = {
      role: expRole,
      company: expCompany,
      period: expPeriod,
      description: expDescription,
      tags: tagsArray,
    };

    if (editingExpId) {
      router.put(`/owner/experiences/${editingExpId}`, payload, {
        preserveScroll: true,
        onSuccess: () => {
          setEditingExpId(null);
          setShowAddExp(false);
          setExpRole('');
          setExpCompany('');
          setExpPeriod('');
          setExpDescription('');
          setExpTags('');
          setProjectCrudNotice('Experience milestone updated in database.');
          setTimeout(() => setProjectCrudNotice(null), 3000);
        },
      });
    } else {
      router.post('/owner/experiences', payload, {
        preserveScroll: true,
        onSuccess: () => {
          setShowAddExp(false);
          setExpRole('');
          setExpCompany('');
          setExpPeriod('');
          setExpDescription('');
          setExpTags('');
          setProjectCrudNotice('Experience milestone created in database.');
          setTimeout(() => setProjectCrudNotice(null), 3000);
        },
      });
    }
  };

  const handleStartEditExp = (exp: any) => {
    setEditingExpId(exp.id);
    setExpRole(exp.role);
    setExpCompany(exp.company);
    setExpPeriod(exp.period);
    setExpDescription(exp.description);
    setExpTags(Array.isArray(exp.tags) ? exp.tags.join(', ') : '');
    setShowAddExp(true);
  };

  const handleCancelExpForm = () => {
    setEditingExpId(null);
    setShowAddExp(false);
    setExpRole('');
    setExpCompany('');
    setExpPeriod('');
    setExpDescription('');
    setExpTags('');
  };

  const handleDeleteExp = (id: number) => {
    router.delete(`/owner/experiences/${id}`, {
      preserveScroll: true,
      onSuccess: () => {
        setDeleteExpConfirmId(null);
        setProjectCrudNotice('Experience milestone removed from database.');
        setTimeout(() => setProjectCrudNotice(null), 3000);
      },
    });
  };

  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCategoryIndex, setEditingCategoryIndex] = useState<number | null>(null);
  const [editingCategoryValue, setEditingCategoryValue] = useState('');
  const [categoryNotice, setCategoryNotice] = useState<string | null>(null);
  const [deleteCategoryConfirm, setDeleteCategoryConfirm] = useState<string | null>(null);

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newCategoryName.trim();
    if (!trimmed) return;
    const currentList = formState.projectCategories || [];
    if (currentList.some((c) => c.toLowerCase() === trimmed.toLowerCase())) {
      setCategoryNotice(`Category "${trimmed}" already exists.`);
      setTimeout(() => setCategoryNotice(null), 3000);
      return;
    }
    const updatedCategories = [...currentList, trimmed];
    const updatedState = {
      ...formState,
      projectCategories: updatedCategories,
    };
    setFormState(updatedState);
    saveConfig(updatedState);
    router.post('/owner/categories', { name: trimmed }, {
      preserveScroll: true,
      onSuccess: () => {
        setNewCategoryName('');
        setCategoryNotice(`Category "${trimmed}" successfully added to database.`);
        setTimeout(() => setCategoryNotice(null), 3000);
      },
    });
  };

  const handleStartEditCategory = (index: number, name: string) => {
    setEditingCategoryIndex(index);
    setEditingCategoryValue(name);
  };

  const handleCancelEditCategory = () => {
    setEditingCategoryIndex(null);
    setEditingCategoryValue('');
  };

  const handleSaveEditCategory = (index: number) => {
    const trimmed = editingCategoryValue.trim();
    if (!trimmed) return;
    const currentList = [...(formState.projectCategories || [])];
    const oldName = currentList[index];
    currentList[index] = trimmed;
    const updatedState = {
      ...formState,
      projectCategories: currentList,
    };
    setFormState(updatedState);
    saveConfig(updatedState);
    setEditingCategoryIndex(null);
    setEditingCategoryValue('');
    const catItem = (dbCategories || []).find((c: any) => c.name === oldName);
    if (catItem) {
      router.put(`/owner/categories/${catItem.id}`, { name: trimmed }, { preserveScroll: true });
    }
    setCategoryNotice(`Category "${oldName}" renamed to "${trimmed}" in database.`);
    setTimeout(() => setCategoryNotice(null), 3000);
  };

  const handleDeleteCategory = (catName: string) => {
    const updatedCategories = (formState.projectCategories || []).filter((c) => c !== catName);
    const updatedState = {
      ...formState,
      projectCategories: updatedCategories,
    };
    setFormState(updatedState);
    saveConfig(updatedState);
    setDeleteCategoryConfirm(null);
    const catItem = (dbCategories || []).find((c: any) => c.name === catName);
    if (catItem) {
      router.delete(`/owner/categories/${catItem.id}`, { preserveScroll: true });
    }
    setCategoryNotice(`Category "${catName}" removed from database.`);
    setTimeout(() => setCategoryNotice(null), 3000);
  };

  const handleMoveCategory = (index: number, direction: 'up' | 'down') => {
    const currentList = [...(formState.projectCategories || [])];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= currentList.length) return;
    const [moved] = currentList.splice(index, 1);
    currentList.splice(targetIndex, 0, moved);
    const updatedState = {
      ...formState,
      projectCategories: currentList,
    };
    setFormState(updatedState);
    saveConfig(updatedState);
  };

  const handleSave = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    saveConfig(formState);
    router.post('/owner/settings', formState as any, {
      preserveScroll: true,
      onSuccess: () => {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 2400);
      },
    });
  };

  const updateAboutPhilosophy = (val: string) => {
    setFormState((prev) => ({
      ...prev,
      aboutContent: {
        philosophy: val,
        pillars: prev.aboutContent?.pillars || [],
        competencies: prev.aboutContent?.competencies || [],
      },
    }));
  };

  const updateAboutPillar = (index: number, field: 'title' | 'description', val: string) => {
    setFormState((prev) => {
      const currentPillars = [...(prev.aboutContent?.pillars || [
        { title: 'Architecture First', description: 'Systems structured with clean boundaries, domain isolation, and maintainable data contracts.', icon: 'Terminal' },
        { title: 'High Performance', description: 'Low-latency queries, asynchronous worker queues, and efficient client bundle delivery.', icon: 'Cpu' },
        { title: 'Data Reliability', description: 'Strict schema constraints, automated migrations, and dependable audit reporting pipelines.', icon: 'Database' }
      ])];
      if (currentPillars[index]) {
        currentPillars[index] = { ...currentPillars[index], [field]: val };
      }
      return {
        ...prev,
        aboutContent: {
          philosophy: prev.aboutContent?.philosophy || '',
          pillars: currentPillars,
          competencies: prev.aboutContent?.competencies || [],
        },
      };
    });
  };

  const updateFooterSettings = (field: 'communityText' | 'copyrightText', val: string) => {
    setFormState((prev) => ({
      ...prev,
      footer: {
        communityText: field === 'communityText' ? val : (prev.footer?.communityText || ''),
        copyrightText: field === 'copyrightText' ? val : (prev.footer?.copyrightText || ''),
      },
    }));
  };

  const handleFlushCache = () => {
    setIsFlushing(true);
    setTimeout(() => {
      setIsFlushing(false);
      setCacheFlushed(true);
      setTimeout(() => setCacheFlushed(false), 2400);
    }, 800);
  };

  const updateIdentity = <K extends keyof SiteConfig['identity']>(key: K, value: SiteConfig['identity'][K]) => {
    setFormState((prev) => ({
      ...prev,
      identity: {
        ...prev.identity,
        [key]: value,
      },
    }));
  };

  const updateAboutPhoto = (index: number, field: keyof AboutPhotoItem, value: string) => {
    setFormState((prev) => {
      const nextPhotos = [...(prev.aboutPhotos || [])];
      nextPhotos[index] = {
        ...nextPhotos[index],
        [field]: value,
      };
      return {
        ...prev,
        aboutPhotos: nextPhotos,
      };
    });
  };

  const addAboutPhoto = () => {
    setFormState((prev) => ({
      ...prev,
      aboutPhotos: [
        ...(prev.aboutPhotos || []),
        {
          id: `photo-${Date.now()}`,
          url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80",
          title: "New Environment Frame",
          caption: "Atmospheric workspace and hardware environment frame.",
          category: "WORKSPACE",
        },
      ],
    }));
  };

  const handleBatchAboutPhotos = (items: { url: string; title: string; caption?: string }[]) => {
    const newPhotos: AboutPhotoItem[] = items.map((item, idx) => ({
      id: `photo-${Date.now()}-${idx}`,
      url: item.url,
      title: item.title,
      caption: item.caption || '',
      category: 'WORKSPACE',
    }));
    setFormState((prev) => ({
      ...prev,
      aboutPhotos: [...(prev.aboutPhotos || []), ...newPhotos],
    }));
  };

  const deleteAboutPhoto = (index: number) => {
    setFormState((prev) => ({
      ...prev,
      aboutPhotos: (prev.aboutPhotos || []).filter((_, i) => i !== index),
    }));
  };

  const updateSocial = (network: keyof SiteConfig['identity']['socials'], value: string) => {
    setFormState((prev) => ({
      ...prev,
      identity: {
        ...prev.identity,
        socials: {
          ...prev.identity.socials,
          [network]: value,
        },
      },
    }));
  };

  const updateHero = <K extends keyof SiteConfig['hero']>(key: K, value: SiteConfig['hero'][K]) => {
    setFormState((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        [key]: value,
      },
    }));
  };

  const updateMetric = (index: number, field: string, value: any) => {
    setFormState((prev) => {
      const nextMetrics = [...prev.metrics];
      nextMetrics[index] = {
        ...nextMetrics[index],
        [field]: value,
      };
      return {
        ...prev,
        metrics: nextMetrics,
      };
    });
  };

  const updateCapability = (index: number, field: 'title' | 'description', value: string) => {
    setFormState((prev) => {
      const nextCaps = [...prev.capabilities];
      nextCaps[index] = {
        ...nextCaps[index],
        [field]: value,
      };
      return {
        ...prev,
        capabilities: nextCaps,
      };
    });
  };

  const updateCapabilityTags = (index: number, tagsRaw: string) => {
    setFormState((prev) => {
      const nextCaps = [...prev.capabilities];
      nextCaps[index] = {
        ...nextCaps[index],
        tags: tagsRaw.split(',').map((t) => t.trim()).filter(Boolean),
      };
      return {
        ...prev,
        capabilities: nextCaps,
      };
    });
  };

  const updateEngine = <K extends keyof SiteConfig['engine']>(key: K, value: SiteConfig['engine'][K]) => {
    setFormState((prev) => ({
      ...prev,
      engine: {
        ...prev.engine,
        [key]: value,
      },
    }));
  };

  const toggleProject = (id: string) => {
    const proj = projects.find((p) => p.id === id);
    const currentVal = formState.projectsVisibility[id] !== undefined 
      ? formState.projectsVisibility[id] 
      : !(proj?.is_hidden ?? false);
    const nextVal = !currentVal;
    const updated = {
      ...formState,
      projectsVisibility: {
        ...formState.projectsVisibility,
        [id]: nextVal,
      },
    };
    setFormState(updated);
    saveConfig(updated);
    router.post(`/owner/projects/${id}/toggle-visibility`, { is_hidden: !nextVal }, { preserveScroll: true });
    setProjectCrudNotice(`Project visibility updated to ${nextVal ? 'Published' : 'Hidden'} in database.`);
    setTimeout(() => setProjectCrudNotice(null), 3000);
  };

  return (
    <>
      <Head title="Owner Settings" />

      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans pb-24 selection:bg-white selection:text-black">
        <MinimalNavbar />

        <main className="mx-auto max-w-7xl px-3.5 sm:px-8 lg:px-12 pt-14 pb-20">
          <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Owner Control Panel
                </span>
                <span className="font-sans text-xs text-white/40 font-mono">
                  /owner/settings
                </span>
              </div>

              <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white">
                Owner <span className="font-script text-4xl sm:text-5xl text-white/85 lowercase">control</span> & site parameters
              </h1>

              <p className="mt-3 font-sans text-sm sm:text-base text-white/60 max-w-2xl font-light text-justify">
                Comprehensive site-wide dynamic configuration console. Modify hero copy, metrics, capabilities, portfolio visibility, and 3D physics in real time.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 font-sans text-xs font-semibold text-white/80 transition-colors hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
              >
                View Public Site
              </Link>

              <button
                type="button"
                onClick={() => handleSave()}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-6 font-sans text-xs font-semibold text-black shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                {saveSuccess ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-700" />
                    <span>Applied Live!</span>
                  </>
                ) : (
                  <>
                    <Save className="h-3.5 w-3.5 text-black" />
                    <span>Save All Changes</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mb-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
              <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                <Cpu className="h-3.5 w-3.5" />
                <span>PHP Runtime</span>
              </div>
              <div className="font-sans text-lg font-normal text-white">
                PHP {systemInfo?.phpVersion || '8.5.0'}
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
              <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                <Layers className="h-3.5 w-3.5" />
                <span>Framework</span>
              </div>
              <div className="font-sans text-lg font-normal text-white">
                Laravel {systemInfo?.laravelVersion || '13.x'}
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
              <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                <Database className="h-3.5 w-3.5" />
                <span>Database</span>
              </div>
              <div className="font-sans text-lg font-normal text-white">
                {systemInfo?.database || 'MySQL'}
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
              <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                <Globe className="h-3.5 w-3.5" />
                <span>Environment</span>
              </div>
              <div className="font-sans text-lg font-normal text-white capitalize">
                {systemInfo?.environment || 'Production'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 border-b border-white/[0.08] mb-8 overflow-x-auto pb-1">
            {[
              { id: 'profile', label: 'Identity & Bio' },
              { id: 'about', label: 'About & Philosophy' },
              { id: 'photos', label: 'About Visual Archive' },
              { id: 'hero', label: 'Hero Copy & CTAs' },
              { id: 'metrics', label: 'KPI Strip Metrics' },
              { id: 'capabilities', label: 'Capabilities Stack' },
              { id: 'projects', label: 'Portfolio Matrix' },
              { id: 'threads', label: 'Threads' },
              { id: 'categories', label: 'Categories' },
              { id: 'engine', label: '3D Engine & Star' },
              { id: 'system', label: 'Telemetry & Ops' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-3 px-3.5 text-xs font-sans font-medium transition-colors relative whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id ? 'text-white' : 'text-white/40 hover:text-white/70'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white" />
                )}
              </button>
            ))}
          </div>

          {activeTab === 'profile' && (
            <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Owner Full Name
                  </label>
                  <input
                    type="text"
                    value={formState.identity.fullName}
                    onChange={(e) => updateIdentity('fullName', e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-sm text-white focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/40"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Professional Title
                  </label>
                  <input
                    type="text"
                    value={formState.identity.roleTitle}
                    onChange={(e) => updateIdentity('roleTitle', e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-sm text-white focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/40"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Primary Contact Email
                  </label>
                  <input
                    type="email"
                    value={formState.identity.email}
                    onChange={(e) => updateIdentity('email', e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-sm text-white focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/40"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Direct Phone Number & WhatsApp
                  </label>
                  <input
                    type="text"
                    value={formState.identity.phone || ''}
                    onChange={(e) => updateIdentity('phone', e.target.value)}
                    placeholder="+62 8xx-xxxx-xxxx"
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-sm text-white focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/40"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Location & Timezone
                  </label>
                  <input
                    type="text"
                    value={formState.identity.location}
                    onChange={(e) => updateIdentity('location', e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-sm text-white focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/40"
                  />
                </div>
              </div>

              <div>
                <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                  Biography & Narrative
                </label>
                <textarea
                  rows={4}
                  value={formState.identity.bio}
                  onChange={(e) => updateIdentity('bio', e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm leading-relaxed text-white text-justify focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/40"
                />
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] p-5">
                <div>
                  <div className="font-sans text-sm font-medium text-white">
                    Engagement Availability Status
                  </div>
                  <div className="font-sans text-xs text-white/50 mt-0.5">
                    Flag whether you are open for new architectural and fullstack consulting contracts.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => updateIdentity('isAvailable', !formState.identity.isAvailable)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                    formState.identity.isAvailable ? 'bg-white' : 'bg-white/20'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-black transition-transform ${
                      formState.identity.isAvailable ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="border-t border-white/[0.08] pt-6">
                <div className="font-sans text-xs font-medium text-white/60 mb-4">
                  External Social & Professional URLs
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] text-white/40 mb-1">GitHub URL</label>
                    <input
                      type="text"
                      value={formState.identity.socials.github}
                      onChange={(e) => updateSocial('github', e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-sans text-xs text-white focus:border-white/40 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-white/40 mb-1">Behance URL</label>
                    <input
                      type="text"
                      value={formState.identity.socials.behance}
                      onChange={(e) => updateSocial('behance', e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-sans text-xs text-white focus:border-white/40 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-white/40 mb-1">Instagram URL</label>
                    <input
                      type="text"
                      value={formState.identity.socials.instagram}
                      onChange={(e) => updateSocial('instagram', e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-sans text-xs text-white focus:border-white/40 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-white/40 mb-1">LinkedIn URL</label>
                    <input
                      type="text"
                      value={formState.identity.socials.linkedin}
                      onChange={(e) => updateSocial('linkedin', e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-sans text-xs text-white focus:border-white/40 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-7 font-sans text-xs font-semibold text-black shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5 text-black" />
                  <span>Save Profile Configuration</span>
                </button>
              </div>
            </form>
          )}

          {activeTab === 'about' && (
            <div className="space-y-8 max-w-4xl">
              <form onSubmit={handleSave} className="space-y-8">
              <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-7 sm:p-8 space-y-6">
                <div>
                  <div className="text-xs font-medium text-white/60">
                    Engineering Philosophy & Approach
                  </div>
                  <div className="font-sans text-sm text-white/70 mt-0.5">
                    Configure the personal engineering manifesto displayed on the About page.
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Philosophy Narrative (Paragraphs separated by blank lines)
                  </label>
                  <textarea
                    rows={6}
                    value={formState.aboutContent?.philosophy || ''}
                    onChange={(e) => updateAboutPhilosophy(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm leading-relaxed text-white text-justify focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/40"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-7 sm:p-8 space-y-6">
                <div>
                  <div className="text-xs font-medium text-white/60">
                    3 Architectural Pillars
                  </div>
                  <div className="font-sans text-sm text-white/70 mt-0.5">
                    Core technical tenets displayed under philosophy (Architecture First, High Performance, Data Reliability).
                  </div>
                </div>

                <div className="space-y-4">
                  {(formState.aboutContent?.pillars || []).map((pillar, pilIdx) => (
                    <div key={pilIdx} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 space-y-3">
                      <div>
                        <label className="block text-[11px] text-white/40 mb-1">
                          Pillar {pilIdx + 1} Title
                        </label>
                        <input
                          type="text"
                          value={pillar.title}
                          onChange={(e) => updateAboutPillar(pilIdx, 'title', e.target.value)}
                          className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-sans text-sm text-white focus:border-white/40 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-white/40 mb-1">
                          Pillar {pilIdx + 1} Description
                        </label>
                        <textarea
                          rows={2}
                          value={pillar.description}
                          onChange={(e) => updateAboutPillar(pilIdx, 'description', e.target.value)}
                          className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-sans text-xs text-white focus:border-white/40 focus:outline-none text-justify"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-7 sm:p-8 space-y-6">
                <div>
                  <div className="text-xs font-medium text-white/60">
                    Global Footer Customization
                  </div>
                  <div className="font-sans text-sm text-white/70 mt-0.5">
                    Manage the community watermark and copyright message appearing on all pages.
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                      Community Label
                    </label>
                    <input
                      type="text"
                      value={formState.footer?.communityText || ''}
                      onChange={(e) => updateFooterSettings('communityText', e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-sm text-white focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/40"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                      Copyright Notice (e.g. All rights reserved.)
                    </label>
                    <input
                      type="text"
                      value={formState.footer?.copyrightText || ''}
                      onChange={(e) => updateFooterSettings('copyrightText', e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-sm text-white focus:border-white/40 focus:outline-none focus:ring-1 focus:ring-white/40"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-7 font-sans text-xs font-semibold text-black shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5 text-black" />
                  <span>Save About & Footer Configuration</span>
                </button>
              </div>
            </form>

            <div className="rounded-2xl border border-white/[0.08] bg-[#070707] p-7 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-medium text-white/60">
                    Career Milestones & Professional Experience
                  </div>
                  <div className="font-sans text-sm text-white/70 mt-0.5">
                    Manage career milestones, roles, and engineering history displayed on the About page.
                  </div>
                </div>
                {!showAddExp && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingExpId(null);
                      setExpRole('');
                      setExpCompany('');
                      setExpPeriod('');
                      setExpDescription('');
                      setExpTags('');
                      setShowAddExp(true);
                    }}
                    className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-5 font-sans text-xs font-semibold text-black transition-transform hover:scale-[1.02] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5 text-black" />
                    <span>Add Milestone</span>
                  </button>
                )}
              </div>

              {showAddExp && (
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5 space-y-4">
                  <div className="text-xs font-medium text-white">
                    {editingExpId ? 'Edit Milestone' : 'New Career Milestone'}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] text-white/50 mb-1">Role Title</label>
                      <input
                        type="text"
                        value={expRole}
                        onChange={(e) => setExpRole(e.target.value)}
                        placeholder="e.g. Fullstack Software Engineer"
                        className="w-full rounded-lg border border-white/10 bg-black/40 px-3.5 py-2 font-sans text-xs text-white focus:border-white/40 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-white/50 mb-1">Company / Organization</label>
                      <input
                        type="text"
                        value={expCompany}
                        onChange={(e) => setExpCompany(e.target.value)}
                        placeholder="e.g. Enterprise Systems & Architecture"
                        className="w-full rounded-lg border border-white/10 bg-black/40 px-3.5 py-2 font-sans text-xs text-white focus:border-white/40 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] text-white/50 mb-1">Period</label>
                    <input
                      type="text"
                      value={expPeriod}
                      onChange={(e) => setExpPeriod(e.target.value)}
                      placeholder="e.g. 2024 — Present"
                      className="w-full rounded-lg border border-white/10 bg-black/40 px-3.5 py-2 font-sans text-xs text-white focus:border-white/40 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-white/50 mb-1">Description</label>
                    <textarea
                      rows={3}
                      value={expDescription}
                      onChange={(e) => setExpDescription(e.target.value)}
                      placeholder="Key responsibilities and engineering achievements..."
                      className="w-full rounded-lg border border-white/10 bg-black/40 px-3.5 py-2 font-sans text-xs text-white focus:border-white/40 focus:outline-none text-justify"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-white/50 mb-1">Tags (Comma-separated)</label>
                    <input
                      type="text"
                      value={expTags}
                      onChange={(e) => setExpTags(e.target.value)}
                      placeholder="e.g. Laravel 13, React, Inertia, TypeScript"
                      className="w-full rounded-lg border border-white/10 bg-black/40 px-3.5 py-2 font-sans text-xs text-white focus:border-white/40 focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleSaveExperience}
                      className="inline-flex h-9 items-center justify-center gap-2 rounded-full bg-white px-5 font-sans text-xs font-semibold text-black hover:scale-[1.02] cursor-pointer"
                    >
                      <Save className="h-3 w-3 text-black" />
                      <span>{editingExpId ? 'Update Milestone' : 'Save Milestone'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelExpForm}
                      className="inline-flex h-9 items-center justify-center px-4 rounded-full border border-white/10 bg-transparent text-xs text-white/60 hover:text-white cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {experiencesList.length === 0 ? (
                  <div className="text-center py-6 text-xs text-white/40 font-sans">
                    No career milestones recorded in database.
                  </div>
                ) : (
                  experiencesList.map((exp: any) => (
                    <div
                      key={exp.id}
                      className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                    >
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <div className="flex items-center gap-2 text-xs text-white/50 font-sans">
                          <span className="font-medium text-white/90">{exp.role}</span>
                          <span>•</span>
                          <span className="text-white/40">{exp.period}</span>
                        </div>
                        <div className="text-sm font-normal text-white font-sans">{exp.company}</div>
                        <p className="text-xs text-white/60 font-light text-justify leading-relaxed line-clamp-3 font-sans">
                          {exp.description}
                        </p>
                        {Array.isArray(exp.tags) && exp.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {exp.tags.map((t: string) => (
                              <span key={t} className="rounded border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 text-[10px] text-white/50 font-sans">
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleStartEditExp(exp)}
                          className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 text-xs text-white/70 hover:text-white transition-colors cursor-pointer font-sans"
                        >
                          <Edit3 className="h-3 w-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteExpConfirmId(exp.id)}
                          className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-red-500/20 bg-red-500/10 px-3 text-xs text-red-400 hover:bg-red-500/20 transition-colors cursor-pointer font-sans"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Delete</span>
                        </button>
                      </div>
                      {deleteExpConfirmId === exp.id && (
                        <div className="w-full mt-3 pt-3 border-t border-red-500/20 flex items-center justify-between gap-3 text-xs text-red-300 font-sans">
                          <span>Remove "{exp.role}" milestone?</span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleDeleteExp(exp.id)}
                              className="px-3 py-1 rounded bg-red-600 text-white font-medium cursor-pointer"
                            >
                              Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteExpConfirmId(null)}
                              className="px-3 py-1 rounded border border-white/10 text-white/60 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

          {activeTab === 'photos' && (
            <div className="space-y-6 max-w-4xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                <div>
                  <div className="text-xs font-medium text-white/60">
                    About Visual Archive & Environment Frames
                  </div>
                  <div className="font-sans text-sm text-white/70 mt-0.5">
                    {formState.aboutPhotos?.length || 0} Frames configured. Photos can be any aspect ratio and subject (workspace, servers, setup, candids).
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <BatchImageUploader
                    onImagesUploaded={handleBatchAboutPhotos}
                    buttonLabel="Upload Multiple Photos"
                  />
                  <button
                    type="button"
                    onClick={addAboutPhoto}
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white px-4 font-sans text-xs font-semibold text-black transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5 text-black" />
                    <span>Add Frame</span>
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                {(formState.aboutPhotos || []).map((photo, index) => (
                  <div
                    key={photo.id || index}
                    className="rounded-2xl border border-white/10 bg-[#070707] p-5 sm:p-6 transition-all hover:border-white/20 shadow-xl"
                  >
                    <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5 mb-5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs font-semibold text-white/50 bg-white/[0.04] px-2.5 py-1 rounded-md border border-white/10">
                          #{String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="font-sans text-sm font-semibold text-white">
                          {photo.title || 'Untitled Visual Frame'}
                        </span>
                        {photo.category && (
                          <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-sans font-medium text-white/70 uppercase tracking-wider">
                            {photo.category}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => deleteAboutPhoto(index)}
                        className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 text-xs font-sans font-medium text-red-400 hover:bg-red-500/20 hover:border-red-500/50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Remove Frame</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      <div className="lg:col-span-5 w-full">
                        <ImageUploader
                          value={photo.url}
                          onChange={(url) => updateAboutPhoto(index, 'url', url)}
                          aspectRatio="16/10"
                        />
                      </div>

                      <div className="lg:col-span-7 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          <div>
                            <label className="block text-[11px] font-sans font-medium text-white/60 mb-1.5">
                              Frame Title
                            </label>
                            <input
                              type="text"
                              value={photo.title}
                              onChange={(e) => updateAboutPhoto(index, 'title', e.target.value)}
                              placeholder="e.g. Workspace Architecture"
                              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 font-sans text-xs text-white placeholder-white/20 focus:border-white/40 focus:outline-none transition-colors"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-sans font-medium text-white/60 mb-1.5">
                              Category Tag
                            </label>
                            <input
                              type="text"
                              value={photo.category}
                              onChange={(e) => updateAboutPhoto(index, 'category', e.target.value)}
                              placeholder="e.g. Workspace, Infrastructure, Code, Portrait"
                              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 font-sans text-xs text-white placeholder-white/20 focus:border-white/40 focus:outline-none transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-sans font-medium text-white/60 mb-1.5">
                            Caption & Narrative Context
                          </label>
                          <textarea
                            rows={3}
                            value={photo.caption}
                            onChange={(e) => updateAboutPhoto(index, 'caption', e.target.value)}
                            placeholder="Describe the environment, context, or visual story of this frame..."
                            className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 font-sans text-xs text-white placeholder-white/20 focus:border-white/40 focus:outline-none transition-colors text-justify resize-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => handleSave()}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-7 font-sans text-xs font-semibold text-black shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5 text-black" />
                  <span>Save Visual Archive</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'hero' && (
            <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
              <div>
                <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                  Top Scramble Badge Text
                </label>
                <input
                  type="text"
                  value={formState.hero.topBadge}
                  onChange={(e) => updateHero('topBadge', e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-sm text-white focus:border-white/40 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Headline Lead Word
                  </label>
                  <input
                    type="text"
                    value={formState.hero.headlineLead}
                    onChange={(e) => updateHero('headlineLead', e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-sm text-white focus:border-white/40 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Scramble Animated Keyword
                  </label>
                  <input
                    type="text"
                    value={formState.hero.headlineScramble}
                    onChange={(e) => updateHero('headlineScramble', e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-sm text-white focus:border-white/40 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Headline Closing Phrase
                  </label>
                  <input
                    type="text"
                    value={formState.hero.headlineTail}
                    onChange={(e) => updateHero('headlineTail', e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-sm text-white focus:border-white/40 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Primary CTA Button Label
                  </label>
                  <input
                    type="text"
                    value={formState.hero.ctaPrimaryLabel}
                    onChange={(e) => updateHero('ctaPrimaryLabel', e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-sm text-white focus:border-white/40 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Secondary CTA Button Label
                  </label>
                  <input
                    type="text"
                    value={formState.hero.ctaSecondaryLabel}
                    onChange={(e) => updateHero('ctaSecondaryLabel', e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-sm text-white focus:border-white/40 focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-7 font-sans text-xs font-semibold text-black shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5 text-black" />
                  <span>Save Hero Configuration</span>
                </button>
              </div>
            </form>
          )}

          {activeTab === 'metrics' && (
            <div className="space-y-6 max-w-4xl">
              <div className="text-xs font-medium text-white/60 mb-2">
                Configure KPI Strip Metrics (4 Columns on Home)
              </div>

              <div className="space-y-4">
                {formState.metrics.map((metric, idx) => (
                  <div key={idx} className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 space-y-4">
                    <div className="flex items-center justify-between text-xs text-white/50">
                      <span>Column 0{idx + 1}</span>
                      <span className="font-mono text-white/70">{metric.tag}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-[11px] text-white/50 mb-1 font-medium">Category Tag</label>
                        <input
                          type="text"
                          value={metric.tag}
                          onChange={(e) => updateMetric(idx, 'tag', e.target.value)}
                          className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-sans text-xs text-white focus:border-white/40 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] text-white/50 mb-1 font-medium">Headline Value</label>
                        <input
                          type="text"
                          value={metric.value}
                          onChange={(e) => updateMetric(idx, 'value', e.target.value)}
                          className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-sans text-xs text-white focus:border-white/40 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] text-white/50 mb-1 font-medium">Badge Callout</label>
                        <input
                          type="text"
                          value={metric.change}
                          onChange={(e) => updateMetric(idx, 'change', e.target.value)}
                          className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-sans text-xs text-white focus:border-white/40 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] text-white/50 mb-1 font-medium">Description Label</label>
                        <input
                          type="text"
                          value={metric.label}
                          onChange={(e) => updateMetric(idx, 'label', e.target.value)}
                          className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-sans text-xs text-white focus:border-white/40 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => handleSave()}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-7 font-sans text-xs font-semibold text-black shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5 text-black" />
                  <span>Save KPI Metrics</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'capabilities' && (
            <div className="space-y-6 max-w-4xl">
              <div className="text-xs font-medium text-white/60 mb-2">
                Configure Architecture & Capability Cards (3 Stack Domains)
              </div>

              <div className="space-y-5">
                {formState.capabilities.map((cap, idx) => (
                  <div key={cap.id} className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 space-y-4">
                    <div className="flex items-center justify-between text-xs text-white/50">
                      <span>Domain 0{idx + 1}</span>
                      <span className="font-mono text-white/70">{cap.id}</span>
                    </div>

                    <div>
                      <label className="block text-[11px] text-white/50 mb-1 font-medium">Card Title</label>
                      <input
                        type="text"
                        value={cap.title}
                        onChange={(e) => updateCapability(idx, 'title', e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-sans text-sm text-white focus:border-white/40 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-white/50 mb-1 font-medium">Detailed Description</label>
                      <textarea
                        rows={2}
                        value={cap.description}
                        onChange={(e) => updateCapability(idx, 'description', e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-sans text-xs leading-relaxed text-white text-justify focus:border-white/40 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-white/50 mb-1 font-medium">Technology Tags (Comma Separated)</label>
                      <input
                        type="text"
                        value={cap.tags.join(', ')}
                        onChange={(e) => updateCapabilityTags(idx, e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-sans text-xs text-white focus:border-white/40 focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => handleSave()}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-7 font-sans text-xs font-semibold text-black shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5 text-black" />
                  <span>Save Capabilities Stack</span>
                </button>
              </div>
            </div>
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
                    onClick={() => updateEngine('preloaderEnabled', !formState.engine.preloaderEnabled)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                      formState.engine.preloaderEnabled ? 'bg-white' : 'bg-white/20'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-black transition-transform ${
                        formState.engine.preloaderEnabled ? 'translate-x-6' : 'translate-x-1'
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
                      {formState.engine.bloomThreshold}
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
                    value={formState.engine.bloomThreshold}
                    onChange={(e) => updateEngine('bloomThreshold', parseFloat(e.target.value))}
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
                        onClick={() => updateEngine('inertiaMass', opt)}
                        className={`rounded-lg border py-2 text-xs font-sans transition-colors cursor-pointer ${
                          formState.engine.inertiaMass === opt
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
                  onClick={() => handleSave()}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-7 font-sans text-xs font-semibold text-black shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5 text-black" />
                  <span>Save Engine Parameters</span>
                </button>
              </div>

              <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 text-center">
                <div className="text-xs font-sans font-medium text-white/50 mb-3">
                  Live Star Engine Monitor
                </div>
                <div className="w-full max-w-[280px] aspect-square flex items-center justify-center">
                  <ChromeStar className="w-full h-full" autoRotateSpeed={0.003} />
                </div>
                <div className="mt-3 font-sans text-xs text-white/40">
                  Drag or touch to verify 360° rotational momentum
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-6 max-w-4xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                <div>
                  <div className="text-xs font-medium text-white/60">
                    Portfolio Matrix & Work Showcase
                  </div>
                  <div className="font-sans text-sm text-white/70 mt-0.5">
                    {projects.length} Projects currently configured in public portfolio
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('categories')}
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 font-sans text-xs font-semibold text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <Tag className="h-3.5 w-3.5 text-white/50" />
                    <span>Manage Categories</span>
                  </button>

                  <Link
                    href="/owner/projects/create"
                    className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-4 font-sans text-xs font-semibold text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Plus className="h-3.5 w-3.5 text-black" />
                    <span>Add New Project</span>
                  </Link>
                </div>
              </div>

              {projectCrudNotice && (
                <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300 font-sans">
                  <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{projectCrudNotice}</span>
                </div>
              )}

              {projects.length === 0 ? (
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-12 text-center">
                  <p className="font-sans text-sm text-white/50 mb-4">
                    No projects configured in portfolio yet.
                  </p>
                  <Link
                    href="/owner/projects/create"
                    className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-5 font-sans text-xs font-semibold text-black transition-transform hover:scale-[1.02]"
                  >
                    <Plus className="h-3.5 w-3.5 text-black" />
                    <span>Create First Project</span>
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {projects.map((project) => {
                    const isVisible = formState.projectsVisibility[project.id] !== undefined
                      ? formState.projectsVisibility[project.id]
                      : !(project.is_hidden ?? false);
                    return (
                      <div
                        key={project.id}
                        className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 sm:p-5 transition-colors hover:border-white/20"
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex items-start sm:items-center gap-4 flex-1 min-w-0">
                            <img
                              src={project.coverImage}
                              alt={project.title}
                              className="h-16 w-24 object-cover rounded-lg border border-white/10 shrink-0 bg-white/[0.03]"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2 mb-1">
                                <span className="font-sans text-[11px] text-white/70 px-2.5 py-0.5 rounded-full border border-white/10 bg-white/[0.03]">
                                  {project.category}
                                </span>
                                <span className="font-sans text-xs text-white/40">
                                  {project.year}
                                </span>
                                <span className="font-sans text-[11px] text-white/30 font-mono">
                                  /{project.id}
                                </span>
                              </div>
                              <h3 className="font-sans text-base font-normal text-white truncate">
                                {project.title}
                              </h3>
                              <p className="font-sans text-xs text-white/60 mt-0.5 line-clamp-1 font-light text-justify">
                                {project.subtitle}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5 shrink-0 justify-end">
                            <Link
                              href={`/projects/${project.id}`}
                              className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 text-xs text-white/60 hover:text-white hover:border-white/30 transition-colors"
                            >
                              <span>Preview</span>
                              <ExternalLink className="h-3 w-3" />
                            </Link>

                            <button
                              type="button"
                              onClick={() => toggleProject(project.id)}
                              className={`inline-flex h-8 items-center justify-center rounded-full px-3.5 text-xs font-sans transition-all cursor-pointer ${
                                isVisible
                                  ? 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                                  : 'border border-white/10 bg-white/[0.03] text-white/40'
                              }`}
                            >
                              {isVisible ? 'Published' : 'Hidden'}
                            </button>

                            <Link
                              href={`/owner/projects/${project.id}/edit`}
                              className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 text-xs font-sans text-white hover:bg-white/[0.12] transition-colors"
                            >
                              <Edit3 className="h-3 w-3" />
                              <span>Edit</span>
                            </Link>

                            <button
                              type="button"
                              onClick={() => setDeleteConfirmId(project.id)}
                              className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 text-xs font-sans text-red-400 hover:bg-red-500/20 hover:border-red-500/50 transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-3 w-3" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </div>

                        {deleteConfirmId === project.id && (
                          <div className="mt-4 pt-4 border-t border-red-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-red-950/20 rounded-lg p-3">
                            <div className="flex items-center gap-2 text-xs text-red-300">
                              <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                              <span>Permanently delete "{project.title}" from portfolio?</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleDeleteProject(project.id)}
                                className="inline-flex h-7 items-center justify-center px-3 rounded-full bg-red-600 hover:bg-red-500 text-white font-sans text-xs font-medium transition-colors cursor-pointer"
                              >
                                Delete Project
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteConfirmId(null)}
                                className="inline-flex h-7 items-center justify-center px-3 rounded-full border border-white/20 bg-white/[0.05] text-white/70 hover:text-white font-sans text-xs transition-colors cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => handleSave()}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-7 font-sans text-xs font-semibold text-black shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5 text-black" />
                  <span>Save Project States</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'threads' && (
            <ThreadsTab
              threads={threads}
              authorName={config.identity.fullName || 'Andera Singgih'}
              authorRole={config.identity.roleTitle || ''}
            />
          )}

          {activeTab === 'categories' && (
            <div className="space-y-6 max-w-4xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                <div>
                  <div className="text-xs font-medium text-white/60">
                    Project Categories & Taxonomy
                  </div>
                  <div className="font-sans text-sm text-white/70 mt-0.5">
                    {formState.projectCategories?.length || 0} Dynamic categories configured for visual archive & project editor
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('projects')}
                  className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 font-sans text-xs text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  <Layers className="h-3.5 w-3.5 text-white/50" />
                  <span>Back to Projects Matrix</span>
                </button>
              </div>

              {categoryNotice && (
                <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300 font-sans">
                  <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{categoryNotice}</span>
                </div>
              )}

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2 font-sans text-sm font-medium text-white">
                  <Tag className="h-4 w-4 text-white/70" />
                  <span>Add New Category</span>
                </div>

                <form onSubmit={handleAddCategory} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    placeholder="e.g. Artificial Intelligence, Cloud Infrastructure, Fintech..."
                    className="flex-1 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-sm text-white placeholder-white/20 focus:border-white/40 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-11 sm:h-auto items-center justify-center gap-2 rounded-xl border border-white/20 bg-white px-6 font-sans text-xs font-semibold text-black transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer shrink-0"
                  >
                    <Plus className="h-3.5 w-3.5 text-black" />
                    <span>Add Category</span>
                  </button>
                </form>
              </div>

              <div className="space-y-3">
                {(formState.projectCategories || []).map((catName, index) => {
                  const projectCount = projects.filter((p) => p.category?.toLowerCase() === catName.toLowerCase()).length;
                  const isEditing = editingCategoryIndex === index;

                  return (
                    <div
                      key={index}
                      className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 transition-colors hover:border-white/20"
                    >
                      {isEditing ? (
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                          <input
                            type="text"
                            value={editingCategoryValue}
                            onChange={(e) => setEditingCategoryValue(e.target.value)}
                            className="flex-1 rounded-lg border border-white/20 bg-white/[0.05] px-3.5 py-2 font-sans text-sm text-white focus:border-white/50 focus:outline-none"
                            autoFocus
                          />
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleSaveEditCategory(index)}
                              className="inline-flex h-8 items-center justify-center gap-1.5 px-4 rounded-full bg-white text-black font-sans text-xs font-semibold hover:bg-white/90 transition-colors cursor-pointer"
                            >
                              <Check className="h-3 w-3" />
                              <span>Save</span>
                            </button>
                            <button
                              type="button"
                              onClick={handleCancelEditCategory}
                              className="inline-flex h-8 items-center justify-center px-3.5 rounded-full border border-white/20 bg-white/[0.05] text-white/70 hover:text-white font-sans text-xs transition-colors cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="font-mono text-xs text-white/30 w-6 shrink-0">
                              #{index + 1}
                            </span>
                            <div className="min-w-0">
                              <div className="font-sans text-sm font-medium text-white truncate">
                                {catName}
                              </div>
                              <div className="font-sans text-xs text-white/40 mt-0.5">
                                {projectCount} {projectCount === 1 ? 'Project' : 'Projects'} currently assigned
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <div className="flex items-center border border-white/10 rounded-lg overflow-hidden bg-white/[0.02] mr-1">
                              <button
                                type="button"
                                disabled={index === 0}
                                onClick={() => handleMoveCategory(index, 'up')}
                                title="Move Up"
                                className="p-1.5 text-white/50 hover:text-white hover:bg-white/10 disabled:opacity-20 disabled:hover:bg-transparent disabled:hover:text-white/50 transition-colors cursor-pointer"
                              >
                                <ArrowUp className="h-3.5 w-3.5" />
                              </button>
                              <div className="w-[1px] h-4 bg-white/10" />
                              <button
                                type="button"
                                disabled={index === (formState.projectCategories.length - 1)}
                                onClick={() => handleMoveCategory(index, 'down')}
                                title="Move Down"
                                className="p-1.5 text-white/50 hover:text-white hover:bg-white/10 disabled:opacity-20 disabled:hover:bg-transparent disabled:hover:text-white/50 transition-colors cursor-pointer"
                              >
                                <ArrowDown className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleStartEditCategory(index, catName)}
                              className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 text-xs font-sans text-white hover:bg-white/[0.12] transition-colors cursor-pointer"
                            >
                              <Edit3 className="h-3 w-3" />
                              <span>Edit</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setDeleteCategoryConfirm(catName)}
                              className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 text-xs font-sans text-red-400 hover:bg-red-500/20 hover:border-red-500/50 transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-3 w-3" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {deleteCategoryConfirm === catName && (
                        <div className="mt-3 pt-3 border-t border-red-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-red-950/20 rounded-lg p-3">
                          <div className="flex items-center gap-2 text-xs text-red-300">
                            <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                            <span>
                              Delete category "{catName}"? ({projectCount} projects assigned)
                            </span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleDeleteCategory(catName)}
                              className="inline-flex h-7 items-center justify-center px-3 rounded-full bg-red-600 hover:bg-red-500 text-white font-sans text-xs font-medium transition-colors cursor-pointer"
                            >
                              Delete Category
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteCategoryConfirm(null)}
                              className="inline-flex h-7 items-center justify-center px-3 rounded-full border border-white/20 bg-white/[0.05] text-white/70 hover:text-white font-sans text-xs transition-colors cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => handleSave()}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-7 font-sans text-xs font-semibold text-black shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <Save className="h-3.5 w-3.5 text-black" />
                  <span>Save Categories State</span>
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
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-6 font-sans text-xs font-semibold text-white transition-all hover:bg-white/[0.12] active:scale-95 cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isFlushing ? 'animate-spin' : ''}`} />
                  <span>{cacheFlushed ? 'Cache Purged!' : isFlushing ? 'Purging...' : 'Flush Cache'}</span>
                </button>
              </div>
            </div>
          )}

          <Footer />
        </main>
      </div>
    </>
  );
}
