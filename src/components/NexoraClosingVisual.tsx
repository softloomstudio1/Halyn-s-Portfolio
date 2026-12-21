import { useEffect, useRef, useState } from 'react';
import { ResponsiveImage } from './ResponsiveImage.tsx';

const NEXORA_CLOSING_ASSETS = {
  background: '/assets/aistudio/NEXORA_13_Closing_Background_d34823e7.png',
  logo: '/assets/aistudio/NEXORA_13_Closing_Logo_8ee6e80f.png',
  message: '/assets/aistudio/NEXORA_13_Closing_Message_64a79d86.png',
  finalComposite: '/assets/aistudio/NEXORA_13_Closing_Visual_7dffc4e9.png',
} as const;

function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function easeOutQuad(t: number): number {
  const clamped = clamp01(t);
  return 1 - (1 - clamped) * (1 - clamped);
}

export function NexoraClosingVisual() {
  const containerRef = useRef<HTMLElement | null>(null);
  const logoRef = useRef<HTMLImageElement | null>(null);
  const messageRef = useRef<HTMLImageElement | null>(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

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
    const container = containerRef.current;
    const logoEl = logoRef.current;
    const messageEl = messageRef.current;
    if (!container || !logoEl || !messageEl) return;

    let rafId = 0;
    let listening = false;

    const updateProgress = () => {
      rafId = 0;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const scrollMax = Math.max(0, document.documentElement.scrollHeight - vh);

      const totalTravel = Math.max(1, rect.height);
      const rawProgress = (vh - rect.top) / totalTravel;
      const progress =
        window.scrollY >= scrollMax - 2 ? 1 : clamp01(rawProgress);

      const logoOpacity = easeOutQuad((progress - 0.18) / (0.92 - 0.18));
      const messageOpacity = easeOutQuad((progress - 0.38) / (1.0 - 0.38));

      logoEl.style.opacity = logoOpacity.toFixed(4);
      messageEl.style.opacity = messageOpacity.toFixed(4);
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    const startListening = () => {
      if (listening) return;
      listening = true;
      updateProgress();
      window.addEventListener('scroll', scheduleUpdate, { passive: true });
      window.addEventListener('resize', scheduleUpdate, { passive: true });
    };

    const stopListening = () => {
      if (!listening) return;
      listening = false;
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(scheduleUpdate)
        : null;
    resizeObserver?.observe(container);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              if (entry.isIntersecting) {
                startListening();
              } else {
                stopListening();
              }
            },
            { rootMargin: '200px 0px', threshold: 0 }
          )
        : null;

    if (io) {
      io.observe(container);
    } else {
      startListening();
    }

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      stopListening();
      io?.disconnect();
      resizeObserver?.disconnect();
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <section
        aria-label="NEXORA — Your money, your next"
        className="relative w-full aspect-[16/9] overflow-hidden rounded-none bg-[#08162E] select-none"
      >
        <ResponsiveImage
          src={NEXORA_CLOSING_ASSETS.finalComposite}
          alt="NEXORA — Your money, your next"
          sizes="100vw"
          className="w-full h-full object-cover object-center block rounded-none pointer-events-none"
        />
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="NEXORA — Your money, your next"
      className="relative w-full aspect-[16/9] overflow-hidden rounded-none bg-[#08162E] select-none"
    >
      {/* Fixed 1920 × 1080 background (always visible) */}
      <ResponsiveImage
        src={NEXORA_CLOSING_ASSETS.background}
        alt="NEXORA — Your money, your next"
        sizes="100vw"
        className="absolute inset-0 z-0 w-full h-full object-cover object-center block rounded-none pointer-events-none"
      />

      {/* Transparent Logo Layer (scroll-driven opacity 0 → 1, ease-out) */}
      <ResponsiveImage
        ref={logoRef}
        src={NEXORA_CLOSING_ASSETS.logo}
        alt=""
        aria-hidden="true"
        sizes="100vw"
        className="nexora-closing-layer absolute inset-0 z-10 w-full h-full object-cover object-center block rounded-none pointer-events-none"
      />

      {/* Transparent Slogan Layer (scroll-driven staggered opacity 0 → 1, ease-out) */}
      <ResponsiveImage
        ref={messageRef}
        src={NEXORA_CLOSING_ASSETS.message}
        alt=""
        aria-hidden="true"
        sizes="100vw"
        className="nexora-closing-layer absolute inset-0 z-20 w-full h-full object-cover object-center block rounded-none pointer-events-none"
      />
    </section>
  );
}
