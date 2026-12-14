export interface CompressionResult {
  file: File;
  dataUrl: string;
  originalSize: number;
  compressedSize: number;
  width: number;
  height: number;
  wasCompressed: boolean;
  formattedOriginal: string;
  formattedCompressed: string;
}

export function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

export function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image file.'));
    };
    img.src = url;
  });
}

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), type, quality);
  });
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export async function compressImageToHD(
  file: File,
  maxSizeBytes: number = 2 * 1024 * 1024
): Promise<CompressionResult> {
  const originalSize = file.size;

  if (file.type === 'image/svg+xml') {
    const dataUrl = await blobToDataUrl(file);
    return {
      file,
      dataUrl,
      originalSize,
      compressedSize: originalSize,
      width: 0,
      height: 0,
      wasCompressed: false,
      formattedOriginal: formatBytes(originalSize),
      formattedCompressed: formatBytes(originalSize),
    };
  }

  const img = await loadImage(file);
  let srcWidth = img.naturalWidth || img.width;
  let srcHeight = img.naturalHeight || img.height;

  const maxDimension = 2560;
  let targetWidth = srcWidth;
  let targetHeight = srcHeight;

  if (targetWidth > maxDimension || targetHeight > maxDimension) {
    if (targetWidth > targetHeight) {
      targetHeight = Math.round((targetHeight * maxDimension) / targetWidth);
      targetWidth = maxDimension;
    } else {
      targetWidth = Math.round((targetWidth * maxDimension) / targetHeight);
      targetHeight = maxDimension;
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('Canvas 2D context not available.');
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  const preferredType = 'image/webp';
  let qualityCandidates = [0.92, 0.88, 0.84, 0.8, 0.75, 0.7];
  let selectedBlob: Blob | null = null;

  for (const q of qualityCandidates) {
    const candidateBlob = await canvasToBlob(canvas, preferredType, q);
    if (candidateBlob) {
      selectedBlob = candidateBlob;
      if (candidateBlob.size <= maxSizeBytes) {
        break;
      }
    }
  }

  if (selectedBlob && selectedBlob.size > maxSizeBytes) {
    const fallbackCanvas = document.createElement('canvas');
    const scale = Math.sqrt(maxSizeBytes / selectedBlob.size) * 0.95;
    const finalW = Math.max(1280, Math.round(targetWidth * scale));
    const finalH = Math.max(720, Math.round(targetHeight * scale));
    fallbackCanvas.width = finalW;
    fallbackCanvas.height = finalH;
    const fCtx = fallbackCanvas.getContext('2d');
    if (fCtx) {
      fCtx.imageSmoothingEnabled = true;
      fCtx.imageSmoothingQuality = 'high';
      fCtx.drawImage(img, 0, 0, finalW, finalH);
      const reBlob = await canvasToBlob(fallbackCanvas, preferredType, 0.8);
      if (reBlob && reBlob.size <= maxSizeBytes) {
        selectedBlob = reBlob;
        targetWidth = finalW;
        targetHeight = finalH;
      }
    }
  }

  if (!selectedBlob) {
    selectedBlob = file;
  }

  const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
  const extension = selectedBlob.type === 'image/webp' ? '.webp' : '.jpg';
  const compressedFile = new File([selectedBlob], `${baseName}${extension}`, {
    type: selectedBlob.type,
    lastModified: Date.now(),
  });

  const dataUrl = await blobToDataUrl(selectedBlob);

  return {
    file: compressedFile,
    dataUrl,
    originalSize,
    compressedSize: compressedFile.size,
    width: targetWidth,
    height: targetHeight,
    wasCompressed: originalSize !== compressedFile.size,
    formattedOriginal: formatBytes(originalSize),
    formattedCompressed: formatBytes(compressedFile.size),
  };
}

export async function uploadMediaFile(file: File): Promise<{
  url: string;
  name: string;
  size: number;
}> {
  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await fetch('/api/upload-media', {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Upload failed with HTTP status ${response.status}`);
    }

    const data = await response.json();
    if (data && data.url) {
      return {
        url: data.url,
        name: data.fileName || file.name,
        size: data.size || file.size,
      };
    }
    throw new Error('Invalid response structure from media server.');
  } catch (err) {
    const dataUrl = await blobToDataUrl(file);
    return {
      url: dataUrl,
      name: file.name,
      size: file.size,
    };
  }
}
