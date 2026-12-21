import { useState } from 'react';

interface GraphicPlaceholderFrameProps {
  src?: string;
  alt: string;
  indexLabel: string;
  categoryLabel: string;
  formatLabel: string;
  specimenHeading: string;
  tone?: 'paper' | 'slate' | 'ink' | 'soft-blue';
  className?: string;
  imgClassName?: string;
}

const TONE_MAP = {
  paper: {
    bg: 'bg-[#F5F7FA]',
    ink: 'text-[#191F28]',
    muted: 'text-[#6B7684]',
    gridLine: 'rgba(25, 31, 40, 0.045)',
    frameBorder: 'border-[#E5E8EB]',
    accent: 'text-[#315EFB]',
    blockA: 'bg-[#FFFFFF] border border-[#E5E8EB]',
    blockB: 'bg-[#E5E8EB]/60',
  },
  slate: {
    bg: 'bg-[#F3F4F6]',
    ink: 'text-[#191F28]',
    muted: 'text-[#6B7684]',
    gridLine: 'rgba(25, 31, 40, 0.05)',
    frameBorder: 'border-[#E5E8EB]',
    accent: 'text-[#315EFB]',
    blockA: 'bg-[#FFFFFF] border border-[#E5E8EB]',
    blockB: 'bg-[#191F28]/[0.06]',
  },
  'soft-blue': {
    bg: 'bg-[#EDF2FF]',
    ink: 'text-[#101828]',
    muted: 'text-[#475467]',
    gridLine: 'rgba(49, 94, 251, 0.06)',
    frameBorder: 'border-[#D9E2FF]',
    accent: 'text-[#315EFB]',
    blockA: 'bg-[#FFFFFF] border border-[#D9E2FF]',
    blockB: 'bg-[#315EFB]/10',
  },
  ink: {
    bg: 'bg-[#101828]',
    ink: 'text-[#FFFFFF]',
    muted: 'text-[#C3CCD9]',
    gridLine: 'rgba(255, 255, 255, 0.055)',
    frameBorder: 'border-[#1E293B]',
    accent: 'text-[#91C5FF]',
    blockA: 'bg-[#192338] border border-white/10',
    blockB: 'bg-white/10',
  },
} as const;

export function GraphicPlaceholderFrame({
  src,
  alt,
  indexLabel,
  categoryLabel,
  formatLabel,
  specimenHeading,
  tone = 'paper',
  className = '',
  imgClassName = '',
}: GraphicPlaceholderFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <div className={`relative overflow-hidden bg-[#F5F7FA] ${className}`}>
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

  const palette = TONE_MAP[tone];

  return (
    <div
      className={`relative overflow-hidden ${palette.bg} ${palette.ink} ${className}`}
      role="img"
      aria-label={alt}
    >
      {/* Subtle Architectural Swiss / Korean Studio Grid */}
      <div
        aria-hidden="true"
        className={`w-full h-full p-6 md:p-8 flex flex-col justify-between transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${imgClassName}`}
        style={{
          backgroundImage: `linear-gradient(to right, ${palette.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${palette.gridLine} 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
        }}
      >
        {/* Top Metadata Hairline Row */}
        <div className={`flex items-center justify-between gap-3 pb-3 border-b ${palette.frameBorder}`}>
          <span className={`font-mono-tabular text-[11px] font-medium ${palette.accent}`}>
            {indexLabel}
          </span>
          <span className={`text-[11px] font-medium truncate ${palette.muted}`}>
            {formatLabel} · Replaceable Artwork Slot
          </span>
        </div>

        {/* Minimal Editorial Composition Preview */}
        <div className="my-auto py-6 grid grid-cols-12 gap-4 items-center">
          <div className={`col-span-7 rounded-[12px] p-5 md:p-6 ${palette.blockA} space-y-3`}>
            <p className={`text-[11px] font-medium ${palette.muted}`}>{categoryLabel}</p>
            <p className="font-display text-lg md:text-2xl font-semibold tracking-[-0.025em] leading-[1.15] text-balance">
              {specimenHeading}
            </p>
            <div className="pt-2 space-y-1.5">
              <div className={`h-1.5 w-3/4 rounded-full ${palette.blockB}`} />
              <div className={`h-1.5 w-1/2 rounded-full ${palette.blockB}`} />
            </div>
          </div>
          <div className="col-span-5 space-y-3">
            <div className={`aspect-[4/5] rounded-[12px] ${palette.blockA} p-4 flex flex-col justify-between`}>
              <span className={`font-mono-tabular text-[10px] ${palette.muted}`}>KEY FRAME</span>
              <div className={`h-12 w-full rounded-[8px] ${palette.blockB}`} />
            </div>
          </div>
        </div>

        {/* Bottom Hairline Caption */}
        <div className={`flex items-center justify-between gap-3 pt-3 border-t ${palette.frameBorder} text-[11px] ${palette.muted}`}>
          <span>Original Asset Placeholder</span>
          <span className="font-mono-tabular">Upload via Portfolio Admin</span>
        </div>
      </div>
    </div>
  );
}
