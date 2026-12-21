import { useState } from 'react';

export type PipuluPlateVariant =
  | 'photo'
  | 'app-graphic'
  | 'app-collateral'
  | 'brandbook-cover'
  | 'page-strategy'
  | 'page-logo'
  | 'page-color'
  | 'page-typography'
  | 'page-graphic'
  | 'page-photography'
  | 'page-packaging'
  | 'page-digital';

interface PipuluVisualPlateProps {
  src?: string;
  alt: string;
  variant: PipuluPlateVariant;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
}

const PALETTE = {
  cherry: '#E92B37',
  pink: '#F49BC1',
  cream: '#FAF2DF',
  tangerine: '#FF792B',
  ink: '#242020',
  white: '#FFFFFF',
  border: '#E5E8EB',
};

export function PipuluVisualPlate({
  src,
  alt,
  variant,
  className = '',
  imgClassName = '',
  objectPosition = 'center',
}: PipuluVisualPlateProps) {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <div className={`relative overflow-hidden bg-[#FAF2DF] ${className}`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          style={{ objectPosition }}
          className={`w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{ backgroundColor: getPlateBg(variant) }}
      role="img"
      aria-label={alt}
    >
      <div
        className={`w-full h-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
      >
        {renderPlateSvg(variant, alt)}
      </div>
    </div>
  );
}

function getPlateBg(variant: PipuluPlateVariant): string {
  switch (variant) {
    case 'brandbook-cover':
      return PALETTE.ink;
    case 'app-graphic':
      return PALETTE.cream;
    case 'app-collateral':
      return PALETTE.pink;
    default:
      return PALETTE.white;
  }
}

function renderPlateSvg(variant: PipuluPlateVariant, alt: string) {
  switch (variant) {
    case 'photo':
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#FAF2DF]">
          <span className="font-display text-xl font-bold tracking-tight text-[#242020]">
            pipulu
          </span>
          <span className="mt-1 text-xs text-[#6B7684]">{alt}</span>
        </div>
      );

    case 'app-graphic':
      return (
        <svg viewBox="0 0 680 280" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="680" height="280" fill={PALETTE.cream} />
          {/* Left Poster Card */}
          <rect x="36" y="28" width="188" height="224" rx="12" fill={PALETTE.cherry} />
          <text x="56" y="72" fill={PALETTE.cream} fontSize="11" fontWeight="600" letterSpacing="1.5">
            JUICY LITTLE REBEL
          </text>
          <text x="56" y="168" fill={PALETTE.cream} fontSize="34" fontWeight="700" letterSpacing="-1">
            pipulu
          </text>
          <text x="56" y="226" fill={PALETTE.pink} fontSize="11" fontWeight="500">
            Perfectly Imperfect.
          </text>
          {/* Middle Sticker & Tag Card */}
          <rect x="246" y="28" width="188" height="224" rx="12" fill={PALETTE.white} stroke="#E8DFC8" strokeWidth="1.2" />
          <circle cx="340" cy="116" r="46" fill={PALETTE.cream} stroke={PALETTE.ink} strokeWidth="1.5" />
          <circle cx="330" cy="116" r="11" fill={PALETTE.cherry} />
          <circle cx="352" cy="120" r="11" fill={PALETTE.cherry} />
          <path d="M330 105 Q341 84 352 109" stroke={PALETTE.ink} strokeWidth="2" fill="none" />
          <text x="340" y="192" textAnchor="middle" fill={PALETTE.ink} fontSize="13" fontWeight="700" letterSpacing="0.5">
            01 CHERRY TROUBLE
          </text>
          <text x="340" y="212" textAnchor="middle" fill={PALETTE.tangerine} fontSize="11" fontWeight="600">
            JUICY POP LIP TINT
          </text>
          {/* Right Tangerine Pop Card */}
          <rect x="456" y="28" width="188" height="224" rx="12" fill={PALETTE.tangerine} />
          <rect x="484" y="64" width="132" height="152" rx="10" fill={PALETTE.ink} />
          <text x="550" y="136" textAnchor="middle" fill={PALETTE.pink} fontSize="22" fontWeight="700" letterSpacing="-0.5">
            JUICY
          </text>
          <text x="550" y="162" textAnchor="middle" fill={PALETTE.cream} fontSize="22" fontWeight="700" letterSpacing="-0.5">
            POP
          </text>
        </svg>
      );

    case 'app-collateral':
      return (
        <svg viewBox="0 0 360 280" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="360" height="280" fill={PALETTE.pink} />
          <rect x="38" y="42" width="212" height="148" rx="10" fill={PALETTE.cream} />
          <text x="62" y="92" fill={PALETTE.ink} fontSize="18" fontWeight="700">
            Perfectly
          </text>
          <text x="62" y="114" fill={PALETTE.cherry} fontSize="18" fontWeight="700">
            Imperfect.
          </text>
          <rect x="114" y="96" width="208" height="142" rx="10" fill={PALETTE.ink} />
          <text x="218" y="166" textAnchor="middle" fill={PALETTE.cream} fontSize="26" fontWeight="700" letterSpacing="-0.5">
            pipulu
          </text>
          <text x="218" y="192" textAnchor="middle" fill={PALETTE.pink} fontSize="10" fontWeight="600" letterSpacing="1.5">
            01 CHERRY TROUBLE
          </text>
        </svg>
      );

    case 'brandbook-cover':
      return (
        <svg viewBox="0 0 480 640" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="480" height="640" fill={PALETTE.ink} />
          <rect x="0" y="0" width="24" height="640" fill={PALETTE.cherry} />
          <text x="64" y="84" fill={PALETTE.cream} fontSize="12" fontWeight="600" letterSpacing="2">
            BRAND GUIDELINES · 2026
          </text>
          <text x="64" y="280" fill={PALETTE.cream} fontSize="72" fontWeight="700" letterSpacing="-2">
            pipulu
          </text>
          <text x="66" y="324" fill={PALETTE.pink} fontSize="18" fontWeight="600">
            Juicy Little Rebel — Perfectly Imperfect.
          </text>
          {/* Colour Block Motif */}
          <rect x="64" y="446" width="76" height="76" rx="12" fill={PALETTE.cherry} />
          <rect x="154" y="446" width="76" height="76" rx="12" fill={PALETTE.pink} />
          <rect x="244" y="446" width="76" height="76" rx="12" fill={PALETTE.tangerine} />
          <rect x="334" y="446" width="76" height="76" rx="12" fill={PALETTE.cream} />
          <text x="64" y="576" fill="#9AA3AE" fontSize="11" letterSpacing="1.8">
            IDENTITY · PACKAGING · CAMPAIGN
          </text>
        </svg>
      );

    case 'page-strategy':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill={PALETTE.white} />
          <rect x="28" y="28" width="160" height="244" rx="10" fill={PALETTE.cream} />
          <text x="48" y="72" fill={PALETTE.ink} fontSize="18" fontWeight="700">
            Perfectly
          </text>
          <text x="48" y="94" fill={PALETTE.cherry} fontSize="18" fontWeight="700">
            Imperfect.
          </text>
          <rect x="48" y="122" width="112" height="4" rx="2" fill={PALETTE.ink} opacity="0.5" />
          <rect x="48" y="136" width="96" height="4" rx="2" fill={PALETTE.ink} opacity="0.25" />
          <rect x="208" y="28" width="164" height="114" rx="10" fill={PALETTE.pink} />
          <text x="228" y="78" fill={PALETTE.ink} fontSize="13" fontWeight="700">
            JUICY LITTLE REBEL
          </text>
          <text x="228" y="100" fill={PALETTE.ink} fontSize="10" opacity="0.75">
            Playful Gen Z Individuality
          </text>
          <rect x="208" y="158" width="164" height="114" rx="10" fill={PALETTE.ink} />
          <text x="228" y="208" fill={PALETTE.cream} fontSize="13" fontWeight="700">
            UNFILTERED BEAUTY
          </text>
          <text x="228" y="230" fill={PALETTE.tangerine} fontSize="10" fontWeight="600">
            No heavy retouching
          </text>
        </svg>
      );

    case 'page-logo':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill={PALETTE.white} />
          <rect x="42" y="34" width="316" height="150" rx="10" fill={PALETTE.cream} stroke="#E8DFC8" strokeWidth="1" />
          <rect x="112" y="64" width="176" height="90" fill="none" stroke={PALETTE.cherry} strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
          <text x="200" y="120" textAnchor="middle" fill={PALETTE.ink} fontSize="42" fontWeight="700" letterSpacing="-1.5">
            pipulu
          </text>
          <rect x="42" y="200" width="150" height="62" rx="10" fill={PALETTE.cherry} />
          <text x="117" y="238" textAnchor="middle" fill={PALETTE.cream} fontSize="20" fontWeight="700">
            pipulu
          </text>
          <rect x="208" y="200" width="150" height="62" rx="10" fill={PALETTE.ink} />
          <text x="283" y="238" textAnchor="middle" fill={PALETTE.pink} fontSize="20" fontWeight="700">
            pipulu
          </text>
        </svg>
      );

    case 'page-color':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill={PALETTE.white} />
          <rect x="28" y="36" width="62" height="164" rx="10" fill={PALETTE.cherry} />
          <rect x="98" y="36" width="62" height="164" rx="10" fill={PALETTE.pink} />
          <rect x="168" y="36" width="62" height="164" rx="10" fill={PALETTE.cream} stroke="#E4DEC9" strokeWidth="1" />
          <rect x="238" y="36" width="62" height="164" rx="10" fill={PALETTE.tangerine} />
          <rect x="308" y="36" width="62" height="164" rx="10" fill={PALETTE.ink} />
          <text x="28" y="224" fill={PALETTE.ink} fontSize="9" fontWeight="700">#E92B37</text>
          <text x="98" y="224" fill={PALETTE.ink} fontSize="9" fontWeight="700">#F49BC1</text>
          <text x="168" y="224" fill={PALETTE.ink} fontSize="9" fontWeight="700">#FAF2DF</text>
          <text x="238" y="224" fill={PALETTE.ink} fontSize="9" fontWeight="700">#FF792B</text>
          <text x="308" y="224" fill={PALETTE.ink} fontSize="9" fontWeight="700">#242020</text>
          <text x="28" y="242" fill="#6B7684" fontSize="8">Cherry Red</text>
          <text x="98" y="242" fill="#6B7684" fontSize="8">Bubblegum</text>
          <text x="168" y="242" fill="#6B7684" fontSize="8">Butter Cream</text>
          <text x="238" y="242" fill="#6B7684" fontSize="8">Tangerine</text>
          <text x="308" y="242" fill="#6B7684" fontSize="8">Ink Black</text>
        </svg>
      );

    case 'page-typography':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill={PALETTE.white} />
          <text x="36" y="106" fill={PALETTE.ink} fontSize="54" fontWeight="700" letterSpacing="-2">
            Aa
          </text>
          <text x="132" y="88" fill={PALETTE.cherry} fontSize="15" fontWeight="700">
            JUICY POP DISPLAY
          </text>
          <text x="132" y="110" fill="#6B7684" fontSize="11">
            Bold lowercase wordmark · Crisp editorial pairing
          </text>
          <line x1="36" y1="142" x2="364" y2="142" stroke="#E5E8EB" strokeWidth="1" />
          <text x="36" y="182" fill={PALETTE.ink} fontSize="18" fontWeight="700">
            Juicy Little Rebel — 01 Cherry Trouble
          </text>
          <rect x="36" y="204" width="290" height="4" rx="2" fill="#6B7684" opacity="0.35" />
          <rect x="36" y="218" width="248" height="4" rx="2" fill="#6B7684" opacity="0.35" />
          <rect x="36" y="242" width="110" height="20" rx="6" fill={PALETTE.cream} />
        </svg>
      );

    case 'page-graphic':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill={PALETTE.white} />
          <rect x="32" y="34" width="160" height="232" rx="10" fill={PALETTE.cream} />
          <circle cx="112" cy="126" r="46" fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth="1.5" />
          <circle cx="102" cy="128" r="10" fill={PALETTE.cherry} />
          <circle cx="122" cy="132" r="10" fill={PALETTE.cherry} />
          <path d="M102 118 Q112 96 122 122" stroke={PALETTE.ink} strokeWidth="1.8" fill="none" />
          <text x="112" y="206" textAnchor="middle" fill={PALETTE.ink} fontSize="11" fontWeight="700">
            SHADE STICKER 01
          </text>

          <rect x="208" y="34" width="160" height="108" rx="10" fill={PALETTE.pink} />
          <circle cx="288" cy="88" r="24" fill="none" stroke={PALETTE.ink} strokeWidth="4" />
          <circle cx="288" cy="112" r="14" fill={PALETTE.cherry} />

          <rect x="208" y="158" width="160" height="108" rx="10" fill={PALETTE.tangerine} />
          <path d="M236 226 C264 188, 312 246, 340 198" stroke={PALETTE.cream} strokeWidth="5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'page-photography':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill={PALETTE.white} />
          <rect x="32" y="34" width="198" height="232" rx="10" fill={PALETTE.cream} />
          <circle cx="131" cy="126" r="44" fill={PALETTE.tangerine} opacity="0.22" />
          <circle cx="131" cy="126" r="24" fill={PALETTE.cherry} opacity="0.85" />
          <text x="131" y="208" textAnchor="middle" fill={PALETTE.ink} fontSize="11" fontWeight="700">
            NATURAL SKIN · FRECKLES
          </text>
          <rect x="246" y="34" width="122" height="108" rx="10" fill={PALETTE.pink} />
          <text x="307" y="92" textAnchor="middle" fill={PALETTE.ink} fontSize="10" fontWeight="700">
            SOFTBOX GLOSS
          </text>
          <rect x="246" y="158" width="122" height="108" rx="10" fill={PALETTE.ink} />
          <text x="307" y="216" textAnchor="middle" fill={PALETTE.cream} fontSize="10" fontWeight="700">
            35MM FILM GRAIN
          </text>
        </svg>
      );

    case 'page-packaging':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill={PALETTE.white} />
          {/* Carton dieline */}
          <rect x="36" y="42" width="118" height="216" rx="8" fill={PALETTE.cream} stroke={PALETTE.ink} strokeWidth="1.2" strokeDasharray="4 3" />
          <rect x="36" y="42" width="118" height="84" rx="8" fill={PALETTE.pink} />
          <text x="95" y="92" textAnchor="middle" fill={PALETTE.cream} fontSize="20" fontWeight="700">
            pipulu
          </text>
          <text x="95" y="202" textAnchor="middle" fill={PALETTE.ink} fontSize="12" fontWeight="700">
            JUICY POP
          </text>
          {/* Asymmetrical Bottle Spec */}
          <rect x="206" y="54" width="96" height="58" rx="28" fill={PALETTE.pink} />
          <rect x="202" y="118" width="104" height="136" rx="34" fill={PALETTE.cherry} />
          <text x="254" y="192" textAnchor="middle" fill={PALETTE.cream} fontSize="16" fontWeight="700" transform="rotate(-90 254 186)">
            pipulu
          </text>
          <circle cx="322" cy="138" r="14" fill={PALETTE.cherry} />
          <circle cx="310" cy="116" r="10" fill="none" stroke="#9AA3AE" strokeWidth="2.5" />
        </svg>
      );

    case 'page-digital':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill={PALETTE.white} />
          <rect x="32" y="38" width="218" height="224" rx="10" fill={PALETTE.cream} stroke="#E4DEC9" strokeWidth="1.2" />
          <rect x="48" y="54" width="186" height="94" rx="8" fill={PALETTE.pink} />
          <text x="141" y="106" textAnchor="middle" fill={PALETTE.ink} fontSize="16" fontWeight="700">
            JUICY POP 01
          </text>
          <rect x="48" y="164" width="112" height="6" rx="3" fill={PALETTE.ink} opacity="0.8" />
          <rect x="48" y="182" width="154" height="4" rx="2" fill={PALETTE.ink} opacity="0.3" />
          <rect x="48" y="210" width="88" height="28" rx="8" fill={PALETTE.cherry} />

          <rect x="268" y="60" width="98" height="202" rx="16" fill={PALETTE.ink} />
          <rect x="276" y="72" width="82" height="178" rx="11" fill={PALETTE.cream} />
          <rect x="286" y="86" width="62" height="68" rx="8" fill={PALETTE.tangerine} />
          <rect x="286" y="168" width="48" height="5" rx="2.5" fill={PALETTE.ink} />
          <rect x="286" y="182" width="60" height="3" rx="1.5" fill={PALETTE.ink} opacity="0.35" />
        </svg>
      );
  }
}
