import { useCallback, useEffect, useRef, useState } from 'react';
import { ResponsiveImage } from './ResponsiveImage.tsx';

const NEXORA_HERO_LAYERS = {
  background: '/assets/aistudio/NEXORA_01-3_Background_6d28d838.png',
  handheldPhone: '/assets/aistudio/NEXORA_Handheld_iPhone_Dashboard_136f1478.png',
  logo: '/assets/aistudio/NEXORA_01-3_Logo_7de57516.png',
} as const;

type LayerKey = keyof typeof NEXORA_HERO_LAYERS;

const TOTAL_IMAGE_LAYERS = 3;

export function NexoraHeroBanner() {
  const bannerRef = useRef<HTMLElement | null>(null);
  const loadedKeysRef = useRef<Set<LayerKey>>(new Set());
  const imgRefs = useRef<Partial<Record<LayerKey, HTMLImageElement | null>>>({});

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [inView, setInView] = useState<boolean>(false);
  const [allImagesReady, setAllImagesReady] = useState<boolean>(false);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const markLayerReady = useCallback((key: LayerKey) => {
    if (loadedKeysRef.current.has(key)) return;
    loadedKeysRef.current.add(key);
    if (loadedKeysRef.current.size >= TOTAL_IMAGE_LAYERS) {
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
    (Object.keys(NEXORA_HERO_LAYERS) as LayerKey[]).forEach((key) => {
      const img = imgRefs.current[key];
      if (img && img.complete) {
        markLayerReady(key);
      }
    });
  }, [markLayerReady]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const el = bannerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (!entry.isIntersecting) {
          setInView(false);
        } else if (entry.intersectionRatio >= 0.15) {
          setInView(true);
        }
      },
      { threshold: [0, 0.15] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsAnimating(false);
      return;
    }

    if (!inView) {
      setIsAnimating(false);
      return;
    }

    if (!allImagesReady || isAnimating) {
      return;
    }

    let raf1 = 0;
    let raf2 = 0;
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setIsAnimating(true);
      });
    });

    return () => {
      if (raf1) window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
    };
  }, [prefersReducedMotion, inView, allImagesReady, isAnimating]);

  const animate = !prefersReducedMotion && isAnimating;
  const hiddenBeforeEntry = !prefersReducedMotion && !isAnimating;

  return (
    <section
      ref={bannerRef}
      aria-label="NEXORA — Your money. Your next. Digital Banking & Investment"
      className="relative w-full aspect-[16/9] overflow-hidden bg-[#08162E] select-none [container-type:inline-size]"
    >
      {/* 1. Background (Fixed) */}
      <ResponsiveImage
        ref={(el) => {
          imgRefs.current.background = el;
        }}
        src={NEXORA_HERO_LAYERS.background}
        alt=""
        aria-hidden="true"
        sizes="100vw"
        priority
        onLoad={() => markLayerReady('background')}
        onError={() => markLayerReady('background')}
        className="absolute inset-0 z-0 w-full h-full object-cover object-center block pointer-events-none"
      />

      {/* 2. Right Handheld iPhone Dashboard (Shifted slightly left with seamless wrist anchoring) */}
      <div className="absolute right-0 bottom-0 z-20 h-[100%] pointer-events-none origin-bottom-right -rotate-[4.5deg] translate-y-[1.5%]">
        <ResponsiveImage
          ref={(el) => {
            imgRefs.current.handheldPhone = el;
          }}
          src={NEXORA_HERO_LAYERS.handheldPhone}
          alt="NEXORA mobile home dashboard preview held in hand"
          sizes="(max-width: 767px) 55vw, 45vw"
          priority
          onLoad={() => markLayerReady('handheldPhone')}
          onError={() => markLayerReady('handheldPhone')}
          className={`h-full w-auto max-w-none block ${
            animate
              ? 'nexora-hero-phone-front'
              : hiddenBeforeEntry
              ? 'nexora-hero-phone-front-hidden'
              : ''
          }`}
        />
      </div>

      {/* 3. Logo (Positioned slightly higher at top-left) */}
      <div className="absolute inset-0 z-30 -translate-y-[5.2%] pointer-events-none">
        <ResponsiveImage
          ref={(el) => {
            imgRefs.current.logo = el;
          }}
          src={NEXORA_HERO_LAYERS.logo}
          alt="NEXORA brand mark"
          sizes="100vw"
          priority
          onLoad={() => markLayerReady('logo')}
          onError={() => markLayerReady('logo')}
          className={`w-full h-full object-cover object-center block ${
            animate
              ? 'nexora-hero-logo'
              : hiddenBeforeEntry
              ? 'nexora-hero-logo-hidden'
              : ''
          }`}
        />
      </div>

      {/* 4. Copy (Larger headline, periods removed, proportional cqw scaling) */}
      <div
        className={`nexora-deck absolute left-[5%] top-[33%] z-40 pointer-events-none ${
          animate
            ? 'nexora-hero-copy'
            : hiddenBeforeEntry
            ? 'nexora-hero-copy-hidden'
            : ''
        }`}
      >
        <h1 className="font-display font-semibold text-[6.2cqw] leading-[1.08] tracking-[-0.028em]">
          <span className="block text-[#F3F5F8]">Your money</span>
          <span className="block text-[#83A8FF]">Your next</span>
        </h1>
        <p className="mt-[2cqw] font-display font-normal text-[1.95cqw] leading-[1.3] tracking-[-0.01em] text-[#C7D4EA]">
          Digital Banking &amp; Investment
        </p>
      </div>
    </section>
  );
}
