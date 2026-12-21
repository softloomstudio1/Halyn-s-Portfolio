import { useEffect, useId, useRef, useState } from 'react';
import { ResponsiveImage } from './ResponsiveImage.tsx';

interface MistRibbonProps {
  variant: 'sky' | 'valley' | 'terrace';
}

function MistRibbonSvg({ variant }: MistRibbonProps) {
  const uid = useId().replace(/:/g, '');
  const gA = `${uid}-${variant}-a`;
  const gB = `${uid}-${variant}-b`;

  if (variant === 'sky') {
    return (
      <svg
        viewBox="0 0 1000 300"
        preserveAspectRatio="none"
        className="w-full h-full block"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={gA} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#EBE5D8" stopOpacity="0.22" />
            <stop offset="48%" stopColor="#DDE2D8" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#DDE2D8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={gB} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#CFD8CF" stopOpacity="0.16" />
            <stop offset="55%" stopColor="#CFD8CF" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#CFD8CF" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Seamless wrap-around pair at x=60 and x=1060 */}
        <ellipse cx="60" cy="140" rx="260" ry="92" fill={`url(#${gA})`} />
        <ellipse cx="1060" cy="140" rx="260" ry="92" fill={`url(#${gA})`} />

        <ellipse cx="360" cy="175" rx="290" ry="86" fill={`url(#${gB})`} />
        <ellipse cx="690" cy="130" rx="270" ry="96" fill={`url(#${gA})`} />

        {/* Seamless wrap-around pair at x=920 and x=-80 */}
        <ellipse cx="920" cy="185" rx="240" ry="84" fill={`url(#${gB})`} />
        <ellipse cx="-80" cy="185" rx="240" ry="84" fill={`url(#${gB})`} />
      </svg>
    );
  }

  if (variant === 'valley') {
    return (
      <svg
        viewBox="0 0 1000 300"
        preserveAspectRatio="none"
        className="w-full h-full block"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={gA} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#DCE3DA" stopOpacity="0.24" />
            <stop offset="46%" stopColor="#CED8CE" stopOpacity="0.11" />
            <stop offset="100%" stopColor="#CED8CE" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={gB} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E6E1D4" stopOpacity="0.18" />
            <stop offset="52%" stopColor="#D7DED5" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#D7DED5" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Seamless wrap-around pairs at x=90/1090 and x=900/-100 */}
        <ellipse cx="90" cy="165" rx="275" ry="94" fill={`url(#${gA})`} />
        <ellipse cx="1090" cy="165" rx="275" ry="94" fill={`url(#${gA})`} />

        <ellipse cx="380" cy="145" rx="280" ry="88" fill={`url(#${gB})`} />
        <ellipse cx="660" cy="185" rx="295" ry="92" fill={`url(#${gA})`} />

        <ellipse cx="900" cy="150" rx="250" ry="85" fill={`url(#${gB})`} />
        <ellipse cx="-100" cy="150" rx="250" ry="85" fill={`url(#${gB})`} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 1000 300"
      preserveAspectRatio="none"
      className="w-full h-full block"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gA} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D5DFD3" stopOpacity="0.21" />
          <stop offset="48%" stopColor="#C8D4C7" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#C8D4C7" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={gB} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E9DEC8" stopOpacity="0.16" />
          <stop offset="52%" stopColor="#D6DDD2" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#D6DDD2" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Seamless wrap-around pairs at x=120/1120 and x=870/-130 */}
      <ellipse cx="120" cy="155" rx="260" ry="84" fill={`url(#${gA})`} />
      <ellipse cx="1120" cy="155" rx="260" ry="84" fill={`url(#${gA})`} />

      <ellipse cx="430" cy="175" rx="290" ry="80" fill={`url(#${gB})`} />
      <ellipse cx="710" cy="145" rx="245" ry="78" fill={`url(#${gA})`} />

      <ellipse cx="870" cy="170" rx="240" ry="82" fill={`url(#${gB})`} />
      <ellipse cx="-130" cy="170" rx="240" ry="82" fill={`url(#${gB})`} />
    </svg>
  );
}

export function HuiroHeroBanner() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inViewport, setInViewport] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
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
      ref={containerRef}
      className={`relative w-full aspect-[16/9] overflow-hidden bg-[#1F2A18] ${
        inViewport ? '' : 'huiro-mist-paused'
      }`}
    >
      <ResponsiveImage
        src="/assets/aistudio/___HUIRO_Tea_at_Dawn_3f9ed300.png"
        alt="曦露 HUIRO — Slow down, Sip deeper"
        sizes="100vw"
        priority
        className="w-full h-full object-cover object-center block select-none"
      />

      {/* Atmospheric layers clipped strictly inside the circular landscape frame */}
      <div
        aria-hidden="true"
        className="huiro-hero-circle-clip huiro-mist-center-guard pointer-events-none absolute overflow-hidden"
      >
        {/* Subtle sunrise brightness variation (18s seamless cycle) */}
        <div className="huiro-sunrise-band absolute inset-x-0 top-0 h-[36%] overflow-hidden">
          <div className="huiro-sunrise-layer w-full h-full">
            <svg
              viewBox="0 0 1000 360"
              preserveAspectRatio="none"
              className="w-full h-full block"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="huiro-sunrise-pulse" cx="80.3%" cy="79%" r="34%">
                  <stop offset="0%" stopColor="#FFF5DF" stopOpacity="0.16" />
                  <stop offset="45%" stopColor="#F5DFC0" stopOpacity="0.07" />
                  <stop offset="100%" stopColor="#F5DFC0" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="1000" height="360" fill="url(#huiro-sunrise-pulse)" />
            </svg>
          </div>
        </div>

        {/* Cloud layer: upper dawn clouds drifting left-to-right (52s seamless loop) */}
        <div className="huiro-mist-band-sky absolute left-0 right-0 top-[6%] h-[34%] overflow-hidden">
          <div className="huiro-mist-layer huiro-mist-sky flex w-[200%] h-full">
            <div className="w-1/2 h-full shrink-0">
              <MistRibbonSvg variant="sky" />
            </div>
            <div className="w-1/2 h-full shrink-0">
              <MistRibbonSvg variant="sky" />
            </div>
          </div>
        </div>

        {/* Mist layer 1: mid-mountain valley mist drifting left-to-right (33s seamless loop) */}
        <div className="huiro-mist-band-valley absolute left-0 right-0 top-[40%] h-[35%] overflow-hidden">
          <div className="huiro-mist-layer huiro-mist-valley flex w-[200%] h-full">
            <div className="w-1/2 h-full shrink-0">
              <MistRibbonSvg variant="valley" />
            </div>
            <div className="w-1/2 h-full shrink-0">
              <MistRibbonSvg variant="valley" />
            </div>
          </div>
        </div>

        {/* Mist layer 2: lower tea terrace mist drifting left-to-right (26s seamless loop) */}
        <div className="huiro-mist-band-terrace absolute left-0 right-0 top-[61%] h-[29%] overflow-hidden">
          <div className="huiro-mist-layer huiro-mist-terrace flex w-[200%] h-full">
            <div className="w-1/2 h-full shrink-0">
              <MistRibbonSvg variant="terrace" />
            </div>
            <div className="w-1/2 h-full shrink-0">
              <MistRibbonSvg variant="terrace" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
