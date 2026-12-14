import { Save, Check } from 'lucide-react';
import { SiteConfig } from '@/data/siteConfig';

interface IdentitySectionProps {
  formState: SiteConfig;
  setFormState: React.Dispatch<React.SetStateAction<SiteConfig>>;
  onSave: () => void;
  saving: boolean;
  saved: boolean;
}

export function IdentitySection({
  formState,
  setFormState,
  onSave,
  saving,
  saved,
}: IdentitySectionProps) {
  const updateIdentity = (key: keyof SiteConfig['identity'], value: any) => {
    setFormState((prev) => ({
      ...prev,
      identity: { ...prev.identity, [key]: value },
    }));
  };

  const updateSocial = (key: keyof SiteConfig['identity']['socials'], value: string) => {
    setFormState((prev) => ({
      ...prev,
      identity: {
        ...prev.identity,
        socials: { ...prev.identity.socials, [key]: value },
      },
    }));
  };

  return (
    <div className="space-y-6">
      <div className="studio-card p-5 space-y-4">
        <p className="studio-section-label">Public Profile</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="studio-label">Full Name</label>
            <input
              type="text"
              value={formState.identity.fullName}
              onChange={(e) => updateIdentity('fullName', e.target.value)}
              className="studio-input"
            />
          </div>
          <div>
            <label className="studio-label">Role Title</label>
            <input
              type="text"
              value={formState.identity.roleTitle}
              onChange={(e) => updateIdentity('roleTitle', e.target.value)}
              className="studio-input"
            />
          </div>
          <div>
            <label className="studio-label">Email</label>
            <input
              type="email"
              value={formState.identity.email}
              onChange={(e) => updateIdentity('email', e.target.value)}
              className="studio-input"
            />
          </div>
          <div>
            <label className="studio-label">Phone / WhatsApp</label>
            <input
              type="text"
              value={formState.identity.phone}
              onChange={(e) => updateIdentity('phone', e.target.value)}
              className="studio-input"
            />
          </div>
        </div>

        <div>
          <label className="studio-label">Location</label>
          <input
            type="text"
            value={formState.identity.location}
            onChange={(e) => updateIdentity('location', e.target.value)}
            className="studio-input"
          />
        </div>

        <div>
          <label className="studio-label">Bio (used for About & SEO)</label>
          <textarea
            rows={4}
            value={formState.identity.bio}
            onChange={(e) => updateIdentity('bio', e.target.value)}
            className="studio-textarea"
          />
        </div>
      </div>

      <div className="studio-card p-5 space-y-4">
        <p className="studio-section-label">Social Profiles (Schema sameAs)</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="studio-label">GitHub URL</label>
            <input
              type="url"
              value={formState.identity.socials.github}
              onChange={(e) => updateSocial('github', e.target.value)}
              placeholder="https://github.com/..."
              className="studio-input"
            />
          </div>
          <div>
            <label className="studio-label">LinkedIn URL</label>
            <input
              type="url"
              value={formState.identity.socials.linkedin}
              onChange={(e) => updateSocial('linkedin', e.target.value)}
              placeholder="https://linkedin.com/in/..."
              className="studio-input"
            />
          </div>
          <div>
            <label className="studio-label">Behance URL</label>
            <input
              type="url"
              value={formState.identity.socials.behance}
              onChange={(e) => updateSocial('behance', e.target.value)}
              placeholder="https://behance.net/..."
              className="studio-input"
            />
          </div>
          <div>
            <label className="studio-label">Instagram URL</label>
            <input
              type="url"
              value={formState.identity.socials.instagram}
              onChange={(e) => updateSocial('instagram', e.target.value)}
              placeholder="https://instagram.com/..."
              className="studio-input"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button type="button" onClick={onSave} disabled={saving} className="studio-btn-primary">
          {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
          <span>{saved ? 'Saved' : saving ? 'Saving...' : 'Save Identity'}</span>
        </button>
      </div>
    </div>
  );
}
