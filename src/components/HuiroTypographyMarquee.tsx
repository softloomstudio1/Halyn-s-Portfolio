import { useEffect, useId, useRef, useState } from 'react';

function HuiroBrandSymbol({ className = '' }: { className?: string }) {
  const clipId = useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="32" cy="32" r="27" />
        </clipPath>
      </defs>
      <circle cx="32" cy="32" r="27" stroke="#F3F0E8" strokeWidth="2.1" />
      <g clipPath={`url(#${clipId})`}>
        <circle cx="32" cy="21" r="9.2" stroke="#F3F0E8" strokeWidth="2.1" />
        <path
          d="M4 34.5 C 14 27.5, 22 28.5, 32 33.5 C 42 38.5, 50 38.5, 60 32.5"
          stroke="#F3F0E8"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M4 42.5 C 14 35.5, 22 36.5, 32 41.5 C 42 46.5, 50 46.5, 60 40.5"
          stroke="#F3F0E8"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M4 50.5 C 14 43.5, 22 44.5, 32 49.5 C 42 54.5, 50 54.5, 60 48.5"
          stroke="#F3F0E8"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

const MARQUEE_REPEATS = [0, 1, 2, 3];

function MarqueeHalf({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex items-center shrink-0 gap-8 md:gap-14 pr-8 md:pr-14"
    >
      {MARQUEE_REPEATS.map((idx) => (
        <div
          key={idx}
          className="inline-flex items-center shrink-0 gap-8 md:gap-14"
        >
          <span className="font-huiro-serif font-medium text-[40px] md:text-[72px] leading-none tracking-[-0.01em] text-[#F3F0E8] whitespace-nowrap">
            Slow down, <span className="italic">Sip deeper</span>
          </span>
          <HuiroBrandSymbol className="w-[30px] h-[30px] md:w-[46px] md:h-[46px] shrink-0" />
        </div>
      ))}
    </div>
  );
}

export function HuiroTypographyMarquee() {
  const bannerRef = useRef<HTMLDivElement | null>(null);
  const [inViewport, setInViewport] = useState(true);

  useEffect(() => {
    const el = bannerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInViewport(entry.isIntersecting);
        }
      },
      { threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={bannerRef}
      aria-label="HUIRO brand philosophy: Slow down, Sip deeper"
      className={`w-full h-[80px] md:h-[120px] bg-[#344538] text-[#F3F0E8] overflow-hidden flex items-center select-none ${
        inViewport ? '' : 'huiro-marquee-paused'
      }`}
    >
      <div className="huiro-marquee-track flex items-center w-max">
        <MarqueeHalf />
        <MarqueeHalf hidden />
      </div>
    </div>
  );
}
