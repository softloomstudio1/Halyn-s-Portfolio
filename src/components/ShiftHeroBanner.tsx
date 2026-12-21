import { useEffect, useId, useRef, useState } from 'react';
import { getOptimizedImageData } from './ResponsiveImage.tsx';

const SHIFT_MAIN_VISUAL_SRC = getOptimizedImageData(
  '/assets/aistudio/SHIFT_01_Main_Visual_3bca0a57.png'
).src;

export function ShiftHeroBanner() {
  const uid = useId().replace(/:/g, '');
  const staticTopId = `${uid}-static-top`;
  const staticBotId = `${uid}-static-bot`;
  const clipTopId = `${uid}-word-top`;
  const clipMidId = `${uid}-word-mid`;
  const clipBotId = `${uid}-word-bot`;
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
      className={`w-full aspect-[16/9] overflow-hidden bg-[#2345F5] select-none ${
        inViewport ? '' : 'shift-kinetic-paused'
      }`}
    >
      <svg
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        role="img"
        aria-label="SHIFT — Graphic Design Exhibition: A Study of Changing Perspectives"
      >
        <defs>
          <clipPath id={staticTopId}>
            <rect x="0" y="0" width="1920" height="250" />
          </clipPath>
          <clipPath id={clipTopId}>
            <rect x="0" y="250" width="1920" height="205" />
          </clipPath>
          <clipPath id={clipMidId}>
            <rect x="0" y="455" width="1920" height="140" />
          </clipPath>
          <clipPath id={clipBotId}>
            <rect x="0" y="595" width="1920" height="215" />
          </clipPath>
          <clipPath id={staticBotId}>
            <rect x="0" y="810" width="1920" height="270" />
          </clipPath>
        </defs>

        {/* Stationary background and center inverted band */}
        <rect x="0" y="0" width="1920" height="1080" fill="#2345F5" />
        <rect x="0" y="455" width="1920" height="140" fill="#EAEAE5" />

        {/* Stationary top header caption & hairline */}
        <g clipPath={`url(#${staticTopId})`}>
          <image
            href={SHIFT_MAIN_VISUAL_SRC}
            x="0"
            y="0"
            width="1920"
            height="1080"
          />
        </g>

        {/* Top sliced wordmark layer inside fixed clipPath */}
        <g clipPath={`url(#${clipTopId})`}>
          <g className="shift-layer-top">
            <image
              href={SHIFT_MAIN_VISUAL_SRC}
              x="0"
              y="0"
              width="1920"
              height="1080"
            />
          </g>
        </g>

        {/* Middle inverted sliced wordmark layer inside fixed clipPath */}
        <g clipPath={`url(#${clipMidId})`}>
          <g className="shift-layer-mid">
            <image
              href={SHIFT_MAIN_VISUAL_SRC}
              x="0"
              y="0"
              width="1920"
              height="1080"
            />
          </g>
        </g>

        {/* Bottom sliced wordmark layer inside fixed clipPath */}
        <g clipPath={`url(#${clipBotId})`}>
          <g className="shift-layer-bot">
            <image
              href={SHIFT_MAIN_VISUAL_SRC}
              x="0"
              y="0"
              width="1920"
              height="1080"
            />
          </g>
        </g>

        {/* Stationary bottom slogan & stacked geometric mark */}
        <g clipPath={`url(#${staticBotId})`}>
          <image
            href={SHIFT_MAIN_VISUAL_SRC}
            x="0"
            y="0"
            width="1920"
            height="1080"
          />
        </g>
      </svg>
    </div>
  );
}
