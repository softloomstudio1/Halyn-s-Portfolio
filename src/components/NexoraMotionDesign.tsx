import { useCallback, useEffect, useRef, useState } from 'react';
import { ResponsiveImage } from './ResponsiveImage.tsx';

const NEXORA_MOTION_LAYERS = {
  base: '/assets/aistudio/NEXORA_09_01_Motion_Base_9a162fde.png',
  cardLocked: '/assets/aistudio/NEXORA_09_02_Card_Locked_f1874774.png',
  transferConfirmed: '/assets/aistudio/NEXORA_09_03_Transfer_Confirmed_b848e2a5.png',
  chartLoadedBase: '/assets/aistudio/NEXORA_09_04_Chart_Loaded_Base_5640ab4d.png',
  chartReveal: '/assets/aistudio/NEXORA_09_05_Chart_Reveal_3a2e4ed9.png',
  chartUpdated: '/assets/aistudio/NEXORA_09_06_Chart_Updated_3fa3ade9.png',
} as const;

type MotionLayerKey = keyof typeof NEXORA_MOTION_LAYERS;

const TOTAL_LAYERS = 6;

export function NexoraMotionDesign() {
  const containerRef = useRef<HTMLElement | null>(null);
  const loadedKeysRef = useRef<Set<MotionLayerKey>>(new Set());
  const imgRefs = useRef<Partial<Record<MotionLayerKey, HTMLImageElement | null>>>({});

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [hasEntered, setHasEntered] = useState<boolean>(false);
  const [inViewport, setInViewport] = useState<boolean>(false);
  const [allImagesReady, setAllImagesReady] = useState<boolean>(false);

  const markLayerReady = useCallback((key: MotionLayerKey) => {
    if (loadedKeysRef.current.has(key)) return;
    loadedKeysRef.current.add(key);
    if (loadedKeysRef.current.size >= TOTAL_LAYERS) {
      setAllImagesReady(true);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };
    handleChange();
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    (Object.keys(NEXORA_MOTION_LAYERS) as MotionLayerKey[]).forEach((key) => {
      const img = imgRefs.current[key];
      if (img && img.complete) {
        markLayerReady(key);
      }
    });
  }, [markLayerReady]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const container = containerRef.current;
    if (!container || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      setInViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setHasEntered(true);
          setInViewport(true);
        } else {
          setInViewport(false);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const stateClass = prefersReducedMotion
    ? 'nexora-motion-static'
    : hasEntered && allImagesReady
    ? inViewport
      ? 'nexora-motion-active'
      : 'nexora-motion-active nexora-motion-paused'
    : '';

  return (
    <section
      ref={containerRef}
      aria-label="NEXORA — Motion Design: Feedback in every action"
      className={`relative w-full aspect-[16/9] overflow-hidden rounded-none bg-[#101D32] select-none ${stateClass}`}
    >
      {/* 1. Static Motion Base (1920 × 1080) */}
      <ResponsiveImage
        ref={(el) => {
          imgRefs.current.base = el;
        }}
        src={NEXORA_MOTION_LAYERS.base}
        alt="NEXORA — Motion Design: Feedback in every action (Card security, Transfer confirmation, Portfolio performance)"
        sizes="100vw"
        onLoad={() => markLayerReady('base')}
        onError={() => markLayerReady('base')}
        className="w-full h-full object-cover object-center block rounded-none pointer-events-none"
      />

      {/* 2. Card Locked (84, 351, 554, 545) */}
      <ResponsiveImage
        ref={(el) => {
          imgRefs.current.cardLocked = el;
        }}
        src={NEXORA_MOTION_LAYERS.cardLocked}
        alt=""
        aria-hidden="true"
        sizes="30vw"
        onLoad={() => markLayerReady('cardLocked')}
        onError={() => markLayerReady('cardLocked')}
        className="nexora-motion-card-locked absolute block pointer-events-none"
      />

      {/* 3. Transfer Confirmed (683, 351, 554, 545) */}
      <ResponsiveImage
        ref={(el) => {
          imgRefs.current.transferConfirmed = el;
        }}
        src={NEXORA_MOTION_LAYERS.transferConfirmed}
        alt=""
        aria-hidden="true"
        sizes="30vw"
        onLoad={() => markLayerReady('transferConfirmed')}
        onError={() => markLayerReady('transferConfirmed')}
        className="nexora-motion-transfer-confirmed absolute block pointer-events-none"
      />

      {/* 4. Chart Loaded Base (1282, 351, 554, 545) */}
      <ResponsiveImage
        ref={(el) => {
          imgRefs.current.chartLoadedBase = el;
        }}
        src={NEXORA_MOTION_LAYERS.chartLoadedBase}
        alt=""
        aria-hidden="true"
        sizes="30vw"
        onLoad={() => markLayerReady('chartLoadedBase')}
        onError={() => markLayerReady('chartLoadedBase')}
        className="nexora-motion-chart-base absolute block pointer-events-none"
      />

      {/* 5. Chart Reveal (1334, 625, 445, 108) */}
      <ResponsiveImage
        ref={(el) => {
          imgRefs.current.chartReveal = el;
        }}
        src={NEXORA_MOTION_LAYERS.chartReveal}
        alt=""
        aria-hidden="true"
        sizes="25vw"
        onLoad={() => markLayerReady('chartReveal')}
        onError={() => markLayerReady('chartReveal')}
        className="nexora-motion-chart-reveal absolute block pointer-events-none"
      />

      {/* 6. Chart Updated (1314, 807, 490, 57) */}
      <ResponsiveImage
        ref={(el) => {
          imgRefs.current.chartUpdated = el;
        }}
        src={NEXORA_MOTION_LAYERS.chartUpdated}
        alt=""
        aria-hidden="true"
        sizes="26vw"
        onLoad={() => markLayerReady('chartUpdated')}
        onError={() => markLayerReady('chartUpdated')}
        className="nexora-motion-chart-updated absolute block pointer-events-none"
      />
    </section>
  );
}
