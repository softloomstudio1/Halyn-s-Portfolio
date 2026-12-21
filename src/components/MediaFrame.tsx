import { useState } from 'react';
import { Layers } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  titleFallback: string;
  subtitleFallback?: string;
  className?: string;
  imgClassName?: string;
}

export function MediaFrame({
  src,
  alt,
  titleFallback,
  subtitleFallback,
  className = '',
  imgClassName = '',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col justify-between bg-[#172B4D] text-[#FFFFFF] p-6 overflow-hidden ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, #315EFB 0%, transparent 55%)',
          }}
          aria-hidden="true"
        />
        <div className="relative flex items-center justify-between text-[11px] text-[#F3F4F6]/80 font-label">
          <span>Visual Specimen</span>
          <Layers className="w-4 h-4" aria-hidden="true" />
        </div>
        <div className="relative">
          <p className="font-display text-lg font-semibold tracking-tight text-white">
            {titleFallback}
          </p>
          {subtitleFallback && (
            <p className="mt-1 text-xs text-[#F3F4F6]/80">{subtitleFallback}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F3F4F6] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
