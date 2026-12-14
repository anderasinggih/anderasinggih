import { Save, Check, Plus, Trash2 } from 'lucide-react';
import { SiteConfig } from '@/data/siteConfig';

interface HeroMetricsSectionProps {
  formState: SiteConfig;
  setFormState: React.Dispatch<React.SetStateAction<SiteConfig>>;
  onSave: () => void;
  saving: boolean;
  saved: boolean;
}

export function HeroMetricsSection({
  formState,
  setFormState,
  onSave,
  saving,
  saved,
}: HeroMetricsSectionProps) {
  const updateHero = (key: keyof SiteConfig['hero'], value: string) => {
    setFormState((prev) => ({
      ...prev,
      hero: { ...prev.hero, [key]: value },
    }));
  };

  const updateMetric = (idx: number, field: string, value: any) => {
    setFormState((prev) => {
      const next = [...prev.metrics];
      next[idx] = { ...next[idx], [field]: value };
      return { ...prev, metrics: next };
    });
  };

  const addMetric = () => {
    setFormState((prev) => ({
      ...prev,
      metrics: [...prev.metrics, { tag: 'METRIC', value: '0', change: '+0%', label: 'Label', isPositive: true }],
    }));
  };

  const removeMetric = (idx: number) => {
    setFormState((prev) => ({
      ...prev,
      metrics: prev.metrics.filter((_, i) => i !== idx),
    }));
  };

  const updateCapability = (idx: number, field: string, value: any) => {
    setFormState((prev) => {
      const next = [...prev.capabilities];
      next[idx] = { ...next[idx], [field]: value };
      return { ...prev, capabilities: next };
    });
  };

  const addCapability = () => {
    setFormState((prev) => ({
      ...prev,
      capabilities: [
        ...prev.capabilities,
        { id: `cap-${Date.now()}`, title: 'New Capability', description: '', tags: [] },
      ],
    }));
  };

  const removeCapability = (idx: number) => {
    setFormState((prev) => ({
      ...prev,
      capabilities: prev.capabilities.filter((_, i) => i !== idx),
    }));
  };

  return (
    <div className="space-y-6">
      <div className="studio-card p-5 space-y-4">
        <p className="studio-section-label">Hero Copy & CTAs</p>
        <div>
          <label className="studio-label">Top Label</label>
          <input
            type="text"
            value={formState.hero.topBadge}
            onChange={(e) => updateHero('topBadge', e.target.value)}
            className="studio-input"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="studio-label">Headline Lead</label>
            <input
              type="text"
              value={formState.hero.headlineLead}
              onChange={(e) => updateHero('headlineLead', e.target.value)}
              className="studio-input"
            />
          </div>
          <div>
            <label className="studio-label">Scramble Word</label>
            <input
              type="text"
              value={formState.hero.headlineScramble}
              onChange={(e) => updateHero('headlineScramble', e.target.value)}
              className="studio-input"
            />
          </div>
          <div>
            <label className="studio-label">Headline Tail</label>
            <input
              type="text"
              value={formState.hero.headlineTail}
              onChange={(e) => updateHero('headlineTail', e.target.value)}
              className="studio-input"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="studio-label">Primary CTA</label>
            <input
              type="text"
              value={formState.hero.ctaPrimaryLabel}
              onChange={(e) => updateHero('ctaPrimaryLabel', e.target.value)}
              className="studio-input"
            />
          </div>
          <div>
            <label className="studio-label">Secondary CTA</label>
            <input
              type="text"
              value={formState.hero.ctaSecondaryLabel}
              onChange={(e) => updateHero('ctaSecondaryLabel', e.target.value)}
              className="studio-input"
            />
          </div>
        </div>
      </div>

      <div className="studio-card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <p className="studio-section-label mb-0">KPI Metrics ({formState.metrics.length})</p>
          <button type="button" onClick={addMetric} className="studio-btn-secondary h-8 px-3">
            <Plus className="h-3.5 w-3.5" />
            <span>Add</span>
          </button>
        </div>

        <div className="space-y-3">
          {formState.metrics.map((m, idx) => (
            <div key={idx} className="rounded-xl border border-white/[0.08] bg-black p-3.5 space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <input
                  type="text"
                  value={m.tag}
                  onChange={(e) => updateMetric(idx, 'tag', e.target.value)}
                  placeholder="Tag"
                  className="studio-input text-xs"
                />
                <input
                  type="text"
                  value={m.value}
                  onChange={(e) => updateMetric(idx, 'value', e.target.value)}
                  placeholder="Value"
                  className="studio-input text-xs"
                />
                <input
                  type="text"
                  value={m.change}
                  onChange={(e) => updateMetric(idx, 'change', e.target.value)}
                  placeholder="Change"
                  className="studio-input text-xs"
                />
                <input
                  type="text"
                  value={m.label}
                  onChange={(e) => updateMetric(idx, 'label', e.target.value)}
                  placeholder="Label"
                  className="studio-input text-xs"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => removeMetric(idx)}
                  className="inline-flex items-center gap-1 font-sans text-xs text-white/45 hover:text-red-400 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Remove</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="studio-card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <p className="studio-section-label mb-0">Capabilities ({formState.capabilities.length})</p>
          <button type="button" onClick={addCapability} className="studio-btn-secondary h-8 px-3">
            <Plus className="h-3.5 w-3.5" />
            <span>Add</span>
          </button>
        </div>

        <div className="space-y-3">
          {formState.capabilities.map((cap, idx) => (
            <div key={cap.id || idx} className="rounded-xl border border-white/[0.08] bg-black p-3.5 space-y-3">
              <input
                type="text"
                value={cap.title}
                onChange={(e) => updateCapability(idx, 'title', e.target.value)}
                placeholder="Capability title"
                className="studio-input"
              />
              <textarea
                rows={2}
                value={cap.description}
                onChange={(e) => updateCapability(idx, 'description', e.target.value)}
                placeholder="Description"
                className="studio-textarea"
              />
              <input
                type="text"
                value={(cap.tags || []).join(', ')}
                onChange={(e) =>
                  updateCapability(
                    idx,
                    'tags',
                    e.target.value.split(',').map((t) => t.trim()).filter(Boolean)
                  )
                }
                placeholder="Tags (comma separated)"
                className="studio-input text-xs"
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => removeCapability(idx)}
                  className="inline-flex items-center gap-1 font-sans text-xs text-white/45 hover:text-red-400 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Remove</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button type="button" onClick={onSave} disabled={saving} className="studio-btn-primary">
          {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
          <span>{saved ? 'Saved' : saving ? 'Saving...' : 'Save Hero & Metrics'}</span>
        </button>
      </div>
    </div>
  );
}
