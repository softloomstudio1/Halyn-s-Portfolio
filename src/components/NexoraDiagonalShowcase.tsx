import { useCallback, useEffect, useRef, useState } from 'react';

const NEXORA_DIAGONAL_ASSETS = {
  background: '/assets/aistudio/NEXORA_12_Diagonal_Background_efe5c270.png',
  investment: '/assets/aistudio/NEXORA_12_Diagonal_01_Investment_1e7b6262.png',
  home: '/assets/aistudio/NEXORA_12_Diagonal_02_Home_6677b947.png',
  card: '/assets/aistudio/NEXORA_12_Diagonal_03_Card_53d6aac6.png',
  finalComposite: '/assets/aistudio/NEXORA_12_Diagonal_Showcase_Final_de864688.png',
} as const;

type AnimatedLayerKey = 'background' | 'investment' | 'home' | 'card';

const ANIMATED_LAYER_KEYS: readonly AnimatedLayerKey[] = [
  'background',
  'investment',
  'home',
  'card',
];

export function NexoraDiagonalShowcase() {
  const containerRef = useRef<HTMLElement | null>(null);
  const loadedKeysRef = useRef<Set<AnimatedLayerKey>>(new Set());
  const imgRefs = useRef<Partial<Record<AnimatedLayerKey, HTMLImageElement | null>>>({});

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [hasEntered, setHasEntered] = useState<boolean>(false);
  const [allImagesReady, setAllImagesReady] = useState<boolean>(false);
  const [startAnimation, setStartAnimation] = useState<boolean>(false);

  const markLayerReady = useCallback((key: AnimatedLayerKey) => {
    if (loadedKeysRef.current.has(key)) return;
    loadedKeysRef.current.add(key);
    if (loadedKeysRef.current.size >= ANIMATED_LAYER_KEYS.length) {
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
    if (prefersReducedMotion) return;
    ANIMATED_LAYER_KEYS.forEach((key) => {
      const img = imgRefs.current[key];
      if (img && img.complete) {
        markLayerReady(key);
      }
    });
  }, [prefersReducedMotion, markLayerReady]);

  useEffect(() => {
    if (prefersReducedMotion || hasEntered) return;
    const container = containerRef.current;
    if (!container || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [prefersReducedMotion, hasEntered]);

  useEffect(() => {
    if (prefersReducedMotion || !hasEntered || !allImagesReady || startAnimation) {
      return;
    }
    let raf1 = 0;
    let raf2 = 0;
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setStartAnimation(true);
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [prefersReducedMotion, hasEntered, allImagesReady, startAnimation]);

  if (prefersReducedMotion) {
    return (
      <section
        aria-label="NEXORA — Final UI Showcase: Finance, made clearer"
        className="relative w-full aspect-[16/9] overflow-hidden rounded-none bg-[#08162E] select-none"
      >
        <img
          src={NEXORA_DIAGONAL_ASSETS.finalComposite}
          alt="NEXORA — Final UI Showcase: Investments, Home Dashboard, and Card Management"
          width={1920}
          height={1080}
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center block rounded-none pointer-events-none"
        />
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="NEXORA — Final UI Showcase: Finance, made clearer"
      className="relative w-full aspect-[16/9] overflow-hidden rounded-none bg-[#08162E] select-none"
    >
      {/* Fixed 1920 × 1080 background */}
      <img
        ref={(el) => {
          imgRefs.current.background = el;
        }}
        src={NEXORA_DIAGONAL_ASSETS.background}
        alt="NEXORA — Final UI Showcase: Finance, made clearer"
        width={1920}
        height={1080}
        decoding="async"
        onLoad={() => markLayerReady('background')}
        onError={() => markLayerReady('background')}
        referrerPolicy="no-referrer"
        className="absolute inset-0 z-0 w-full h-full object-cover object-center block rounded-none pointer-events-none"
      />

      {/* 1. Investment Portfolio (0ms delay) */}
      <img
        ref={(el) => {
          imgRefs.current.investment = el;
        }}
        src={NEXORA_DIAGONAL_ASSETS.investment}
        alt=""
        aria-hidden="true"
        width={1920}
        height={1080}
        decoding="async"
        onLoad={() => markLayerReady('investment')}
        onError={() => markLayerReady('investment')}
        referrerPolicy="no-referrer"
        className={`absolute inset-0 z-10 w-full h-full object-cover object-center block rounded-none pointer-events-none ${
          startAnimation ? 'nexora-diag-phone-1' : 'nexora-diag-hidden'
        }`}
      />

      {/* 2. Home Dashboard (250ms delay) */}
      <img
        ref={(el) => {
          imgRefs.current.home = el;
        }}
        src={NEXORA_DIAGONAL_ASSETS.home}
        alt=""
        aria-hidden="true"
        width={1920}
        height={1080}
        decoding="async"
        onLoad={() => markLayerReady('home')}
        onError={() => markLayerReady('home')}
        referrerPolicy="no-referrer"
        className={`absolute inset-0 z-20 w-full h-full object-cover object-center block rounded-none pointer-events-none ${
          startAnimation ? 'nexora-diag-phone-2' : 'nexora-diag-hidden'
        }`}
      />

      {/* 3. Card Management (500ms delay) */}
      <img
        ref={(el) => {
          imgRefs.current.card = el;
        }}
        src={NEXORA_DIAGONAL_ASSETS.card}
        alt=""
        aria-hidden="true"
        width={1920}
        height={1080}
        decoding="async"
        onLoad={() => markLayerReady('card')}
        onError={() => markLayerReady('card')}
        referrerPolicy="no-referrer"
        className={`absolute inset-0 z-30 w-full h-full object-cover object-center block rounded-none pointer-events-none ${
          startAnimation ? 'nexora-diag-phone-3' : 'nexora-diag-hidden'
        }`}
      />
    </section>
  );
}
