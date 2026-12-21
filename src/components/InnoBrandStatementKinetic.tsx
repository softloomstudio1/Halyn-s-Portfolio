import { useCallback, useEffect, useRef, useState } from 'react';
import { ResponsiveImage } from './ResponsiveImage.tsx';

interface StripLayer {
  id: string;
  src: string;
  alt: string;
  animClass: string;
}

const STRIP_LAYERS: readonly StripLayer[] = [
  {
    id: 'strip-1',
    src: '/assets/aistudio/INNO_04_Strip_1_0a1077e3.png',
    alt: 'ROOTED IN',
    animClass: 'inno04-strip-1',
  },
  {
    id: 'strip-2',
    src: '/assets/aistudio/INNO_04_Strip_2_9babdfa0.png',
    alt: '',
    animClass: 'inno04-strip-2',
  },
  {
    id: 'strip-3',
    src: '/assets/aistudio/INNO_04_Strip_3_e7564825.png',
    alt: 'NATURE',
    animClass: 'inno04-strip-3',
  },
  {
    id: 'strip-4',
    src: '/assets/aistudio/INNO_04_Strip_4_da8ac1ee.png',
    alt: 'REFINED BY',
    animClass: 'inno04-strip-4',
  },
  {
    id: 'strip-5',
    src: '/assets/aistudio/INNO_04_Strip_5_b2b8cfee.png',
    alt: '',
    animClass: 'inno04-strip-5',
  },
  {
    id: 'strip-6',
    src: '/assets/aistudio/INNO_04_Strip_6_aa6b630f.png',
    alt: 'PRECISION',
    animClass: 'inno04-strip-6',
  },
] as const;

export function InnoBrandStatementKinetic() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const loadedRef = useRef<Set<string>>(new Set());
  const imgRefs = useRef<Record<string, HTMLImageElement | null>>({});
  const isOutsideRef = useRef<boolean>(true);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [allReady, setAllReady] = useState<boolean>(false);
  const [inViewport, setInViewport] = useState<boolean>(false);
  const [runKey, setRunKey] = useState<number>(0);

  const markReady = useCallback((id: string) => {
    if (loadedRef.current.has(id)) return;
    loadedRef.current.add(id);
    if (loadedRef.current.size >= STRIP_LAYERS.length) {
      setAllReady(true);
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    handleChange();
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    STRIP_LAYERS.forEach((layer) => {
      const img = imgRefs.current[layer.id];
      if (img && img.complete) {
        markReady(layer.id);
      }
    });
  }, [markReady]);

  // Replay whenever returning to section 04 after scrolling away
  useEffect(() => {
    if (prefersReducedMotion) return;
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') {
      setInViewport(true);
      setRunKey((prev) => (prev === 0 ? 1 : prev));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          if (isOutsideRef.current) {
            isOutsideRef.current = false;
            setInViewport(true);
            setRunKey((prev) => prev + 1);
          }
        } else {
          isOutsideRef.current = true;
          setInViewport(false);
        }
      },
      { threshold: 0 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const shouldAnimate = !prefersReducedMotion && inViewport && allReady && runKey > 0;
  const mode = prefersReducedMotion ? 'done' : shouldAnimate ? 'animate' : 'idle';

  return (
    <section
      ref={sectionRef}
      aria-label="INNO NUTRITION — Rooted in Nature, Refined by Precision"
      className="relative w-full aspect-[16/9] overflow-hidden select-none"
    >
      {/* Exact two-tone Swiss background: top #E41F28, bottom #FFFFFF */}
      <div aria-hidden="true" className="absolute inset-0 flex flex-col pointer-events-none">
        <div className="w-full h-1/2 bg-[#E41F28]" />
        <div className="w-full h-1/2 bg-[#FFFFFF]" />
      </div>

      {/* Six exact 1920x180 transparent PNG horizontal strips */}
      <div
        key={shouldAnimate ? runKey : mode}
        className={`relative z-10 w-full h-full grid grid-rows-6 overflow-hidden inno04-${mode}`}
      >
        {STRIP_LAYERS.map((layer) => (
          <div key={layer.id} className="w-full h-full overflow-hidden">
            <ResponsiveImage
              ref={(el) => {
                imgRefs.current[layer.id] = el;
              }}
              src={layer.src}
              alt={layer.alt}
              aria-hidden={layer.alt ? undefined : 'true'}
              sizes="100vw"
              draggable={false}
              onLoad={() => markReady(layer.id)}
              onError={() => markReady(layer.id)}
              className={`inno04-strip ${layer.animClass} w-full h-full block object-fill pointer-events-none select-none will-change-transform`}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
