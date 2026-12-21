import type { ReactNode } from 'react';

export type PipuluBandTone = 'butter' | 'cherry' | 'pink';

const BAND_BG: Record<PipuluBandTone, string> = {
  butter: 'bg-[#FAF2DF] text-[#242020]',
  cherry: 'bg-[#E92B37] text-[#FAF2DF]',
  pink: 'bg-[#F49BC1] text-[#242020]',
};

interface PipuluSectionBandProps {
  id: string;
  tone: PipuluBandTone;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}

/**
 * Full-width editorial band using a 1920px-scaled 12-column container
 * and generous 96–144px vertical rhythm.
 */
export function PipuluSectionBand({
  id,
  tone,
  children,
  className = '',
  innerClassName = '',
}: PipuluSectionBandProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`w-full ${BAND_BG[tone]} py-24 md:py-28 lg:py-36 ${className}`}
    >
      <div
        className={`max-w-[1920px] mx-auto px-6 sm:px-8 lg:px-14 ${innerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}

interface PipuluSectionHeaderProps {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  tone: PipuluBandTone;
  align?: 'left' | 'split';
}

export function PipuluSectionHeader({
  id,
  index,
  title,
  subtitle,
  tone,
  align = 'split',
}: PipuluSectionHeaderProps) {
  const indexColor =
    tone === 'cherry'
      ? 'text-[#FAF2DF]'
      : tone === 'pink'
      ? 'text-[#242020]'
      : 'text-[#9C645B]';
  const titleColor =
    tone === 'cherry'
      ? 'text-[#FAF2DF]'
      : tone === 'pink'
      ? 'text-[#242020]'
      : 'text-[#E92B37]';
  const subtitleColor =
    tone === 'cherry'
      ? 'text-[#FAF2DF]'
      : tone === 'pink'
      ? 'text-[#242020]'
      : 'text-[#242020]';

  if (align === 'left') {
    return (
      <div className="max-w-3xl mb-12 lg:mb-16">
        <p
          className={`font-pipulu-sans font-semibold text-[13px] tracking-[0.08em] uppercase tabular-nums ${indexColor}`}
        >
          {index}
        </p>
        <h2
          id={`${id}-heading`}
          className={`mt-3 font-pipulu-display font-bold text-[clamp(2rem,3.2vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-balance ${titleColor}`}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`mt-4 font-pipulu-sans text-[clamp(0.95rem,1.05vw,1.125rem)] leading-[1.6] ${subtitleColor}`}
          >
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 lg:mb-16">
      <div className="lg:col-span-6">
        <p
          className={`font-pipulu-sans font-semibold text-[13px] tracking-[0.08em] uppercase tabular-nums ${indexColor}`}
        >
          {index}
        </p>
        <h2
          id={`${id}-heading`}
          className={`mt-3 font-pipulu-display font-bold text-[clamp(2rem,3.2vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-balance ${titleColor}`}
        >
          {title}
        </h2>
      </div>
      {subtitle && (
        <div className="lg:col-span-6 lg:flex lg:justify-end">
          <p
            className={`font-pipulu-sans text-[clamp(0.95rem,1.05vw,1.125rem)] leading-[1.6] max-w-xl ${subtitleColor}`}
          >
            {subtitle}
          </p>
        </div>
      )}
    </div>
  );
}

interface PipuluPlaceholderSlotProps {
  label: string;
  spec?: string;
  className?: string;
  surface?: 'neutral' | 'cream' | 'blush';
}

const SLOT_SURFACE = {
  neutral: 'bg-[#F2EFE9] border-[#D5BEB2] text-[#242020]',
  cream: 'bg-[#FAF2DF] border-[#D5BEB2] text-[#242020]',
  blush: 'bg-[#F7D7E5] border-[#D68FB0] text-[#242020]',
};

/**
 * Clean rectangular placeholder frame for unfinished asset slots.
 * Supports swapping in final <img> elements in subsequent section refinement passes.
 */
export function PipuluPlaceholderSlot({
  label,
  spec,
  className = 'aspect-[4/3]',
  surface = 'neutral',
}: PipuluPlaceholderSlotProps) {
  return (
    <div
      className={`w-full border flex flex-col items-center justify-center p-6 text-center ${SLOT_SURFACE[surface]} ${className}`}
      role="img"
      aria-label={spec ? `${label} — ${spec}` : label}
    >
      <span className="font-pipulu-sans font-semibold text-[14px] md:text-[15px] tracking-[-0.01em] text-[#242020]">
        {label}
      </span>
      {spec && (
        <span className="mt-1.5 font-pipulu-sans text-[12px] tracking-[0.04em] text-[#6B5A55] tabular-nums">
          {spec}
        </span>
      )}
    </div>
  );
}
