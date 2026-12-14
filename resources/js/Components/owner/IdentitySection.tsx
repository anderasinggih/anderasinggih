import { useRef, useState } from 'react';
import { router } from '@inertiajs/react';
import { Save, Check, Camera, Trash2, Loader2 } from 'lucide-react';
import { SiteConfig } from '@/data/siteConfig';
import { AuthorAvatar } from '@/Components/ui/author-avatar';
import { compressImageToHD } from '@/lib/image-compressor';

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
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [avatarError, setAvatarError] = useState<string | null>(null);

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

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingAvatar(true);
    setAvatarError(null);

    try {
      let fileToUpload: File = file;
      if (file.type.startsWith('image/')) {
        try {
          const compressed = await compressImageToHD(file, 1.2 * 1024 * 1024);
          fileToUpload = compressed.file;
        } catch {
          fileToUpload = file;
        }
      }

      const formData = new FormData();
      formData.append('file', fileToUpload);

      const res = await fetch('/api/upload-media', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
        credentials: 'same-origin',
      });

      if (!res.ok) {
        let detail = `HTTP ${res.status}`;
        try {
          const errJson = await res.json();
          if (errJson?.message) detail = errJson.message;
        } catch {}
        throw new Error(detail);
      }

      const data = await res.json();
      if (data?.url) {
        const nextIdentity = { ...formState.identity, avatar: data.url };
        updateIdentity('avatar', data.url);
        router.post('/owner/settings', { identity: nextIdentity }, { preserveScroll: true });
      }
    } catch (err: any) {
      setAvatarError(`Upload failed: ${err?.message || 'Unable to upload photo.'}`);
    } finally {
      setUploadingAvatar(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="studio-card p-5">
        <p className="studio-section-label">Profile Photo</p>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
          <div className="flex items-center gap-4">
            <AuthorAvatar
              src={formState.identity.avatar}
              name={formState.identity.fullName || 'Andera Singgih'}
              sizeClass="size-16"
            />
            <div>
              <p className="font-sans text-sm font-medium text-white">
                {formState.identity.fullName || 'Profile Avatar'}
              </p>
              <p className="font-sans text-xs text-white/45 mt-0.5">
                Used across Studio, Stream posts, and Schema.org Person.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarUpload}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploadingAvatar}
              onClick={() => fileInputRef.current?.click()}
              className="studio-btn-secondary h-9"
            >
              {uploadingAvatar ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Camera className="h-3.5 w-3.5" />
              )}
              <span>{uploadingAvatar ? 'Uploading...' : 'Change Photo'}</span>
            </button>

            {formState.identity.avatar && (
              <button
                type="button"
                onClick={() => {
                  const nextIdentity = { ...formState.identity, avatar: '' };
                  updateIdentity('avatar', '');
                  router.post('/owner/settings', { identity: nextIdentity }, { preserveScroll: true });
                }}
                title="Remove photo"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-white/55 hover:border-red-400/40 hover:text-red-400 transition-colors cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {avatarError && (
          <p className="mt-3 font-sans text-xs text-red-400">{avatarError}</p>
        )}
      </div>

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
