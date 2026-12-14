import React, { useState, useRef, useEffect, useCallback } from 'react';
import { X, Check, RotateCcw, Crop as CropIcon, Maximize } from 'lucide-react';

export type AspectRatioOption = '16/9' | '16/10' | '4/3' | '1/1' | 'free';

interface CropRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface ImageCropModalProps {
  isOpen: boolean;
  imageSrc: string;
  fileName?: string;
  defaultAspectRatio?: '16/9' | '16/10' | '4/3' | '1/1' | 'auto' | 'free';
  onClose: () => void;
  onCropComplete: (croppedFile: File) => void;
}

export function ImageCropModal({
  isOpen,
  imageSrc,
  fileName = 'cropped-asset.jpg',
  defaultAspectRatio = '16/10',
  onClose,
  onCropComplete,
}: ImageCropModalProps) {
  const [selectedRatio, setSelectedRatio] = useState<AspectRatioOption>(
    defaultAspectRatio === '16/9' ? '16/9' :
    defaultAspectRatio === '16/10' ? '16/10' :
    defaultAspectRatio === '4/3' ? '4/3' :
    defaultAspectRatio === '1/1' ? '1/1' : 'free'
  );

  const [imageDimensions, setImageDimensions] = useState<{ naturalWidth: number; naturalHeight: number; dispWidth: number; dispHeight: number } | null>(null);
  const [crop, setCrop] = useState<CropRect>({ x: 0, y: 0, width: 0, height: 0 });
  const [isProcessing, setIsProcessing] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const dragRef = useRef<{
    isDragging: boolean;
    handle: string | null;
    startX: number;
    startY: number;
    initialCrop: CropRect;
  }>({
    isDragging: false,
    handle: null,
    startX: 0,
    startY: 0,
    initialCrop: { x: 0, y: 0, width: 0, height: 0 },
  });

  const getNumericRatio = useCallback((ratio: AspectRatioOption): number | null => {
    switch (ratio) {
      case '16/9': return 16 / 9;
      case '16/10': return 16 / 10;
      case '4/3': return 4 / 3;
      case '1/1': return 1;
      case 'free': return null;
    }
  }, []);

  const calculateInitialCrop = useCallback((dispW: number, dispH: number, ratio: AspectRatioOption): CropRect => {
    const numRatio = getNumericRatio(ratio);
    if (!numRatio) {
      return {
        x: 0,
        y: 0,
        width: dispW,
        height: dispH,
      };
    }

    let w = dispW;
    let h = w / numRatio;

    if (h > dispH) {
      h = dispH;
      w = h * numRatio;
    }

    const x = (dispW - w) / 2;
    const y = (dispH - h) / 2;

    return { x, y, width: w, height: h };
  }, [getNumericRatio]);

  const handleImageLoaded = () => {
    const img = imageRef.current;
    if (!img) return;

    const naturalWidth = img.naturalWidth;
    const naturalHeight = img.naturalHeight;
    const dispWidth = img.width;
    const dispHeight = img.height;

    setImageDimensions({ naturalWidth, naturalHeight, dispWidth, dispHeight });
    setCrop(calculateInitialCrop(dispWidth, dispHeight, selectedRatio));
  };

  const handleRatioChange = (ratio: AspectRatioOption) => {
    setSelectedRatio(ratio);
    if (imageDimensions) {
      setCrop(calculateInitialCrop(imageDimensions.dispWidth, imageDimensions.dispHeight, ratio));
    }
  };

  const handleResetCrop = () => {
    if (imageDimensions) {
      setCrop(calculateInitialCrop(imageDimensions.dispWidth, imageDimensions.dispHeight, selectedRatio));
    }
  };

  const startDrag = (handle: string | null, clientX: number, clientY: number) => {
    dragRef.current = {
      isDragging: true,
      handle,
      startX: clientX,
      startY: clientY,
      initialCrop: { ...crop },
    };
  };

  const onMouseDown = (e: React.MouseEvent, handle: string | null) => {
    e.preventDefault();
    e.stopPropagation();
    startDrag(handle, e.clientX, e.clientY);
  };

  const onTouchStart = (e: React.TouchEvent, handle: string | null) => {
    if (e.touches.length === 1) {
      startDrag(handle, e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  useEffect(() => {
    const handleMove = (clientX: number, clientY: number) => {
      if (!dragRef.current.isDragging || !imageDimensions) return;

      const { handle, startX, startY, initialCrop } = dragRef.current;
      const dx = clientX - startX;
      const dy = clientY - startY;
      const { dispWidth, dispHeight } = imageDimensions;
      const numRatio = getNumericRatio(selectedRatio);

      if (handle === null) {
        let newX = initialCrop.x + dx;
        let newY = initialCrop.y + dy;

        newX = Math.max(0, Math.min(newX, dispWidth - initialCrop.width));
        newY = Math.max(0, Math.min(newY, dispHeight - initialCrop.height));

        setCrop({
          ...initialCrop,
          x: newX,
          y: newY,
        });
        return;
      }

      let newX = initialCrop.x;
      let newY = initialCrop.y;
      let newW = initialCrop.width;
      let newH = initialCrop.height;

      const minDim = 32;

      if (handle.includes('e')) {
        newW = Math.max(minDim, Math.min(initialCrop.width + dx, dispWidth - initialCrop.x));
      }
      if (handle.includes('s')) {
        newH = Math.max(minDim, Math.min(initialCrop.height + dy, dispHeight - initialCrop.y));
      }
      if (handle.includes('w')) {
        const potentialW = initialCrop.width - dx;
        if (potentialW >= minDim && initialCrop.x + dx >= 0) {
          newX = initialCrop.x + dx;
          newW = potentialW;
        }
      }
      if (handle.includes('n')) {
        const potentialH = initialCrop.height - dy;
        if (potentialH >= minDim && initialCrop.y + dy >= 0) {
          newY = initialCrop.y + dy;
          newH = potentialH;
        }
      }

      if (numRatio) {
        if (handle === 'e' || handle === 'w' || handle.includes('e') || handle.includes('w')) {
          newH = newW / numRatio;
          if (newY + newH > dispHeight) {
            newH = dispHeight - newY;
            newW = newH * numRatio;
          }
        } else {
          newW = newH * numRatio;
          if (newX + newW > dispWidth) {
            newW = dispWidth - newX;
            newH = newW / numRatio;
          }
        }
      }

      newX = Math.max(0, Math.min(newX, dispWidth - minDim));
      newY = Math.max(0, Math.min(newY, dispHeight - minDim));
      newW = Math.max(minDim, Math.min(newW, dispWidth - newX));
      newH = Math.max(minDim, Math.min(newH, dispHeight - newY));

      setCrop({ x: newX, y: newY, width: newW, height: newH });
    };

    const handleMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        handleMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleEnd = () => {
      dragRef.current.isDragging = false;
    };

    if (isOpen) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleEnd);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleEnd);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [isOpen, imageDimensions, selectedRatio, getNumericRatio]);

  const handleApplyCrop = async () => {
    const img = imageRef.current;
    if (!img || !imageDimensions) return;

    setIsProcessing(true);
    try {
      const scaleX = imageDimensions.naturalWidth / imageDimensions.dispWidth;
      const scaleY = imageDimensions.naturalHeight / imageDimensions.dispHeight;

      const sourceX = Math.round(crop.x * scaleX);
      const sourceY = Math.round(crop.y * scaleY);
      const sourceW = Math.round(crop.width * scaleX);
      const sourceH = Math.round(crop.height * scaleY);

      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, sourceW);
      canvas.height = Math.max(1, sourceH);

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        throw new Error('Canvas rendering context 2D unavailable.');
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, sourceX, sourceY, sourceW, sourceH, 0, 0, canvas.width, canvas.height);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            setIsProcessing(false);
            return;
          }
          const cleanName = fileName.replace(/\.[^/.]+$/, '') + '.jpg';
          const croppedFile = new File([blob], cleanName, { type: 'image/jpeg' });
          onCropComplete(croppedFile);
          setIsProcessing(false);
          onClose();
        },
        'image/jpeg',
        0.95
      );
    } catch (err) {
      setIsProcessing(false);
      alert('Crop processing failed. Please adjust framing and try again.');
    }
  };

  if (!isOpen) return null;

  const currentPixelWidth = imageDimensions
    ? Math.round(crop.width * (imageDimensions.naturalWidth / imageDimensions.dispWidth))
    : 0;
  const currentPixelHeight = imageDimensions
    ? Math.round(crop.height * (imageDimensions.naturalHeight / imageDimensions.dispHeight))
    : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative flex flex-col max-w-4xl w-full max-h-[92vh] rounded-2xl border border-white/15 bg-[#090909] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 bg-[#0c0c0c]">
          <div className="flex items-center gap-2.5">
            <div className="rounded-full bg-white/10 p-2 text-white">
              <CropIcon className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-sans text-sm font-semibold text-white">
                Frame & Crop Visual Asset
              </h2>
              <p className="font-sans text-[11px] text-white/45">
                Drag crop box to position framing. Handles resize the viewport area.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/15 bg-white/[0.04] p-2 text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative flex-1 flex items-center justify-center bg-[#030303] overflow-hidden p-4 sm:p-6 select-none min-h-[300px] max-h-[58vh]">
          <div ref={containerRef} className="relative inline-block max-w-full max-h-full">
            <img
              ref={imageRef}
              src={imageSrc}
              alt="Asset to Crop"
              onLoad={handleImageLoaded}
              crossOrigin="anonymous"
              className="max-h-[54vh] max-w-full object-contain pointer-events-none block"
            />

            {imageDimensions && (
              <div
                style={{
                  left: `${crop.x}px`,
                  top: `${crop.y}px`,
                  width: `${crop.width}px`,
                  height: `${crop.height}px`,
                  boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.65)',
                }}
                onMouseDown={(e) => onMouseDown(e, null)}
                onTouchStart={(e) => onTouchStart(e, null)}
                className="absolute border border-white cursor-move z-10 touch-none select-none"
              >
                <div className="absolute inset-0 pointer-events-none grid grid-cols-3 grid-rows-3 opacity-40">
                  <div className="border-r border-b border-white/50" />
                  <div className="border-r border-b border-white/50" />
                  <div className="border-b border-white/50" />
                  <div className="border-r border-b border-white/50" />
                  <div className="border-r border-b border-white/50" />
                  <div className="border-b border-white/50" />
                  <div className="border-r border-white/50" />
                  <div className="border-r border-white/50" />
                  <div />
                </div>

                <div
                  onMouseDown={(e) => onMouseDown(e, 'nw')}
                  onTouchStart={(e) => onTouchStart(e, 'nw')}
                  className="absolute -top-1.5 -left-1.5 size-3.5 rounded-sm bg-white border border-black shadow-md cursor-nwse-resize z-20"
                />
                <div
                  onMouseDown={(e) => onMouseDown(e, 'ne')}
                  onTouchStart={(e) => onTouchStart(e, 'ne')}
                  className="absolute -top-1.5 -right-1.5 size-3.5 rounded-sm bg-white border border-black shadow-md cursor-nesw-resize z-20"
                />
                <div
                  onMouseDown={(e) => onMouseDown(e, 'sw')}
                  onTouchStart={(e) => onTouchStart(e, 'sw')}
                  className="absolute -bottom-1.5 -left-1.5 size-3.5 rounded-sm bg-white border border-black shadow-md cursor-nesw-resize z-20"
                />
                <div
                  onMouseDown={(e) => onMouseDown(e, 'se')}
                  onTouchStart={(e) => onTouchStart(e, 'se')}
                  className="absolute -bottom-1.5 -right-1.5 size-3.5 rounded-sm bg-white border border-black shadow-md cursor-nwse-resize z-20"
                />

                <div
                  onMouseDown={(e) => onMouseDown(e, 'n')}
                  onTouchStart={(e) => onTouchStart(e, 'n')}
                  className="absolute -top-1 left-1/2 -translate-x-1/2 w-6 h-2 rounded bg-white/90 border border-black cursor-ns-resize z-20"
                />
                <div
                  onMouseDown={(e) => onMouseDown(e, 's')}
                  onTouchStart={(e) => onTouchStart(e, 's')}
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-2 rounded bg-white/90 border border-black cursor-ns-resize z-20"
                />
                <div
                  onMouseDown={(e) => onMouseDown(e, 'w')}
                  onTouchStart={(e) => onTouchStart(e, 'w')}
                  className="absolute top-1/2 -left-1 -translate-y-1/2 h-6 w-2 rounded bg-white/90 border border-black cursor-ew-resize z-20"
                />
                <div
                  onMouseDown={(e) => onMouseDown(e, 'e')}
                  onTouchStart={(e) => onTouchStart(e, 'e')}
                  className="absolute top-1/2 -right-1 -translate-y-1/2 h-6 w-2 rounded bg-white/90 border border-black cursor-ew-resize z-20"
                />
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-white/10 bg-[#0c0c0c] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-sans text-[11px] text-white/50 mr-1 hidden sm:inline">
              Aspect Ratio:
            </span>
            <div className="inline-flex rounded-lg border border-white/10 bg-white/[0.03] p-0.5">
              {(['16/9', '16/10', '4/3', '1/1', 'free'] as AspectRatioOption[]).map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => handleRatioChange(ratio)}
                  className={`px-2.5 py-1 rounded text-[11px] font-sans transition-all cursor-pointer ${
                    selectedRatio === ratio
                      ? 'bg-white text-black font-semibold shadow-sm'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  {ratio === 'free' ? 'Free' : ratio}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleResetCrop}
              title="Reset Crop Viewport"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-sans text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5 sm:gap-3 w-full sm:w-auto">
            {imageDimensions && (
              <span className="font-mono text-[11px] sm:text-xs text-white/50">
                {currentPixelWidth} × {currentPixelHeight} px
              </span>
            )}

            <div className="flex items-center gap-2 ml-auto sm:ml-0">
              <button
                type="button"
                onClick={onClose}
                disabled={isProcessing}
                className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 sm:px-4 py-1.5 sm:py-2 font-sans text-xs font-medium text-white/70 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleApplyCrop}
                disabled={isProcessing}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white px-4 sm:px-5 py-1.5 sm:py-2 font-sans text-xs font-semibold text-black transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer disabled:opacity-50"
              >
                <Check className="h-3.5 w-3.5 text-black" />
                <span>{isProcessing ? 'Processing...' : 'Apply Crop'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
