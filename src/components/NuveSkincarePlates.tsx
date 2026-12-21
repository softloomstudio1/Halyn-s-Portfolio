import { useState } from 'react';

export type NuvePlateVariant =
  | 'hero'
  | 'app-packaging'
  | 'app-mockups'
  | 'app-campaign'
  | 'app-graphic'
  | 'app-collateral'
  | 'app-social'
  | 'brandbook-cover'
  | 'page-strategy'
  | 'page-logo'
  | 'page-color'
  | 'page-typography'
  | 'page-graphic'
  | 'page-photography'
  | 'page-packaging'
  | 'page-digital';

interface NuvePlateProps {
  src?: string;
  alt: string;
  variant: NuvePlateVariant;
  className?: string;
  imgClassName?: string;
}

const TONES = {
  alabaster: '#F6F5F2',
  sand: '#EBE7E0',
  linen: '#F1EFEA',
  mineral: '#E6EAE6',
  sage: '#6E7B6E',
  sageSoft: '#DCE2DC',
  charcoal: '#191F28',
  slate: '#5A636E',
  paper: '#FFFFFF',
  border: '#DDD9D0',
};

export function NuveEditorialPlate({
  src,
  alt,
  variant,
  className = '',
  imgClassName = '',
}: NuvePlateProps) {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <div className={`relative overflow-hidden bg-[#F6F5F2] ${className}`}>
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

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{ backgroundColor: getBackgroundTone(variant) }}
      role="img"
      aria-label={alt}
    >
      <div
        className={`w-full h-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
      >
        {renderPlateSvg(variant)}
      </div>
    </div>
  );
}

function getBackgroundTone(variant: NuvePlateVariant): string {
  switch (variant) {
    case 'hero':
    case 'app-packaging':
      return TONES.alabaster;
    case 'app-mockups':
      return TONES.sand;
    case 'app-campaign':
      return TONES.mineral;
    case 'app-graphic':
      return TONES.linen;
    case 'app-collateral':
      return TONES.alabaster;
    case 'app-social':
      return TONES.sand;
    case 'brandbook-cover':
      return TONES.charcoal;
    default:
      return TONES.paper;
  }
}

function renderPlateSvg(variant: NuvePlateVariant) {
  switch (variant) {
    case 'hero':
      return (
        <svg viewBox="0 0 720 620" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="nuveHeroBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F6F5F2" />
              <stop offset="100%" stopColor="#E9E5DC" />
            </linearGradient>
            <linearGradient id="nuveGlass" x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
              <stop offset="55%" stopColor="#EAE7E0" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#D8D2C6" stopOpacity="0.92" />
            </linearGradient>
          </defs>
          <rect width="720" height="620" fill="url(#nuveHeroBg)" />
          {/* Architectural sunlight shadow */}
          <polygon points="0,0 440,0 240,620 0,620" fill="#FFFFFF" opacity="0.32" />
          {/* Outer carton */}
          <rect x="148" y="138" width="196" height="346" rx="10" fill="#FFFFFF" stroke="#DCD7CD" strokeWidth="1.5" />
          <rect x="148" y="138" width="196" height="72" rx="10" fill="#F2EFE9" />
          <text x="246" y="182" textAnchor="middle" fill="#191F28" fontSize="20" fontWeight="600" letterSpacing="5">
            NUVÉ
          </text>
          <line x1="184" y1="246" x2="308" y2="246" stroke="#191F28" strokeWidth="1" opacity="0.18" />
          <rect x="184" y="272" width="84" height="5" rx="2.5" fill="#191F28" opacity="0.65" />
          <rect x="184" y="288" width="124" height="4" rx="2" fill="#6E7B6E" opacity="0.55" />
          <rect x="184" y="424" width="60" height="4" rx="2" fill="#191F28" opacity="0.3" />
          {/* Botanical dropper serum bottle */}
          <ellipse cx="456" cy="490" rx="108" ry="16" fill="#C9C3B8" opacity="0.38" />
          <rect x="374" y="226" width="164" height="260" rx="28" fill="url(#nuveGlass)" stroke="#CFC9BD" strokeWidth="1.5" />
          {/* Neck & Pipette */}
          <rect x="424" y="184" width="64" height="42" rx="6" fill="#E3DFD7" stroke="#CFC9BD" strokeWidth="1.5" />
          <rect x="434" y="128" width="44" height="56" rx="16" fill="#2A3038" />
          {/* Frosted Vessel Label */}
          <rect x="394" y="286" width="124" height="162" rx="6" fill="#FAF9F6" stroke="#E6E1D8" strokeWidth="1" />
          <text x="456" y="330" textAnchor="middle" fill="#191F28" fontSize="18" fontWeight="600" letterSpacing="4">
            NUVÉ
          </text>
          <circle cx="456" cy="368" r="14" fill="#DCE2DC" />
          <circle cx="456" cy="368" r="4" fill="#6E7B6E" />
          <rect x="418" y="402" width="76" height="4" rx="2" fill="#191F28" opacity="0.55" />
          <rect x="432" y="416" width="48" height="3" rx="1.5" fill="#191F28" opacity="0.25" />
        </svg>
      );

    case 'app-packaging':
      return (
        <svg viewBox="0 0 800 500" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="800" height="500" fill="#F6F5F2" />
          <rect x="64" y="64" width="672" height="372" rx="14" fill="#FFFFFF" stroke="#E4E0D8" strokeWidth="1.5" />
          {/* Three vessel & carton lineup */}
          <rect x="136" y="132" width="144" height="248" rx="8" fill="#F2EFE9" stroke="#DDD8CE" strokeWidth="1.2" />
          <text x="208" y="188" textAnchor="middle" fill="#191F28" fontSize="15" fontWeight="600" letterSpacing="3">
            NUVÉ
          </text>
          <rect x="168" y="294" width="80" height="4" rx="2" fill="#191F28" opacity="0.5" />
          <rect x="180" y="308" width="56" height="3" rx="1.5" fill="#6E7B6E" opacity="0.6" />

          <rect x="330" y="112" width="140" height="268" rx="24" fill="#EAE6DD" stroke="#D5CFC3" strokeWidth="1.2" />
          <rect x="372" y="88" width="56" height="24" rx="4" fill="#2A3038" />
          <rect x="350" y="172" width="100" height="148" rx="6" fill="#FFFFFF" />
          <text x="400" y="216" textAnchor="middle" fill="#191F28" fontSize="14" fontWeight="600" letterSpacing="3">
            NUVÉ
          </text>
          <circle cx="400" cy="252" r="14" fill="#DCE2DC" />

          <rect x="520" y="164" width="144" height="216" rx="72" fill="#DCE2DC" stroke="#C7D0C7" strokeWidth="1.2" />
          <rect x="564" y="134" width="56" height="30" rx="6" fill="#FFFFFF" stroke="#D5CFC3" strokeWidth="1.2" />
          <rect x="550" y="228" width="84" height="92" rx="6" fill="#FFFFFF" />
          <text x="592" y="268" textAnchor="middle" fill="#191F28" fontSize="12" fontWeight="600" letterSpacing="2.5">
            NUVÉ
          </text>
        </svg>
      );

    case 'app-mockups':
      return (
        <svg viewBox="0 0 440 540" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="440" height="540" fill="#EBE7E0" />
          <ellipse cx="220" cy="456" rx="124" ry="20" fill="#CFC9BD" opacity="0.55" />
          {/* Travertine stone plinth */}
          <rect x="92" y="372" width="256" height="78" rx="8" fill="#F6F5F2" stroke="#DCD6CA" strokeWidth="1.2" />
          {/* Jar + Mist bottle */}
          <rect x="122" y="256" width="104" height="116" rx="14" fill="#FFFFFF" stroke="#D5CFC3" strokeWidth="1.5" />
          <rect x="122" y="256" width="104" height="30" rx="10" fill="#2A3038" />
          <text x="174" y="328" textAnchor="middle" fill="#191F28" fontSize="12" fontWeight="600" letterSpacing="2.5">
            NUVÉ
          </text>
          <rect x="242" y="156" width="84" height="216" rx="18" fill="#DCE2DC" stroke="#C2CBC2" strokeWidth="1.5" />
          <rect x="264" y="122" width="40" height="34" rx="6" fill="#FFFFFF" stroke="#D5CFC3" strokeWidth="1.2" />
          <rect x="256" y="220" width="56" height="106" rx="4" fill="#FFFFFF" />
          <circle cx="284" cy="272" r="10" fill="#6E7B6E" opacity="0.35" />
        </svg>
      );

    case 'app-campaign':
      return (
        <svg viewBox="0 0 520 440" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="520" height="440" fill="#E6EAE6" />
          <polygon points="0,0 320,0 160,440 0,440" fill="#FFFFFF" opacity="0.38" />
          {/* Botanical water & shadow ripple circles */}
          <circle cx="280" cy="220" r="136" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
          <circle cx="280" cy="220" r="96" fill="none" stroke="#6E7B6E" strokeWidth="1" opacity="0.3" />
          <rect x="196" y="114" width="128" height="212" rx="64" fill="#FFFFFF" stroke="#D0D7D0" strokeWidth="1.5" />
          <text x="260" y="218" textAnchor="middle" fill="#191F28" fontSize="16" fontWeight="600" letterSpacing="4">
            NUVÉ
          </text>
          <rect x="228" y="240" width="64" height="3" rx="1.5" fill="#6E7B6E" opacity="0.6" />
        </svg>
      );

    case 'app-graphic':
      return (
        <svg viewBox="0 0 680 280" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="680" height="280" fill="#F1EFEA" />
          <rect x="44" y="34" width="184" height="212" rx="10" fill="#FFFFFF" stroke="#DCD7CE" strokeWidth="1.2" />
          <rect x="64" y="60" width="64" height="4" rx="2" fill="#191F28" />
          <rect x="64" y="76" width="128" height="3" rx="1.5" fill="#6E7B6E" opacity="0.55" />
          <circle cx="136" cy="156" r="40" fill="#F1EFEA" stroke="#6E7B6E" strokeWidth="1.2" />

          <rect x="248" y="34" width="184" height="212" rx="10" fill="#191F28" />
          <text x="340" y="138" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="600" letterSpacing="5">
            NUVÉ
          </text>
          <line x1="296" y1="158" x2="384" y2="158" stroke="#FFFFFF" strokeWidth="1" opacity="0.35" />

          <rect x="452" y="34" width="184" height="212" rx="10" fill="#DCE2DC" />
          <rect x="480" y="64" width="128" height="84" rx="6" fill="#FFFFFF" />
          <rect x="480" y="170" width="92" height="4" rx="2" fill="#191F28" opacity="0.65" />
          <rect x="480" y="186" width="64" height="3" rx="1.5" fill="#191F28" opacity="0.3" />
        </svg>
      );

    case 'app-collateral':
      return (
        <svg viewBox="0 0 360 280" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="360" height="280" fill="#F6F5F2" />
          <rect x="52" y="54" width="212" height="142" rx="8" fill="#FFFFFF" stroke="#DDD8CE" strokeWidth="1.2" />
          <rect x="98" y="88" width="212" height="142" rx="8" fill="#EFECE6" stroke="#D5CFC3" strokeWidth="1.2" />
          <text x="204" y="158" textAnchor="middle" fill="#191F28" fontSize="15" fontWeight="600" letterSpacing="4">
            NUVÉ
          </text>
          <rect x="172" y="176" width="64" height="3" rx="1.5" fill="#6E7B6E" opacity="0.65" />
        </svg>
      );

    case 'app-social':
      return (
        <svg viewBox="0 0 460 280" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="460" height="280" fill="#EBE7E0" />
          <rect x="42" y="36" width="112" height="208" rx="14" fill="#FFFFFF" stroke="#D5CFC3" strokeWidth="1.2" />
          <rect x="56" y="54" width="84" height="106" rx="8" fill="#DCE2DC" />
          <rect x="56" y="174" width="58" height="4" rx="2" fill="#191F28" opacity="0.7" />
          <rect x="56" y="188" width="76" height="3" rx="1.5" fill="#191F28" opacity="0.25" />

          <rect x="174" y="36" width="112" height="208" rx="14" fill="#191F28" />
          <text x="230" y="138" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" letterSpacing="3">
            NUVÉ
          </text>
          <circle cx="230" cy="170" r="14" fill="#6E7B6E" opacity="0.55" />

          <rect x="306" y="36" width="112" height="208" rx="14" fill="#FFFFFF" stroke="#D5CFC3" strokeWidth="1.2" />
          <circle cx="362" cy="108" r="34" fill="#F6F5F2" stroke="#E0DCD3" strokeWidth="1.2" />
          <rect x="328" y="174" width="68" height="4" rx="2" fill="#191F28" opacity="0.7" />
        </svg>
      );

    case 'brandbook-cover':
      return (
        <svg viewBox="0 0 480 640" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="480" height="640" fill="#191F28" />
          {/* Spine seam */}
          <line x1="42" y1="0" x2="42" y2="640" stroke="#FFFFFF" strokeWidth="1" opacity="0.14" />
          {/* Top editorial metadata */}
          <text x="76" y="84" fill="#9AA3AE" fontSize="12" fontWeight="500" letterSpacing="2.5">
            BRAND GUIDELINES · 2026
          </text>
          {/* Central emblem & NUVÉ title */}
          <text x="76" y="290" fill="#FFFFFF" fontSize="54" fontWeight="700" letterSpacing="8">
            NUVÉ
          </text>
          <text x="76" y="332" fill="#A5B3A5" fontSize="16" fontWeight="400" letterSpacing="1">
            Botanical Skincare Identity System
          </text>
          {/* Subtle sculptural emblem */}
          <circle cx="356" cy="480" r="68" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.2" />
          <circle cx="356" cy="480" r="34" fill="#6E7B6E" opacity="0.45" />
          <line x1="76" y1="548" x2="232" y2="548" stroke="#FFFFFF" strokeWidth="1" opacity="0.24" />
          <text x="76" y="578" fill="#9AA3AE" fontSize="11" letterSpacing="2">
            IDENTITY · PACKAGING · DIGITAL
          </text>
        </svg>
      );

    case 'page-strategy':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#FFFFFF" />
          <rect x="28" y="28" width="154" height="244" rx="8" fill="#F6F5F2" />
          <rect x="48" y="56" width="84" height="6" rx="3" fill="#191F28" />
          <rect x="48" y="76" width="108" height="4" rx="2" fill="#6E7B6E" opacity="0.55" />
          <rect x="48" y="90" width="92" height="4" rx="2" fill="#191F28" opacity="0.2" />
          <rect x="206" y="28" width="166" height="72" rx="8" fill="#FFFFFF" stroke="#E5E8EB" strokeWidth="1.2" />
          <rect x="224" y="52" width="76" height="5" rx="2.5" fill="#191F28" opacity="0.7" />
          <rect x="224" y="68" width="112" height="3" rx="1.5" fill="#191F28" opacity="0.25" />
          <rect x="206" y="114" width="166" height="72" rx="8" fill="#FFFFFF" stroke="#E5E8EB" strokeWidth="1.2" />
          <rect x="224" y="138" width="90" height="5" rx="2.5" fill="#191F28" opacity="0.7" />
          <rect x="224" y="154" width="118" height="3" rx="1.5" fill="#191F28" opacity="0.25" />
          <rect x="206" y="200" width="166" height="72" rx="8" fill="#DCE2DC" opacity="0.6" />
          <rect x="224" y="224" width="80" height="5" rx="2.5" fill="#191F28" opacity="0.7" />
        </svg>
      );

    case 'page-logo':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#FFFFFF" />
          {/* Clear space grid */}
          <rect x="52" y="42" width="296" height="148" rx="8" fill="#F6F5F2" stroke="#E5E8EB" strokeWidth="1" />
          <rect x="108" y="74" width="184" height="84" fill="none" stroke="#315EFB" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
          <text x="200" y="124" textAnchor="middle" fill="#191F28" fontSize="26" fontWeight="700" letterSpacing="6">
            NUVÉ
          </text>
          {/* Monochrome swatches */}
          <rect x="52" y="206" width="140" height="52" rx="8" fill="#191F28" />
          <text x="122" y="237" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600" letterSpacing="4">
            NUVÉ
          </text>
          <rect x="208" y="206" width="140" height="52" rx="8" fill="#DCE2DC" />
          <text x="278" y="237" textAnchor="middle" fill="#191F28" fontSize="13" fontWeight="600" letterSpacing="4">
            NUVÉ
          </text>
        </svg>
      );

    case 'page-color':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#FFFFFF" />
          <rect x="34" y="40" width="76" height="172" rx="8" fill="#F6F5F2" stroke="#E5E8EB" strokeWidth="1" />
          <rect x="120" y="40" width="76" height="172" rx="8" fill="#EBE7E0" />
          <rect x="206" y="40" width="76" height="172" rx="8" fill="#6E7B6E" />
          <rect x="292" y="40" width="76" height="172" rx="8" fill="#191F28" />
          <rect x="34" y="226" width="52" height="5" rx="2.5" fill="#191F28" opacity="0.65" />
          <rect x="120" y="226" width="52" height="5" rx="2.5" fill="#191F28" opacity="0.65" />
          <rect x="206" y="226" width="52" height="5" rx="2.5" fill="#191F28" opacity="0.65" />
          <rect x="292" y="226" width="52" height="5" rx="2.5" fill="#191F28" opacity="0.65" />
          <rect x="34" y="242" width="40" height="3" rx="1.5" fill="#6B7684" opacity="0.5" />
          <rect x="120" y="242" width="40" height="3" rx="1.5" fill="#6B7684" opacity="0.5" />
          <rect x="206" y="242" width="40" height="3" rx="1.5" fill="#6B7684" opacity="0.5" />
          <rect x="292" y="242" width="40" height="3" rx="1.5" fill="#6B7684" opacity="0.5" />
        </svg>
      );

    case 'page-typography':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#FFFFFF" />
          <text x="38" y="106" fill="#191F28" fontSize="54" fontWeight="700" letterSpacing="-2">
            Aa
          </text>
          <text x="134" y="92" fill="#191F28" fontSize="15" fontWeight="600">
            Display & Editorial Sans
          </text>
          <text x="134" y="114" fill="#6B7684" fontSize="11">
            Balanced tracking · Tabular clarity
          </text>
          <line x1="38" y1="142" x2="362" y2="142" stroke="#E5E8EB" strokeWidth="1" />
          <rect x="38" y="168" width="144" height="6" rx="3" fill="#191F28" opacity="0.78" />
          <rect x="38" y="188" width="296" height="4" rx="2" fill="#6B7684" opacity="0.35" />
          <rect x="38" y="202" width="268" height="4" rx="2" fill="#6B7684" opacity="0.35" />
          <rect x="38" y="216" width="212" height="4" rx="2" fill="#6B7684" opacity="0.35" />
          <rect x="38" y="244" width="96" height="16" rx="4" fill="#F6F5F2" />
        </svg>
      );

    case 'page-graphic':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#FFFFFF" />
          <rect x="36" y="36" width="154" height="228" rx="8" fill="#F6F5F2" />
          <circle cx="113" cy="116" r="38" fill="none" stroke="#6E7B6E" strokeWidth="1.5" />
          <circle cx="113" cy="116" r="14" fill="#DCE2DC" />
          <line x1="64" y1="184" x2="162" y2="184" stroke="#191F28" strokeWidth="1" opacity="0.25" />
          <line x1="64" y1="202" x2="142" y2="202" stroke="#191F28" strokeWidth="1" opacity="0.25" />

          <rect x="210" y="36" width="154" height="106" rx="8" fill="#DCE2DC" opacity="0.65" />
          <rect x="210" y="158" width="154" height="106" rx="8" fill="#EBE7E0" />
          <path d="M236 226 C264 196, 308 196, 336 226" stroke="#191F28" strokeWidth="1.5" fill="none" opacity="0.45" />
        </svg>
      );

    case 'page-photography':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#FFFFFF" />
          <rect x="36" y="36" width="196" height="228" rx="8" fill="#EBE7E0" />
          <polygon points="36,36 164,36 88,264 36,264" fill="#FFFFFF" opacity="0.4" />
          <circle cx="144" cy="154" r="36" fill="#FFFFFF" opacity="0.7" />
          <rect x="248" y="36" width="116" height="106" rx="8" fill="#E6EAE6" />
          <rect x="248" y="158" width="116" height="106" rx="8" fill="#F6F5F2" stroke="#E5E8EB" strokeWidth="1" />
          <rect x="272" y="198" width="68" height="4" rx="2" fill="#191F28" opacity="0.5" />
          <rect x="272" y="212" width="48" height="3" rx="1.5" fill="#6E7B6E" opacity="0.5" />
        </svg>
      );

    case 'page-packaging':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#FFFFFF" />
          {/* Dieline & structural fold diagram */}
          <rect x="44" y="44" width="144" height="212" fill="#F6F5F2" stroke="#191F28" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
          <rect x="188" y="44" width="72" height="212" fill="#EBE7E0" stroke="#191F28" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
          <rect x="260" y="76" width="96" height="180" rx="12" fill="#DCE2DC" />
          <rect x="276" y="116" width="64" height="92" rx="4" fill="#FFFFFF" />
          <text x="116" y="148" textAnchor="middle" fill="#191F28" fontSize="13" fontWeight="600" letterSpacing="3">
            NUVÉ
          </text>
        </svg>
      );

    case 'page-digital':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#FFFFFF" />
          <rect x="36" y="38" width="218" height="224" rx="10" fill="#F5F7FA" stroke="#E5E8EB" strokeWidth="1.2" />
          <rect x="52" y="56" width="186" height="92" rx="6" fill="#EBE7E0" />
          <rect x="52" y="164" width="112" height="6" rx="3" fill="#191F28" opacity="0.75" />
          <rect x="52" y="182" width="164" height="4" rx="2" fill="#6B7684" opacity="0.35" />
          <rect x="52" y="212" width="76" height="26" rx="6" fill="#191F28" />

          <rect x="270" y="64" width="94" height="198" rx="14" fill="#191F28" />
          <rect x="278" y="76" width="78" height="174" rx="10" fill="#FFFFFF" />
          <rect x="288" y="92" width="58" height="64" rx="6" fill="#DCE2DC" />
          <rect x="288" y="170" width="44" height="4" rx="2" fill="#191F28" opacity="0.7" />
          <rect x="288" y="184" width="58" height="3" rx="1.5" fill="#6B7684" opacity="0.35" />
        </svg>
      );
  }
}
