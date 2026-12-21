import { useCallback, useEffect, useRef, useState } from 'react';
import { ResponsiveImage } from '../ResponsiveImage.tsx';

const PIPULU_INTRO_ASSETS = {
  cherry: '/assets/aistudio/PIPULU_Intro_Cherry_3D_9607ac0b.png',
  product: '/assets/aistudio/PIPULU_Intro_Product_3D_4e037eb1.png',
  logo: '/assets/aistudio/PIPULU_Original_Logo_transparent.png',
} as const;

type IntroAssetKey = keyof typeof PIPULU_INTRO_ASSETS;
const ASSET_KEYS: readonly IntroAssetKey[] = ['cherry', 'product', 'logo'];

export function PipuluCherryIntro() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const loadedKeysRef = useRef<Set<IntroAssetKey>>(new Set());
  const imgRefs = useRef<Partial<Record<IntroAssetKey, HTMLImageElement | null>>>({});
  const isOutsideRef = useRef<boolean>(true);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [allImagesReady, setAllImagesReady] = useState<boolean>(false);
  const [inViewport, setInViewport] = useState<boolean>(false);
  const [runKey, setRunKey] = useState<number>(0);

  const markAssetReady = useCallback((key: IntroAssetKey) => {
    if (loadedKeysRef.current.has(key)) return;
    loadedKeysRef.current.add(key);
    if (loadedKeysRef.current.size >= ASSET_KEYS.length) {
      setAllImagesReady(true);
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
    ASSET_KEYS.forEach((key) => {
      const img = imgRefs.current[key];
      if (img && img.complete) {
        markAssetReady(key);
      }
    });
  }, [markAssetReady]);

  // Replay whenever returning to the section after completely scrolling away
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
          // Only mark outside once the section has completely left the viewport
          isOutsideRef.current = true;
          setInViewport(false);
        }
      },
      { threshold: 0 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const shouldAnimate = !prefersReducedMotion && inViewport && allImagesReady && runKey > 0;
  const mode = prefersReducedMotion ? 'done' : shouldAnimate ? 'animate' : 'idle';

  return (
    <section
      ref={sectionRef}
      aria-label="PIPULU — Juicy Little Rebel Energy brand motion"
      className="relative w-full min-h-[340px] md:h-[400px] lg:h-[480px] my-10 lg:my-12 overflow-hidden bg-[#FAF2DF] flex items-center justify-center select-none"
    >
      <div
        key={shouldAnimate ? runKey : mode}
        className={`relative w-full h-full min-h-[340px] md:min-h-0 flex items-center justify-center pipulu6-${mode}`}
      >
        {/* Campaign Composition Stage (0.0s – 4.55s; hidden behind pink bubble wipe) */}
        <div className="pipulu6-stage relative z-10 w-[88%] max-w-[1680px] mx-auto py-8 md:py-0 flex flex-col items-center justify-center gap-4 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-8 lg:gap-12">
          {/* Left Typography: "JUICY LITTLE" */}
          <div className="w-full overflow-hidden flex justify-center md:justify-end">
            <div className="pipulu6-left font-pipulu-display font-bold uppercase text-[#E92B37] text-[clamp(2.1rem,4.9vw,5.1rem)] leading-[0.9] tracking-[-0.025em] text-center md:text-right will-change-transform">
              <span className="block">JUICY</span>
              <span className="block">LITTLE</span>
            </div>
          </div>

          {/* Center Transformation Stage: 3D Cherry → Ripple + Sparkles → 3D Lip Tint */}
          <div className="relative h-[180px] md:h-[210px] lg:h-[260px] aspect-square flex items-center justify-center shrink-0">
            {/* Brief Circular Ripple during transformation */}
            <span
              aria-hidden="true"
              className="pipulu6-ripple absolute inset-[8%] rounded-full border-2 border-[#FFB5C8] pointer-events-none"
            />

            {/* Small Sparkle Accents during transformation */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pipulu6-sparkle pipulu6-sparkle-1 absolute -top-[2%] -right-[6%] w-5 h-5 md:w-6 md:h-6 pointer-events-none"
            >
              <path
                d="M12 1C12.7 7.6 16.4 11.3 23 12C16.4 12.7 12.7 16.4 12 23C11.3 16.4 7.6 12.7 1 12C7.6 11.3 11.3 7.6 12 1Z"
                fill="#E92B37"
              />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pipulu6-sparkle pipulu6-sparkle-2 absolute top-[18%] -left-[10%] w-4 h-4 md:w-5 md:h-5 pointer-events-none"
            >
              <path
                d="M12 1C12.7 7.6 16.4 11.3 23 12C16.4 12.7 12.7 16.4 12 23C11.3 16.4 7.6 12.7 1 12C7.6 11.3 11.3 7.6 12 1Z"
                fill="#FF8A3D"
              />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pipulu6-sparkle pipulu6-sparkle-3 absolute bottom-[12%] -right-[10%] w-3.5 h-3.5 md:w-4 md:h-4 pointer-events-none"
            >
              <path
                d="M12 1C12.7 7.6 16.4 11.3 23 12C16.4 12.7 12.7 16.4 12 23C11.3 16.4 7.6 12.7 1 12C7.6 11.3 11.3 7.6 12 1Z"
                fill="#E92B37"
              />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pipulu6-sparkle pipulu6-sparkle-4 absolute bottom-[22%] -left-[5%] w-3 h-3 md:w-3.5 md:h-3.5 pointer-events-none"
            >
              <path
                d="M12 1C12.7 7.6 16.4 11.3 23 12C16.4 12.7 12.7 16.4 12 23C11.3 16.4 7.6 12.7 1 12C7.6 11.3 11.3 7.6 12 1Z"
                fill="#FF8A3D"
              />
            </svg>

            {/* Transparent 3D Cherry PNG */}
            <ResponsiveImage
              ref={(el) => {
                imgRefs.current.cherry = el;
              }}
              src={PIPULU_INTRO_ASSETS.cherry}
              alt=""
              aria-hidden="true"
              sizes="180px"
              onLoad={() => markAssetReady('cherry')}
              onError={() => markAssetReady('cherry')}
              className="pipulu6-cherry absolute z-10 h-[118px] md:h-[144px] lg:h-[178px] w-auto aspect-square object-contain pointer-events-none select-none will-change-transform"
            />

            {/* Transparent 3D Lip Tint PNG */}
            <ResponsiveImage
              ref={(el) => {
                imgRefs.current.product = el;
              }}
              src={PIPULU_INTRO_ASSETS.product}
              alt="PIPULU Juicy Pop Lip Tint — Cherry Trouble 3D product"
              sizes="260px"
              onLoad={() => markAssetReady('product')}
              onError={() => markAssetReady('product')}
              className="pipulu6-product relative z-20 h-full w-auto aspect-square object-contain pointer-events-none select-none will-change-transform"
            />
          </div>

          {/* Right Typography: "REBEL ENERGY" */}
          <div className="w-full overflow-hidden flex justify-center md:justify-start">
            <div className="pipulu6-right font-pipulu-display font-bold uppercase text-[#E92B37] text-[clamp(2.1rem,4.9vw,5.1rem)] leading-[0.9] tracking-[-0.025em] text-center md:text-left will-change-transform">
              <span className="block">REBEL</span>
              <span className="block">ENERGY</span>
            </div>
          </div>
        </div>

        {/* Expanding Pink Bubble Wipe (4.2s – 5.0s) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none overflow-hidden"
        >
          <span className="pipulu6-bubble-pink block w-[240vmax] h-[240vmax] shrink-0 rounded-full bg-[#FFB5C8] will-change-transform" />
        </div>

        {/* Returning Cream Wipe Mask (4.6s – 5.0s) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none overflow-hidden"
        >
          <span className="pipulu6-bubble-cream block w-[240vmax] h-[240vmax] shrink-0 rounded-full bg-[#FAF2DF] will-change-transform" />
        </div>

        {/* Final Centered Original PIPULU Brand Logo PNG (5.0s – 6.0s) */}
        <div className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div className="pipulu6-logo-wrap will-change-transform">
            <ResponsiveImage
              ref={(el) => {
                imgRefs.current.logo = el;
              }}
              src={PIPULU_INTRO_ASSETS.logo}
              alt="pipulu"
              sizes="250px"
              onLoad={() => markAssetReady('logo')}
              onError={() => markAssetReady('logo')}
              className="w-[175px] md:w-[215px] lg:w-[250px] h-auto block object-contain select-none pointer-events-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
