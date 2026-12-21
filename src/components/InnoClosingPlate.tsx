import { useEffect, useRef, useState } from 'react';
import { ResponsiveImage } from './ResponsiveImage.tsx';

const INNO_CLOSING_SRC =
  '/assets/aistudio/INNO_17_Typographic_Closing_dark.png';

export function InnoClosingPlate() {
  const plateRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return true;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const el = plateRef.current;
    if (!el) {
      setIsVisible(true);
      return undefined;
    }

    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsVisible(true);
      return undefined;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }

    try {
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          if (entry.isIntersecting) {
            setIsVisible(true);
          } else {
            setIsVisible(false);
          }
        },
        { threshold: 0.08 }
      );

      observer.observe(el);
      return () => observer.disconnect();
    } catch {
      setIsVisible(true);
      return undefined;
    }
  }, []);

  return (
    <div
      ref={plateRef}
      className="w-full aspect-[1920/400] overflow-hidden bg-[#161616]"
    >
      <ResponsiveImage
        src={INNO_CLOSING_SRC}
        alt="INNO NUTRITION — Nutrition, thoughtfully designed"
        sizes="100vw"
        className={`w-full h-auto block motion-reduce:transition-none motion-reduce:opacity-100 ${
          isVisible
            ? 'opacity-100 transition-opacity duration-[1200ms] ease-out'
            : 'opacity-0 transition-none'
        }`}
      />
    </div>
  );
}
