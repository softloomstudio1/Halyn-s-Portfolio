import { useEffect, useState, type ReactNode } from 'react';
import { Maximize2, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { getOptimizedImageData } from './ResponsiveImage.tsx';

export interface LightboxImageInfo {
  src: string;
  alt: string;
}

interface ImageLightboxProps {
  image: LightboxImageInfo | null;
  onClose: () => void;
}

export function ImageLightbox({ image, onClose }: ImageLightboxProps) {
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    setZoom(1);
  }, [image?.src]);

  useEffect(() => {
    if (!image) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(3, Number((z + 0.5).toFixed(1))));
      if (e.key === '-') setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))));
      if (e.key === '0') setZoom(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [image, onClose]);

  if (!image) return null;
  const data = getOptimizedImageData(image.src);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Full-screen view: ${image.alt}`}
      className="fixed inset-0 z-50 flex flex-col bg-[#111111]/95 text-[#FFFFFF]"
    >
      {/* Top Toolbar */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/15 shrink-0">
        <p className="font-sans text-[12px] sm:text-[13px] text-white/80 truncate min-w-0">
          {image.alt}
        </p>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
            disabled={zoom <= 1}
            aria-label="Zoom out"
            className="p-2 text-white/85 hover:text-white disabled:opacity-35 transition-opacity cursor-pointer disabled:cursor-default"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="font-mono-tabular text-[12px] text-white/80 w-10 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(3, Number((z + 0.5).toFixed(1))))}
            disabled={zoom >= 3}
            aria-label="Zoom in"
            className="p-2 text-white/85 hover:text-white disabled:opacity-35 transition-opacity cursor-pointer disabled:cursor-default"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          {zoom > 1 && (
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Reset zoom"
              className="p-2 text-white/85 hover:text-white transition-opacity cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close full-screen view"
            className="ml-1 p-2 text-white hover:opacity-75 transition-opacity cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Scrollable High-Resolution Canvas */}
      <div
        className="flex-1 overflow-auto flex items-center justify-center p-4"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          className="transition-transform duration-200 ease-out origin-center"
          style={{
            width: zoom === 1 ? '100%' : `${zoom * 100}%`,
            maxWidth: zoom === 1 ? '1920px' : 'none',
          }}
        >
          <img
            src={data.src}
            alt={image.alt}
            width={data.width}
            height={data.height}
            decoding="async"
            onClick={() => setZoom((z) => (z === 1 ? 2 : 1))}
            className={`w-full h-auto block mx-auto select-none ${
              zoom === 1 ? 'cursor-zoom-in' : 'cursor-zoom-out'
            }`}
          />
        </div>
      </div>
    </div>
  );
}

interface ZoomablePlateProps {
  src: string;
  alt: string;
  onInspect: (info: LightboxImageInfo) => void;
  className?: string;
  children: ReactNode;
}

export function ZoomablePlate({
  src,
  alt,
  onInspect,
  className = '',
  children,
}: ZoomablePlateProps) {
  return (
    <div className={`group relative ${className}`}>
      {children}
      <button
        type="button"
        onClick={() => onInspect({ src, alt })}
        aria-label={`Open full-screen view for ${alt}`}
        className="md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 absolute bottom-2.5 right-2.5 sm:bottom-4 sm:right-4 z-10 inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#111111]/72 text-[#FFFFFF] text-[11px] font-sans font-medium tracking-[0.02em] backdrop-blur-[2px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
      >
        <Maximize2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">View full size</span>
      </button>
    </div>
  );
}
