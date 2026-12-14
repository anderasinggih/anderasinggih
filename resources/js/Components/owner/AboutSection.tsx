import { useState } from 'react';
import { router } from '@inertiajs/react';
import { Save, Check, Plus, Trash2, Edit3 } from 'lucide-react';
import { SiteConfig, AboutPhotoItem } from '@/data/siteConfig';
import { ExperienceItem } from '@/types/portfolio';
import { BatchImageUploader } from '@/Components/ui/image-uploader';

interface AboutSectionProps {
  formState: SiteConfig;
  setFormState: React.Dispatch<React.SetStateAction<SiteConfig>>;
  experiences: ExperienceItem[];
  onSave: () => void;
  saving: boolean;
  saved: boolean;
}

export function AboutSection({
  formState,
  setFormState,
  experiences,
  onSave,
  saving,
  saved,
}: AboutSectionProps) {
  const [showExpForm, setShowExpForm] = useState(false);
  const [editingExpId, setEditingExpId] = useState<number | null>(null);
  const [expRole, setExpRole] = useState('');
  const [expCompany, setExpCompany] = useState('');
  const [expPeriod, setExpPeriod] = useState('');
  const [expDescription, setExpDescription] = useState('');
  const [expTags, setExpTags] = useState('');

  const aboutContent = formState.aboutContent || { philosophy: '', pillars: [], competencies: [] };

  const updateAboutContent = (patch: Partial<NonNullable<SiteConfig['aboutContent']>>) => {
    setFormState((prev) => ({
      ...prev,
      aboutContent: {
        philosophy: prev.aboutContent?.philosophy || '',
        pillars: prev.aboutContent?.pillars || [],
        competencies: prev.aboutContent?.competencies || [],
        ...patch,
      },
    }));
  };

  const openEditExperience = (exp: ExperienceItem) => {
    setEditingExpId(exp.id);
    setExpRole(exp.role);
    setExpCompany(exp.company);
    setExpPeriod(exp.period);
    setExpDescription(exp.description);
    setExpTags((exp.tags || []).join(', '));
    setShowExpForm(true);
  };

  const resetExpForm = () => {
    setEditingExpId(null);
    setExpRole('');
    setExpCompany('');
    setExpPeriod('');
    setExpDescription('');
    setExpTags('');
    setShowExpForm(false);
  };

  const handleSaveExperience = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      role: expRole.trim(),
      company: expCompany.trim(),
      period: expPeriod.trim(),
      description: expDescription.trim(),
      tags: expTags.split(',').map((t) => t.trim()).filter(Boolean),
    };
    if (!payload.role || !payload.company || !payload.period || !payload.description) return;

    if (editingExpId) {
      router.put(`/owner/experiences/${editingExpId}`, payload, {
        preserveScroll: true,
        onSuccess: resetExpForm,
      });
    } else {
      router.post('/owner/experiences', payload, {
        preserveScroll: true,
        onSuccess: resetExpForm,
      });
    }
  };

  const handleDeleteExperience = (id: number) => {
    if (!window.confirm('Delete this experience entry?')) return;
    router.delete(`/owner/experiences/${id}`, { preserveScroll: true });
  };

  const handleAddPhotos = (items: { url: string; title: string; caption?: string }[]) => {
    const appended: AboutPhotoItem[] = items.map((item, idx) => ({
      id: `about-${Date.now()}-${idx}`,
      url: item.url,
      title: item.title || 'Studio Archive',
      caption: item.caption || '',
      category: 'Archive',
    }));
    setFormState((prev) => ({
      ...prev,
      aboutPhotos: [...(prev.aboutPhotos || []), ...appended],
    }));
  };

  const handleRemovePhoto = (id: string) => {
    setFormState((prev) => ({
      ...prev,
      aboutPhotos: (prev.aboutPhotos || []).filter((p) => p.id !== id),
    }));
  };

  return (
    <div className="space-y-6">
      <div className="studio-card p-5 space-y-4">
        <p className="studio-section-label">Philosophy & Competencies</p>
        <div>
          <label className="studio-label">Engineering Philosophy</label>
          <textarea
            rows={4}
            value={aboutContent.philosophy}
            onChange={(e) => updateAboutContent({ philosophy: e.target.value })}
            className="studio-textarea"
          />
        </div>
        <div>
          <label className="studio-label">Technical Competencies (comma separated)</label>
          <textarea
            rows={3}
            value={(aboutContent.competencies || []).join(', ')}
            onChange={(e) =>
              updateAboutContent({
                competencies: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
              })
            }
            className="studio-textarea"
          />
        </div>
      </div>

      <div className="studio-card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <p className="studio-section-label mb-0">Work Experience ({experiences.length})</p>
          <button
            type="button"
            onClick={() => {
              resetExpForm();
              setShowExpForm((v) => !v);
            }}
            className="studio-btn-secondary h-8 px-3"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add</span>
          </button>
        </div>

        {showExpForm && (
          <form onSubmit={handleSaveExperience} className="rounded-xl border border-white/15 bg-black p-4 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={expRole}
                onChange={(e) => setExpRole(e.target.value)}
                placeholder="Role (e.g. Software Engineer)"
                className="studio-input"
                required
              />
              <input
                type="text"
                value={expCompany}
                onChange={(e) => setExpCompany(e.target.value)}
                placeholder="Company"
                className="studio-input"
                required
              />
            </div>
            <input
              type="text"
              value={expPeriod}
              onChange={(e) => setExpPeriod(e.target.value)}
              placeholder="Period (e.g. 2024 — Present)"
              className="studio-input"
              required
            />
            <textarea
              rows={3}
              value={expDescription}
              onChange={(e) => setExpDescription(e.target.value)}
              placeholder="Key responsibilities & outcomes"
              className="studio-textarea"
              required
            />
            <input
              type="text"
              value={expTags}
              onChange={(e) => setExpTags(e.target.value)}
              placeholder="Tags (comma separated)"
              className="studio-input text-xs"
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={resetExpForm} className="studio-btn-secondary h-9">
                Cancel
              </button>
              <button type="submit" className="studio-btn-primary h-9">
                {editingExpId ? 'Update' : 'Add Experience'}
              </button>
            </div>
          </form>
        )}

        <div className="divide-y divide-white/[0.06] rounded-xl border border-white/[0.08] bg-black overflow-hidden">
          {experiences.length === 0 ? (
            <p className="p-4 font-sans text-xs text-white/45">No experiences added yet.</p>
          ) : (
            experiences.map((exp) => (
              <div key={exp.id} className="flex items-start justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="font-sans text-sm font-medium text-white">{exp.role}</p>
                  <p className="font-sans text-xs text-white/50">{exp.company} · {exp.period}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditExperience(exp)}
                    className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/[0.06] cursor-pointer"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteExperience(exp.id)}
                    className="p-2 rounded-lg text-white/50 hover:text-red-400 hover:bg-white/[0.06] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="studio-card p-5 space-y-4">
        <p className="studio-section-label">About Photo Archive ({(formState.aboutPhotos || []).length})</p>
        <BatchImageUploader onImagesUploaded={handleAddPhotos} />
        {(formState.aboutPhotos || []).length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            {formState.aboutPhotos.map((photo) => (
              <div key={photo.id} className="relative overflow-hidden rounded-xl border border-white/[0.1] bg-black aspect-[4/3]">
                <img src={photo.url} alt={photo.title} className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => handleRemovePhoto(photo.id)}
                  className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-black/80 text-white hover:text-red-400 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-end">
        <button type="button" onClick={onSave} disabled={saving} className="studio-btn-primary">
          {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
          <span>{saved ? 'Saved' : saving ? 'Saving...' : 'Save About & Photos'}</span>
        </button>
      </div>
    </div>
  );
}
