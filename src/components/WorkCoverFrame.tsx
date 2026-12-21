import { useState } from 'react';

export type WorkCoverVariant =
  | 'beauty'
  | 'wellness'
  | 'food'
  | 'sports'
  | 'uiux-01'
  | 'uiux-02';

interface WorkCoverFrameProps {
  src?: string;
  alt: string;
  variant: WorkCoverVariant;
  className?: string;
  imgClassName?: string;
}

const VARIANT_PALETTES: Record<
  WorkCoverVariant,
  { bg: string; surface: string; ink: string; accent: string; secondary: string }
> = {
  beauty: {
    bg: '#F4F3F0',
    surface: '#FFFFFF',
    ink: '#191F28',
    accent: '#315EFB',
    secondary: '#E5E3DD',
  },
  wellness: {
    bg: '#F1F5F4',
    surface: '#FFFFFF',
    ink: '#191F28',
    accent: '#315EFB',
    secondary: '#DCE5E2',
  },
  food: {
    bg: '#F7F5F2',
    surface: '#FFFFFF',
    ink: '#191F28',
    accent: '#315EFB',
    secondary: '#E6E1D9',
  },
  sports: {
    bg: '#F2F4F8',
    surface: '#FFFFFF',
    ink: '#191F28',
    accent: '#315EFB',
    secondary: '#DCE2EC',
  },
  'uiux-01': {
    bg: '#F5F7FA',
    surface: '#FFFFFF',
    ink: '#191F28',
    accent: '#315EFB',
    secondary: '#E5E8EB',
  },
  'uiux-02': {
    bg: '#EDF2FF',
    surface: '#FFFFFF',
    ink: '#101828',
    accent: '#315EFB',
    secondary: '#D6E0FA',
  },
};

export function WorkCoverFrame({
  src,
  alt,
  variant,
  className = '',
  imgClassName = '',
}: WorkCoverFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <div className={`relative overflow-hidden rounded-[16px] bg-[#F5F7FA] ${className}`}>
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

  const p = VARIANT_PALETTES[variant];

  if (variant === 'uiux-01' || variant === 'uiux-02') {
    return (
      <div
        className={`relative overflow-hidden rounded-[16px] ${className}`}
        style={{ backgroundColor: p.bg }}
        role="img"
        aria-label={alt}
      >
        <div
          className={`w-full h-full flex items-center justify-center p-8 md:p-12 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${imgClassName}`}
        >
          {variant === 'uiux-01' && (
            <svg viewBox="0 0 640 360" className="w-full h-full max-w-[540px]" aria-hidden="true">
              <rect x="48" y="36" width="544" height="288" rx="16" fill={p.surface} stroke={p.secondary} strokeWidth="2" />
              <rect x="48" y="36" width="544" height="44" rx="16" fill={p.bg} />
              <rect x="80" y="54" width="68" height="8" rx="4" fill={p.ink} opacity="0.75" />
              <rect x="476" y="50" width="84" height="16" rx="8" fill={p.accent} opacity="0.18" />
              <rect x="80" y="108" width="228" height="184" rx="12" fill={p.bg} />
              <rect x="332" y="108" width="228" height="84" rx="12" fill={p.bg} />
              <rect x="332" y="208" width="228" height="84" rx="12" fill={p.bg} />
              <rect x="104" y="136" width="112" height="10" rx="5" fill={p.ink} opacity="0.8" />
              <rect x="104" y="160" width="164" height="6" rx="3" fill={p.ink} opacity="0.22" />
              <rect x="104" y="232" width="92" height="32" rx="8" fill={p.accent} />
            </svg>
          )}

          {variant === 'uiux-02' && (
            <svg viewBox="0 0 640 360" className="w-full h-full max-w-[540px]" aria-hidden="true">
              <rect x="64" y="44" width="328" height="272" rx="16" fill={p.surface} stroke={p.secondary} strokeWidth="2" />
              <rect x="92" y="76" width="144" height="10" rx="5" fill={p.ink} opacity="0.8" />
              <rect x="92" y="102" width="272" height="112" rx="12" fill={p.bg} />
              <path d="M120 186 C168 176, 200 142, 248 150 C286 156, 314 126, 344 120" stroke={p.accent} strokeWidth="4" strokeLinecap="round" fill="none" />
              <rect x="92" y="236" width="128" height="48" rx="10" fill={p.bg} />
              <rect x="236" y="236" width="128" height="48" rx="10" fill={p.bg} />
              <rect x="424" y="44" width="152" height="272" rx="24" fill={p.ink} />
              <rect x="436" y="60" width="128" height="240" rx="16" fill={p.surface} />
              <rect x="456" y="92" width="88" height="8" rx="4" fill={p.ink} opacity="0.75" />
              <rect x="456" y="118" width="88" height="72" rx="10" fill={p.accent} opacity="0.16" />
              <rect x="456" y="210" width="88" height="12" rx="6" fill={p.bg} />
              <rect x="456" y="234" width="60" height="12" rx="6" fill={p.bg} />
            </svg>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-[16px] border border-[#E5E8EB] ${className}`}
      style={{ backgroundColor: p.bg }}
      role="img"
      aria-label={alt}
    >
      <div
        className={`w-full h-full flex flex-col items-center justify-center px-6 py-8 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] ${imgClassName}`}
      >
        <div className="w-12 h-px bg-[#CBD5E1] mb-3" aria-hidden="true" />
        <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#6B7684]">
          Design Asset Slot
        </p>
        <div className="w-12 h-px bg-[#CBD5E1] mt-3" aria-hidden="true" />
      </div>
    </div>
  );
}
