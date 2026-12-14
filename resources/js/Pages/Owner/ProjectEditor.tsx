import { Head, Link, router } from '@inertiajs/react';
import { PageProps } from '@/types';
import { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Save, 
  Check, 
  ExternalLink, 
  Trash2, 
  Plus, 
  AlertCircle,
  Eye
} from 'lucide-react';
import { MinimalNavbar } from '@/Components/ui/minimal-navbar';
import { Footer } from '@/Components/ui/footer';
import { ImageUploader, BatchImageUploader } from '@/Components/ui/image-uploader';
import { ProjectDetailData, ProjectGalleryItem } from '@/types/portfolio';
import { useSiteConfig } from '@/data/siteConfig';

interface CategoryItem {
  id: number;
  name: string;
  slug: string;
}

interface ProjectEditorProps extends PageProps {
  slug?: string | null;
  project?: any;
  categories?: Array<CategoryItem | string>;
}

export default function ProjectEditor({ slug, project: dbProject, categories: dbCategories }: ProjectEditorProps) {
  const { config } = useSiteConfig();
  const isEditMode = Boolean(slug);

  const availableCategories: CategoryItem[] = (dbCategories && dbCategories.length > 0)
    ? dbCategories.map((cat: any, idx: number) => {
        if (typeof cat === 'string') {
          return { id: idx + 1, name: cat, slug: cat.toLowerCase().replace(/\s+/g, '-') };
        }
        return cat;
      })
    : (config.projectCategories || []).map((cat, idx) => ({
        id: idx + 1,
        name: cat,
        slug: cat.toLowerCase().replace(/\s+/g, '-'),
      }));

  const emptyTemplate: ProjectDetailData = {
    id: '',
    category_id: availableCategories[0]?.id || null,
    category: availableCategories[0]?.name || 'Selected',
    title: '',
    subtitle: '',
    description: '',
    year: new Date().getFullYear().toString(),
    client: 'Enterprise Systems',
    role: 'Lead Fullstack Engineer & Systems Architect',
    impact: 'Engineered high-concurrency architecture with sub-millisecond dispatch',
    coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80',
    video_url: '',
    videoUrl: '',
    gallery: [],
    tags: ['Laravel 13', 'React', 'Inertia.js', 'Tailwind CSS'],
    stats: {
      label: 'Performance',
      value: '99.9%',
      sub: 'Zero Latency Degradation',
    },
    overview: [],
    challenges: [],
    solutions: [],
    stack: [],
    liveUrl: '',
    githubUrl: '',
  };

  const [formData, setFormData] = useState<ProjectDetailData>(dbProject || emptyTemplate);
  const [tagsRaw, setTagsRaw] = useState(dbProject?.tags ? dbProject.tags.join(', ') : 'Laravel 13, React, Inertia.js, Tailwind CSS');
  const [challengesRaw, setChallengesRaw] = useState(dbProject?.challenges ? dbProject.challenges.join('\n') : '');
  const [solutionsRaw, setSolutionsRaw] = useState(dbProject?.solutions ? dbProject.solutions.join('\n') : '');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (dbProject) {
      const matchedCat = availableCategories.find(c => c.id === dbProject.category_id || c.name.toLowerCase() === (dbProject.category || '').toLowerCase());
      setFormData({
        ...dbProject,
        category_id: dbProject.category_id || matchedCat?.id || null,
        category: matchedCat?.name || dbProject.category || (availableCategories[0]?.name ?? 'Selected'),
      });
      setTagsRaw(dbProject.tags ? dbProject.tags.join(', ') : '');
      setChallengesRaw(dbProject.challenges ? dbProject.challenges.join('\n') : '');
      setSolutionsRaw(dbProject.solutions ? dbProject.solutions.join('\n') : '');
    }
  }, [slug, dbProject, dbCategories]);

  const updateField = <K extends keyof ProjectDetailData>(key: K, value: ProjectDetailData[K]) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const updateStat = (field: 'label' | 'value' | 'sub', value: string) => {
    setFormData((prev) => ({
      ...prev,
      stats: {
        label: prev.stats?.label || '',
        value: prev.stats?.value || '',
        sub: prev.stats?.sub || '',
        [field]: value,
      },
    }));
  };

  const handleTitleChange = (val: string) => {
    setFormData((prev) => {
      const updated = { ...prev, title: val };
      if (!isEditMode && !prev.id) {
        updated.id = val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      }
      return updated;
    });
  };

  const addGalleryItem = () => {
    const newItem: ProjectGalleryItem = {
      id: `frame-${Date.now()}`,
      url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=80',
      title: 'Infrastructure Node',
      caption: 'Operations telemetry frame and signal monitor.',
    };
    setFormData((prev) => ({
      ...prev,
      gallery: [...(prev.gallery || []), newItem],
    }));
  };

  const handleBatchFrames = (items: { url: string; title: string; caption?: string }[]) => {
    const newItems: ProjectGalleryItem[] = items.map((item, idx) => ({
      id: `frame-${Date.now()}-${idx}`,
      url: item.url,
      title: item.title,
      caption: item.caption || '',
    }));
    setFormData((prev) => ({
      ...prev,
      gallery: [...(prev.gallery || []), ...newItems],
    }));
  };

  const updateGalleryItem = (index: number, field: keyof ProjectGalleryItem, value: string) => {
    setFormData((prev) => {
      const nextGallery = [...(prev.gallery || [])];
      nextGallery[index] = {
        ...nextGallery[index],
        [field]: value,
      };
      return {
        ...prev,
        gallery: nextGallery,
      };
    });
  };

  const removeGalleryItem = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      gallery: (prev.gallery || []).filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const finalSlug = (formData.id || formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')) || `project-${Date.now()}`;

    if (!finalSlug.trim() || !formData.title.trim()) {
      setErrorMessage('Project title and slug are required.');
      return;
    }

    const finalTags = tagsRaw
      .split(',')
      .map((t: string) => t.trim())
      .filter(Boolean);

    const finalChallenges = challengesRaw
      .split('\n')
      .map((line: string) => line.trim())
      .filter(Boolean);

    const finalSolutions = solutionsRaw
      .split('\n')
      .map((line: string) => line.trim())
      .filter(Boolean);

    const preparedProject: ProjectDetailData = {
      ...formData,
      id: finalSlug,
      tags: finalTags.length > 0 ? finalTags : ['Architecture', 'Fullstack'],
      challenges: finalChallenges.length > 0 ? finalChallenges : (formData.challenges || []),
      solutions: finalSolutions.length > 0 ? finalSolutions : (formData.solutions || []),
      overview: formData.overview?.length > 0 ? formData.overview : [formData.description],
    };

    const payload = {
      ...preparedProject,
      slug: finalSlug,
      category_id: formData.category_id,
      category: formData.category,
      cover_image: preparedProject.coverImage,
      video_url: preparedProject.video_url || preparedProject.videoUrl || null,
      live_url: preparedProject.liveUrl,
      github_url: preparedProject.githubUrl,
    };

    if (isEditMode && slug) {
      router.put(`/owner/projects/${slug}`, payload as any, {
        onSuccess: () => {
          setSaveSuccess(true);
          setTimeout(() => {
            setSaveSuccess(false);
            router.visit('/owner/settings');
          }, 800);
        },
        onError: (err) => {
          const first = Object.values(err)[0];
          setErrorMessage(typeof first === 'string' ? first : 'Failed to update project in database.');
        }
      });
    } else {
      router.post('/owner/projects', payload as any, {
        onSuccess: () => {
          setSaveSuccess(true);
          setTimeout(() => {
            setSaveSuccess(false);
            router.visit('/owner/settings');
          }, 800);
        },
        onError: (err) => {
          const first = Object.values(err)[0];
          setErrorMessage(typeof first === 'string' ? first : 'Failed to create project in database.');
        }
      });
    }
  };

  const handleDelete = () => {
    if (slug) {
      router.delete(`/owner/projects/${slug}`, {
        onSuccess: () => router.visit('/owner/settings'),
      });
    }
  };

  return (
    <>
      <Head title={`${isEditMode ? 'Edit Project' : 'New Project'}: ${formData.title || 'Project'} — Owner Console`} />

      <div className="min-h-screen bg-black text-[#f4f4f7] font-sans selection:bg-white selection:text-black pb-24">
        <MinimalNavbar />

        <main className="mx-auto max-w-7xl px-3.5 sm:px-8 lg:px-12 pt-14 pb-20">
          <div className="mb-8">
            <Link
              href="/owner/settings"
              className="inline-flex items-center gap-2 text-xs text-white/50 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Settings</span>
            </Link>
          </div>

          <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-2.5 py-0.5 text-[11px] font-medium text-white/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Portfolio Project Editor
                </span>
                <span className="font-sans text-xs text-white/40 font-mono">
                  /owner/projects/{isEditMode ? `${slug}/edit` : 'create'}
                </span>
              </div>

              <h1 className="font-sans text-3xl sm:text-5xl font-normal tracking-tight text-white">
                {isEditMode ? 'Edit ' : 'New '}
                <span className="font-script text-4xl sm:text-6xl text-white/85 lowercase">
                  project
                </span>{' '}
                details
              </h1>

              <p className="mt-3 font-sans text-sm sm:text-base text-white/60 max-w-2xl font-light text-justify">
                Architectural configuration, technical parameters, and project overview. All updates sync directly across the public portfolio.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {isEditMode && formData.id && (
                <Link
                  href={`/projects/${formData.id}`}
                  target="_blank"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 font-sans text-xs font-semibold text-white/80 transition-colors hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
                >
                  <Eye className="h-3.5 w-3.5 text-white/60" />
                  <span>Public Preview</span>
                  <ExternalLink className="h-3 w-3 text-white/40" />
                </Link>
              )}

              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-6 font-sans text-xs font-semibold text-black shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                {saveSuccess ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-700" />
                    <span>Saved!</span>
                  </>
                ) : (
                  <>
                    <Save className="h-3.5 w-3.5 text-black" />
                    <span>{isEditMode ? 'Save Changes' : 'Publish Project'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {errorMessage && (
            <div className="mb-8 flex items-center gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-xs text-red-300 font-sans">
              <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-12">
            <section className="rounded-2xl border border-white/[0.08] bg-[#070707] p-6 sm:p-8 space-y-6">
              <div className="border-b border-white/[0.06] pb-3">
                <h2 className="font-sans text-lg font-medium text-white">
                  Project Identity & Category
                </h2>
                <p className="font-sans text-xs text-white/50 mt-0.5">
                  Core metadata and canonical identifier for the project.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Project Title
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="e.g. OmniPulse — Cloud Infrastructure Telemetry"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm text-white placeholder-white/20 focus:border-white/40 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Project Slug
                  </label>
                  <input
                    type="text"
                    required
                    disabled={isEditMode}
                    value={formData.id}
                    onChange={(e) => updateField('id', e.target.value)}
                    placeholder="omnipulse"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-mono text-sm text-white placeholder-white/20 focus:border-white/40 focus:outline-none disabled:opacity-50"
                  />
                  <span className="block mt-1 font-mono text-[11px] text-white/30">
                    Public URL: /projects/{formData.id || 'project-slug'}
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block font-sans text-xs font-medium text-white/70">
                      Category Reference
                    </label>
                    <Link
                      href="/owner/settings"
                      className="font-sans text-[11px] text-white/40 hover:text-white transition-colors"
                    >
                      Manage Categories →
                    </Link>
                  </div>

                  <select
                    required
                    value={formData.category_id || ''}
                    onChange={(e) => {
                      const selectedId = Number(e.target.value);
                      const selectedCat = availableCategories.find(c => c.id === selectedId);
                      if (selectedCat) {
                        setFormData(prev => ({
                          ...prev,
                          category_id: selectedCat.id,
                          category: selectedCat.name,
                        }));
                      }
                    }}
                    className="w-full rounded-xl border border-white/10 bg-[#070707] px-4 py-3 font-sans text-sm text-white focus:border-white/40 focus:outline-none cursor-pointer"
                  >
                    <option value="" disabled>-- Select Category Reference --</option>
                    {availableCategories.map((cat) => (
                      <option key={cat.id} value={cat.id} className="bg-black text-white">
                        {cat.name}
                      </option>
                    ))}
                  </select>

                  {availableCategories.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                      <span className="text-[11px] text-white/40 mr-1 font-sans">
                        Quick Select:
                      </span>
                      {availableCategories.map((cat) => {
                        const isSelected = formData.category_id === cat.id || (!formData.category_id && formData.category === cat.name);
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => {
                              setFormData(prev => ({
                                ...prev,
                                category_id: cat.id,
                                category: cat.name,
                              }));
                            }}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-sans transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-white text-black font-semibold shadow-md'
                                : 'bg-white/[0.04] text-white/60 hover:text-white hover:bg-white/10 border border-white/10'
                            }`}
                          >
                            {cat.name}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <span className="block mt-2 font-sans text-[11px] text-white/35">
                    Proyek ini terhubung secara relasional ke referensi kategori. Jika nama kategori diubah di Settings, nama pada proyek ini akan otomatis ikut terupdate.
                  </span>
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Year
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.year}
                    onChange={(e) => updateField('year', e.target.value)}
                    placeholder="2025"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm text-white placeholder-white/20 focus:border-white/40 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                  Subtitle
                </label>
                <input
                  type="text"
                  required
                  value={formData.subtitle}
                  onChange={(e) => updateField('subtitle', e.target.value)}
                  placeholder="e.g. Real-time incident management, automated dispatch, and network SLA monitoring."
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm text-white placeholder-white/20 focus:border-white/40 focus:outline-none"
                />
              </div>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#070707] p-6 sm:p-8 space-y-6">
              <div className="border-b border-white/[0.06] pb-3">
                <h2 className="font-sans text-lg font-medium text-white">
                  Client, Role & Strategic Impact
                </h2>
                <p className="font-sans text-xs text-white/50 mt-0.5">
                  Operational context and measurable engineering outcomes.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Client
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.client}
                    onChange={(e) => updateField('client', e.target.value)}
                    placeholder="Telecommunications & Infrastructure"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm text-white placeholder-white/20 focus:border-white/40 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Engineering Role
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.role}
                    onChange={(e) => updateField('role', e.target.value)}
                    placeholder="Lead Fullstack Engineer & Systems Architect"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm text-white placeholder-white/20 focus:border-white/40 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                  Strategic Impact Statement
                </label>
                <input
                  type="text"
                  required
                  value={formData.impact}
                  onChange={(e) => updateField('impact', e.target.value)}
                  placeholder="e.g. 40M+ daily events processed with 99.98% SLA compliance"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm text-white placeholder-white/20 focus:border-white/40 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2 border-t border-white/[0.06]">
                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Highlight KPI Label
                  </label>
                  <input
                    type="text"
                    value={formData.stats?.label || ''}
                    onChange={(e) => updateStat('label', e.target.value)}
                    placeholder="SLA Tracking"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-xs text-white focus:border-white/40 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Highlight KPI Value
                  </label>
                  <input
                    type="text"
                    value={formData.stats?.value || ''}
                    onChange={(e) => updateStat('value', e.target.value)}
                    placeholder="99.98%"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-xs text-white focus:border-white/40 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Highlight KPI Subtext
                  </label>
                  <input
                    type="text"
                    value={formData.stats?.sub || ''}
                    onChange={(e) => updateStat('sub', e.target.value)}
                    placeholder="Zero Missed Escalations"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 font-sans text-xs text-white focus:border-white/40 focus:outline-none"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#070707] p-6 sm:p-8 space-y-6">
              <div className="border-b border-white/[0.06] pb-3">
                <h2 className="font-sans text-lg font-medium text-white">
                  Architecture & Project Overview
                </h2>
                <p className="font-sans text-xs text-white/50 mt-0.5">
                  In-depth breakdown of engineering challenges, architectural solutions, and system mechanics.
                </p>
              </div>

              <div>
                <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                  Overview Narrative
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Incident management and real-time network telemetry system. Provides proactive fault detection, SLA tracking, and ticket escalation workflows for distributed operations."
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm leading-relaxed text-white text-justify placeholder-white/20 focus:border-white/40 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Technical Challenges (one per line)
                  </label>
                  <textarea
                    rows={5}
                    value={challengesRaw}
                    onChange={(e) => setChallengesRaw(e.target.value)}
                    placeholder="High-throughput telemetry ingestion from distributed network nodes concurrently.&#10;Ultra-low latency query retrieval without degrading primary database performance.&#10;Automated incident escalation without missed dispatch windows."
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-xs leading-relaxed text-white text-justify placeholder-white/20 focus:border-white/40 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Engineering Solutions (one per line)
                  </label>
                  <textarea
                    rows={5}
                    value={solutionsRaw}
                    onChange={(e) => setSolutionsRaw(e.target.value)}
                    placeholder="Asynchronous queue workers with distributed batch pipeline ingestion.&#10;Targeted relational table partitioning and compound indexing for microsecond lookups.&#10;Event-driven dispatch state machine with end-to-end SLA verification."
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-xs leading-relaxed text-white text-justify placeholder-white/20 focus:border-white/40 focus:outline-none"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#070707] p-6 sm:p-8 space-y-6">
              <div className="border-b border-white/[0.06] pb-3">
                <h2 className="font-sans text-lg font-medium text-white">
                  Visual Media & Cover Assets
                </h2>
                <p className="font-sans text-xs text-white/50 mt-0.5">
                  Primary cover artwork and technical documentation photos for this project.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <ImageUploader
                    value={formData.coverImage}
                    onChange={(url) => updateField('coverImage', url)}
                    label="Primary Cover Artwork"
                    description="Upload a high-resolution photo or primary cover image (≤2 MB)."
                    aspectRatio="16/9"
                  />
                </div>
                <div>
                  <ImageUploader
                    value={formData.video_url || formData.videoUrl || ''}
                    onChange={(url) => {
                      updateField('video_url', url);
                      updateField('videoUrl', url);
                    }}
                    label="Featured Project Video (Optional)"
                    description="Upload a video walkthrough or MP4/WebM demo (≤100 MB). Sits alongside photos in the project media frame."
                    aspectRatio="16/9"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.06] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-sans text-sm font-medium text-white">
                      Gallery Documentation Frames ({formData.gallery?.length || 0})
                    </h3>
                    <p className="font-sans text-xs text-white/40">
                      Operational console captures, architectural topologies, and system telemetry frames.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <BatchImageUploader
                      onImagesUploaded={handleBatchFrames}
                      buttonLabel="Upload Photos or Videos"
                    />
                    <button
                      type="button"
                      onClick={addGalleryItem}
                      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/[0.05] px-3.5 font-sans text-xs text-white hover:bg-white/[0.12] transition-colors cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add Frame</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-6">
                  {(formData.gallery || []).map((frame, index) => (
                    <div
                      key={frame.id || index}
                      className="rounded-2xl border border-white/10 bg-[#070707] p-5 sm:p-6 transition-all hover:border-white/20 shadow-xl"
                    >
                      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5 mb-5">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs font-semibold text-white/50 bg-white/[0.04] px-2.5 py-1 rounded-md border border-white/10">
                            #{String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="font-sans text-sm font-semibold text-white">
                            {frame.title || 'Untitled Documentation Frame'}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeGalleryItem(index)}
                          className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 text-xs font-sans font-medium text-red-400 hover:bg-red-500/20 hover:border-red-500/50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Remove Frame</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <div className="lg:col-span-5 w-full">
                          <ImageUploader
                            value={frame.url}
                            onChange={(url) => updateGalleryItem(index, 'url', url)}
                            aspectRatio="16/9"
                          />
                        </div>

                        <div className="lg:col-span-7 space-y-4">
                          <div>
                            <label className="block text-[11px] font-sans font-medium text-white/60 mb-1.5">
                              Frame Title
                            </label>
                            <input
                              type="text"
                              value={frame.title}
                              onChange={(e) => updateGalleryItem(index, 'title', e.target.value)}
                              placeholder="e.g. Telemetry Architecture Console"
                              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 font-sans text-xs text-white placeholder-white/20 focus:border-white/40 focus:outline-none transition-colors"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-sans font-medium text-white/60 mb-1.5">
                              Caption & Technical Context
                            </label>
                            <textarea
                              rows={3}
                              value={frame.caption}
                              onChange={(e) => updateGalleryItem(index, 'caption', e.target.value)}
                              placeholder="Operational context, architectural topology, or telemetry details..."
                              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 font-sans text-xs text-white placeholder-white/20 focus:border-white/40 focus:outline-none transition-colors text-justify resize-none"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#070707] p-6 sm:p-8 space-y-6">
              <div className="border-b border-white/[0.06] pb-3">
                <h2 className="font-sans text-lg font-medium text-white">
                  Technology Stack & External Links
                </h2>
                <p className="font-sans text-xs text-white/50 mt-0.5">
                  Implemented technical stack and reference links to live deployment or repositories.
                </p>
              </div>

              <div>
                <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                  Technology Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={tagsRaw}
                  onChange={(e) => setTagsRaw(e.target.value)}
                  placeholder="Laravel 13, React, Inertia.js, Tailwind CSS, MySQL"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm text-white placeholder-white/20 focus:border-white/40 focus:outline-none"
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  {tagsRaw.split(',').map((t: string) => t.trim()).filter(Boolean).map((tag: string) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/70 font-sans"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-white/[0.06]">
                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Live Demo URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={formData.liveUrl || ''}
                    onChange={(e) => updateField('liveUrl', e.target.value)}
                    placeholder="https://omnipulse.example.com"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm text-white placeholder-white/20 focus:border-white/40 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-white/70 mb-2">
                    Source Code URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={formData.githubUrl || ''}
                    onChange={(e) => updateField('githubUrl', e.target.value)}
                    placeholder="https://github.com/username/project"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-sans text-sm text-white placeholder-white/20 focus:border-white/40 focus:outline-none"
                  />
                </div>
              </div>
            </section>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/[0.08]">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <Link
                  href="/owner/settings"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] px-6 font-sans text-xs font-semibold text-white/70 hover:text-white transition-colors cursor-pointer w-full sm:w-auto"
                >
                  Cancel
                </Link>

                {isEditMode && (
                  <button
                    type="button"
                    onClick={() => setDeleteConfirm(true)}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-5 font-sans text-xs font-semibold text-red-400 hover:bg-red-500/20 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete Project</span>
                  </button>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-8 font-sans text-xs font-semibold text-black shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer w-full sm:w-auto"
              >
                {saveSuccess ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-700" />
                    <span>Saved! Redirecting...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 text-black" />
                    <span>{isEditMode ? 'Save All Changes' : 'Publish Project'}</span>
                  </>
                )}
              </button>
            </div>

            {deleteConfirm && (
              <div className="rounded-2xl border border-red-500/30 bg-red-950/20 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-sm text-red-300">
                  <AlertCircle className="h-5 w-5 text-red-400 shrink-0" />
                  <span>Are you sure you want to permanently delete this project from the portfolio?</span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="h-9 px-5 rounded-full bg-red-600 hover:bg-red-500 text-white font-sans text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Delete Project
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteConfirm(false)}
                    className="h-9 px-5 rounded-full border border-white/20 bg-white/[0.05] text-white/70 hover:text-white font-sans text-xs transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </form>

          <Footer />
        </main>
      </div>
    </>
  );
}
