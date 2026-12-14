import React, { useState, useRef } from 'react';
import { UploadCloud, Link as LinkIcon, Check, Image as ImageIcon, Video, X, RefreshCw, Sparkles, Crop as CropIcon } from 'lucide-react';
import { compressImageToHD, uploadMediaFile, CompressionResult } from '@/lib/image-compressor';
import { isVideoMedia } from '@/lib/media';
import { cn } from '@/lib/utils';
import { ImageCropModal } from './image-crop-modal';

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  description?: string;
  aspectRatio?: '16/9' | '16/10' | '4/3' | '1/1' | 'auto';
  className?: string;
}

export function ImageUploader({
  value,
  onChange,
  label = 'Visual Asset',
  description = 'Upload a high-resolution photograph or MP4/WebM video (≤100 MB).',
  aspectRatio = '16/9',
  className,
}: ImageUploaderProps) {
  const [mode, setMode] = useState<'upload' | 'url'>('upload');
  const [urlInput, setUrlInput] = useState(value);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [compressionInfo, setCompressionInfo] = useState<CompressionResult | null>(null);
  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [cropSourceUrl, setCropSourceUrl] = useState<string>('');
  const [cropFileName, setCropFileName] = useState<string>('asset.jpg');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileProcess = async (file: File) => {
    const isVideo = file.type.startsWith('video/') || /\.(mp4|webm|mov|ogg|m4v)$/i.test(file.name);
    if (isVideo) {
      setIsProcessing(true);
      setStatusText('Uploading video to server...');
      try {
        const uploaded = await uploadMediaFile(file);
        onChange(uploaded.url);
        setUrlInput(uploaded.url);
        setStatusText('Video Ready');
      } catch (err) {
        alert('Video upload failed. Please verify file format and size (≤100 MB).');
      } finally {
        setIsProcessing(false);
        setTimeout(() => setStatusText(''), 3500);
      }
      return;
    }

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image or video file (JPG, PNG, WebP, MP4, WebM, etc).');
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setCropSourceUrl(objectUrl);
    setCropFileName(file.name);
    setCropModalOpen(true);
  };

  const handleCropComplete = async (croppedFile: File) => {
    setIsProcessing(true);
    setStatusText('Compressing to HD (≤2 MB)...');
    try {
      const result = await compressImageToHD(croppedFile);
      setCompressionInfo(result);

      setStatusText('Storing asset on server...');
      const uploaded = await uploadMediaFile(result.file);
      onChange(uploaded.url);
      setUrlInput(uploaded.url);
      setStatusText('HD Asset Ready');
    } catch (err) {
      alert('Image processing failed. Please try another image.');
    } finally {
      setIsProcessing(false);
      setTimeout(() => setStatusText(''), 3500);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileProcess(e.dataTransfer.files[0]);
    }
  };

  const handleUrlSubmit = () => {
    if (urlInput.trim()) {
      onChange(urlInput.trim());
      setCompressionInfo(null);
    }
  };

  const handleClear = () => {
    onChange('');
    setUrlInput('');
    setCompressionInfo(null);
  };

  const isValueVideo = isVideoMedia(value);

  return (
    <div className={cn('space-y-3', className)}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/mp4,video/webm,video/quicktime,video/ogg"
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            handleFileProcess(e.target.files[0]);
          }
        }}
      />

      {value ? (
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#060606] group shadow-lg">
          <div
            className={cn(
              'relative w-full overflow-hidden bg-black flex items-center justify-center',
              aspectRatio === '16/9' && 'aspect-[16/9]',
              aspectRatio === '16/10' && 'aspect-[16/10]',
              aspectRatio === '4/3' && 'aspect-[4/3]',
              aspectRatio === '1/1' && 'aspect-square',
              aspectRatio === 'auto' && 'aspect-[16/10]'
            )}
          >
            {isValueVideo ? (
              <video
                src={value}
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-contain bg-black"
              />
            ) : (
              <img
                src={value}
                alt="Asset Preview"
                className="h-full w-full object-cover"
              />
            )}
          </div>

          <div className="flex items-center justify-between border-t border-white/10 bg-[#0a0a0a] px-3.5 py-2.5 text-xs font-sans gap-2">
            <div className="flex items-center gap-1.5 truncate text-white/60 text-[11px] min-w-0">
              {isValueVideo ? (
                <Video className="h-3.5 w-3.5 shrink-0 text-white/70" />
              ) : (
                <ImageIcon className="h-3.5 w-3.5 shrink-0 text-white/40" />
              )}
              <span className="truncate">{value}</span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {!isValueVideo && (
                <button
                  type="button"
                  onClick={() => {
                    setCropSourceUrl(value);
                    setCropFileName('edited-asset.jpg');
                    setCropModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] font-sans font-medium text-white hover:bg-white/[0.15] transition-colors cursor-pointer"
                >
                  <CropIcon className="h-3 w-3" />
                  <span>Crop</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-md border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] font-sans font-medium text-white hover:bg-white/[0.15] transition-colors cursor-pointer"
              >
                Change
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="rounded-md border border-red-500/30 bg-red-500/10 px-2 py-1 text-[11px] font-sans text-red-400 hover:bg-red-500/20 transition-colors cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          {(label || description) ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                {label && (
                  <label className="block font-sans text-xs font-medium text-white/80">
                    {label}
                  </label>
                )}
                {description && (
                  <p className="font-sans text-[11px] text-white/45 mt-0.5">
                    {description}
                  </p>
                )}
              </div>

              <div className="inline-flex rounded-lg border border-white/10 bg-white/[0.02] p-0.5 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setMode('upload')}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-sans transition-all cursor-pointer',
                    mode === 'upload'
                      ? 'bg-white text-black font-semibold shadow-sm'
                      : 'text-white/50 hover:text-white'
                  )}
                >
                  <UploadCloud className="h-3 w-3" />
                  <span>Upload File</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode('url')}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-sans transition-all cursor-pointer',
                    mode === 'url'
                      ? 'bg-white text-black font-semibold shadow-sm'
                      : 'text-white/50 hover:text-white'
                  )}
                >
                  <LinkIcon className="h-3 w-3" />
                  <span>Direct URL</span>
                </button>
              </div>
            </div>
          ) : null}

          {mode === 'upload' ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={cn(
                'relative flex flex-col items-center justify-center rounded-xl border border-dashed p-6 text-center transition-all cursor-pointer select-none',
                isDragging
                  ? 'border-white bg-white/[0.08] scale-[1.01]'
                  : 'border-white/15 bg-white/[0.02] hover:border-white/35 hover:bg-white/[0.04]'
              )}
            >
              {isProcessing ? (
                <div className="flex flex-col items-center gap-2 py-4">
                  <RefreshCw className="h-6 w-6 animate-spin text-white" />
                  <p className="font-sans text-xs text-white/70">{statusText}</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 py-2">
                  <div className="rounded-full border border-white/15 bg-white/[0.06] p-3 text-white/70">
                    <UploadCloud className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-sans text-xs font-medium text-white">
                      Drop local photo or MP4/WebM video here, or <span className="underline underline-offset-4 text-white">browse</span>
                    </p>
                    <p className="font-sans text-[11px] text-white/40 mt-1">
                      Photos auto-compressed to HD ≤2 MB · Videos uploaded directly ≤100 MB
                    </p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleUrlSubmit();
                  }
                }}
                placeholder="https://.../photo.webp or video.mp4"
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 font-sans text-xs text-white placeholder-white/20 focus:border-white/40 focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={handleUrlSubmit}
                className="inline-flex h-9 items-center justify-center rounded-xl bg-white px-4 font-sans text-xs font-semibold text-black hover:bg-white/90 transition-colors shrink-0 cursor-pointer"
              >
                <Check className="h-3.5 w-3.5 mr-1" />
                <span>Apply</span>
              </button>
            </div>
          )}
        </div>
      )}

      {statusText && !isProcessing && (
        <div className="text-[11px] text-white/60 font-sans flex items-center gap-1.5">
          <Check className="h-3 w-3 text-emerald-400" />
          <span>{statusText}</span>
        </div>
      )}

      {compressionInfo && (
        <div className="flex items-center justify-between rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs text-emerald-300 font-sans">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
            <span>
              HD preserved: {compressionInfo.formattedOriginal} →{' '}
              <strong className="font-semibold text-white">
                {compressionInfo.formattedCompressed}
              </strong>{' '}
              ({compressionInfo.width}×{compressionInfo.height}px)
            </span>
          </div>
          <span className="text-[10px] text-emerald-300/80 uppercase tracking-wider">
            Optimized
          </span>
        </div>
      )}

      <ImageCropModal
        isOpen={cropModalOpen}
        imageSrc={cropSourceUrl}
        fileName={cropFileName}
        defaultAspectRatio={aspectRatio === '16/9' ? '16/9' : aspectRatio === '4/3' ? '4/3' : aspectRatio === '1/1' ? '1/1' : '16/10'}
        onClose={() => setCropModalOpen(false)}
        onCropComplete={handleCropComplete}
      />
    </div>
  );
}

interface BatchImageUploaderProps {
  onImagesUploaded: (items: { url: string; title: string; caption?: string; type?: 'image' | 'video' }[]) => void;
  className?: string;
  buttonLabel?: string;
}

export function BatchImageUploader({
  onImagesUploaded,
  className,
  buttonLabel = 'Upload Photos or Videos',
}: BatchImageUploaderProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressMsg, setProgressMsg] = useState('');
  const batchInputRef = useRef<HTMLInputElement>(null);

  const handleBatch = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    setIsProcessing(true);
    const uploadedList: { url: string; title: string; caption?: string; type?: 'image' | 'video' }[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const isVideo = file.type.startsWith('video/') || /\.(mp4|webm|mov|ogg|m4v)$/i.test(file.name);
      const isImage = file.type.startsWith('image/');
      if (!isVideo && !isImage) continue;

      if (isVideo) {
        setProgressMsg(`Uploading video ${i + 1} of ${files.length}...`);
        try {
          const uploaded = await uploadMediaFile(file);
          const cleanTitle = file.name
            .replace(/\.[^/.]+$/, '')
            .replace(/[-_]/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase());

          uploadedList.push({
            url: uploaded.url,
            title: cleanTitle,
            caption: `${cleanTitle} video demonstration.`,
            type: 'video',
          });
        } catch (err) {}
      } else {
        setProgressMsg(`Optimizing photo ${i + 1} of ${files.length} to HD ≤2 MB...`);
        try {
          const compressed = await compressImageToHD(file);
          const uploaded = await uploadMediaFile(compressed.file);
          const cleanTitle = file.name
            .replace(/\.[^/.]+$/, '')
            .replace(/[-_]/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase());

          uploadedList.push({
            url: uploaded.url,
            title: cleanTitle,
            caption: `${cleanTitle} archival capture (${compressed.width}×${compressed.height}px, ${compressed.formattedCompressed}).`,
            type: 'image',
          });
        } catch (err) {}
      }
    }

    if (uploadedList.length > 0) {
      onImagesUploaded(uploadedList);
    }

    setIsProcessing(false);
    setProgressMsg('');
    if (batchInputRef.current) {
      batchInputRef.current.value = '';
    }
  };

  return (
    <div className={cn('inline-block', className)}>
      <input
        ref={batchInputRef}
        type="file"
        multiple
        accept="image/*,video/mp4,video/webm,video/quicktime,video/ogg"
        className="hidden"
        onChange={(e) => handleBatch(e.target.files)}
      />

      <button
        type="button"
        disabled={isProcessing}
        onClick={() => batchInputRef.current?.click()}
        className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-4 font-sans text-xs font-semibold text-white transition-all hover:bg-white/[0.15] hover:border-white/35 active:scale-[0.98] disabled:opacity-50 cursor-pointer"
      >
        {isProcessing ? (
          <>
            <RefreshCw className="h-3.5 w-3.5 animate-spin text-white" />
            <span>{progressMsg}</span>
          </>
        ) : (
          <>
            <UploadCloud className="h-3.5 w-3.5 text-white" />
            <span>{buttonLabel}</span>
          </>
        )}
      </button>
    </div>
  );
}
