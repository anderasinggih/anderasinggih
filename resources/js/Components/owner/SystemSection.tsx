import { Save, Check } from 'lucide-react';
import { SiteConfig } from '@/data/siteConfig';

export interface SystemInfoData {
  phpVersion: string;
  laravelVersion: string;
  environment: string;
  debug: boolean;
  database: string;
  serverTime: string;
}

interface AppearanceSectionProps {
  formState: SiteConfig;
  setFormState: React.Dispatch<React.SetStateAction<SiteConfig>>;
  onSave: () => void;
  saving: boolean;
  saved: boolean;
}

export function AppearanceSection({
  formState,
  setFormState,
  onSave,
  saving,
  saved,
}: AppearanceSectionProps) {
  const footer = formState.footer || { communityText: '', copyrightText: '' };

  return (
    <div className="space-y-6">
      <div className="studio-card p-5 space-y-4">
        <p className="studio-section-label">Footer Copy</p>
        <div>
          <label className="studio-label">Community / Closing Line</label>
          <input
            type="text"
            value={footer.communityText}
            onChange={(e) =>
              setFormState((prev) => ({
                ...prev,
                footer: { ...footer, communityText: e.target.value },
              }))
            }
            className="studio-input"
          />
        </div>
        <div>
          <label className="studio-label">Copyright Line</label>
          <input
            type="text"
            value={footer.copyrightText}
            onChange={(e) =>
              setFormState((prev) => ({
                ...prev,
                footer: { ...footer, copyrightText: e.target.value },
              }))
            }
            className="studio-input"
          />
        </div>
      </div>

      <div className="studio-card p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-sans text-sm font-medium text-white">3D Star Preloader</p>
            <p className="font-sans text-xs text-white/45 mt-0.5">
              Display ChromeStar transition overlay on initial visit and route change.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setFormState((prev) => ({
                ...prev,
                engine: { ...prev.engine, preloaderEnabled: !prev.engine.preloaderEnabled },
              }))
            }
            className={`relative h-7 w-12 rounded-full transition-colors cursor-pointer shrink-0 ${
              formState.engine.preloaderEnabled ? 'bg-white' : 'bg-white/15'
            }`}
          >
            <span
              className={`block size-5 rounded-full transition-transform ${
                formState.engine.preloaderEnabled
                  ? 'translate-x-6 bg-black'
                  : 'translate-x-1 bg-white/70'
              }`}
            />
          </button>
        </div>
      </div>

      <div className="flex justify-end">
        <button type="button" onClick={onSave} disabled={saving} className="studio-btn-primary">
          {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
          <span>{saved ? 'Saved' : saving ? 'Saving...' : 'Save Preferences'}</span>
        </button>
      </div>
    </div>
  );
}

export function SystemInfoSection({ systemInfo }: { systemInfo?: SystemInfoData }) {
  const rows = [
    { label: 'PHP Version', value: systemInfo?.phpVersion || '-' },
    { label: 'Laravel Version', value: systemInfo?.laravelVersion || '-' },
    { label: 'Environment', value: systemInfo?.environment || '-' },
    { label: 'Database', value: systemInfo?.database || '-' },
    { label: 'Debug Mode', value: systemInfo?.debug ? 'Enabled' : 'Disabled' },
    { label: 'Server Time', value: systemInfo?.serverTime || '-' },
  ];

  return (
    <div className="studio-card divide-y divide-white/[0.06] overflow-hidden">
      {rows.map((row) => (
        <div key={row.label} className="flex items-center justify-between px-4 py-3.5">
          <span className="font-sans text-xs text-white/50">{row.label}</span>
          <span className="font-sans text-sm text-white">{row.value}</span>
        </div>
      ))}
    </div>
  );
}
