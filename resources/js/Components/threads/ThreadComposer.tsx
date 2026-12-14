import { useState, useRef } from 'react';
import { router } from '@inertiajs/react';
import { ImagePlus, X, Send, Loader2 } from 'lucide-react';
import { ThreadMediaItem } from '@/types/thread';
import { compressImageToHD } from '@/lib/image-compressor';
import { isVideoMedia } from '@/lib/media';

interface ThreadComposerProps {
  parentId?: number | null;
  placeholder?: string;
  submitLabel?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

export function ThreadComposer({
  parentId = null,
  placeholder = 'Write a note or start a thread...',
  submitLabel = 'Publish',
  compact = false,
  onSuccess,
}: ThreadComposerProps) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [topic, setTopic] = useState('');
  const [media, setMedia] = useState<ThreadMediaItem[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const remaining = 4 - media.length;
    const toUpload = files.slice(0, remaining);
    if (toUpload.length === 0) return;

    setUploading(true);
    setError(null);

    try {
      const uploaded: ThreadMediaItem[] = [];
      for (const rawFile of toUpload) {
        const isVideo = rawFile.type.startsWith('video/') || isVideoMedia(rawFile.name);
        let fileToUpload: File = rawFile;

        if (!isVideo && rawFile.type.startsWith('image/')) {
          setUploadStatus('Compressing...');
          try {
            const compressed = await compressImageToHD(rawFile, 1.8 * 1024 * 1024);
            fileToUpload = compressed.file;
          } catch {
            fileToUpload = rawFile;
          }
        }

        setUploadStatus('Uploading...');
        const formData = new FormData();
        formData.append('file', fileToUpload);

        const res = await fetch('/api/upload-media', {
          method: 'POST',
          body: formData,
          headers: {
            Accept: 'application/json',
          },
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
        uploaded.push({
          url: data.url,
          type: data.type === 'video' ? 'video' : 'image',
          alt: title || rawFile.name,
        });
      }

      setMedia((prev) => [...prev, ...uploaded]);
    } catch (err: any) {
      setError(`Upload failed: ${err?.message || 'Unable to process file.'}`);
    } finally {
      setUploading(false);
      setUploadStatus('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim() || submitting) return;

    setSubmitting(true);
    setError(null);

    const fallbackAlt = title.trim()
      || body.trim().split(/\s+/).slice(0, 12).join(' ')
      || 'Stream media by Andera Singgih';

    const preparedMedia = media.map((item) => ({
      ...item,
      alt: fallbackAlt,
    }));

    router.post(
      '/owner/threads',
      {
        parent_id: parentId,
        title: !parentId && title.trim() ? title.trim() : null,
        body: body.trim(),
        topic: !parentId && topic.trim() ? topic.trim() : null,
        media: preparedMedia as any,
      },
      {
        preserveScroll: true,
        onSuccess: () => {
          setTitle('');
          setBody('');
          setTopic('');
          setMedia([]);
          setSubmitting(false);
          if (onSuccess) onSuccess();
        },
        onError: () => {
          setError('Unable to publish thread.');
          setSubmitting(false);
        },
      }
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-2xl border border-white/[0.1] bg-[#050505] ${compact ? 'p-4' : 'p-5 sm:p-6'}`}
    >
      {!parentId && !compact && (
        <div className="mb-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Optional headline for SEO"
            maxLength={160}
            className="sm:col-span-2 w-full rounded-lg border border-white/[0.08] bg-black px-3.5 py-2 font-sans text-xs text-white placeholder:text-white/30 focus:border-white/30 focus:outline-none focus:ring-0"
          />
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Topic (e.g. Engineering)"
            maxLength={48}
            className="w-full rounded-lg border border-white/[0.08] bg-black px-3.5 py-2 font-sans text-xs text-white placeholder:text-white/30 focus:border-white/30 focus:outline-none focus:ring-0"
          />
        </div>
      )}

      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder={placeholder}
        rows={compact ? 3 : 4}
        maxLength={5000}
        className="w-full resize-none rounded-lg border border-white/[0.08] bg-black px-3.5 py-3 font-sans text-sm leading-relaxed text-white placeholder:text-white/35 focus:border-white/30 focus:outline-none focus:ring-0"
      />

      {media.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {media.map((item, idx) => (
            <div key={`${item.url}-${idx}`} className="relative h-20 w-20 overflow-hidden rounded-lg border border-white/15 bg-black">
              {item.type === 'video' ? (
                <video src={item.url} className="h-full w-full object-cover" />
              ) : (
                <img src={item.url} alt={item.alt || ''} className="h-full w-full object-cover" />
              )}
              <button
                type="button"
                onClick={() => setMedia((prev) => prev.filter((_, i) => i !== idx))}
                aria-label="Remove media"
                className="absolute right-1 top-1 flex size-5 items-center justify-center rounded-full bg-black/80 text-white hover:bg-black cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      {error && (
        <p className="mt-2 font-sans text-xs text-red-400">{error}</p>
      )}

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,video/*"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading || media.length >= 4}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] px-3 py-1.5 font-sans text-xs text-white/65 transition-colors hover:border-white/30 hover:text-white disabled:opacity-40 cursor-pointer"
          >
            {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <ImagePlus className="h-3.5 w-3.5" />}
            <span>{uploading ? (uploadStatus || 'Uploading...') : `Media (${media.length}/4)`}</span>
          </button>
        </div>

        <button
          type="submit"
          disabled={!body.trim() || submitting || uploading}
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-1.5 font-sans text-xs font-semibold text-black transition-opacity hover:opacity-90 disabled:opacity-35 cursor-pointer"
        >
          <Send className="h-3.5 w-3.5" />
          <span>{submitting ? 'Publishing...' : submitLabel}</span>
        </button>
      </div>
    </form>
  );
}
