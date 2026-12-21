import { useEffect, useRef, useState } from 'react';
import { ResponsiveImage } from './ResponsiveImage.tsx';

const SHIFT_CLOSING_SRC = '/assets/aistudio/SHIFT_10_Closing_Compact_21b8fcad.png';

export function ShiftClosingPlate() {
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
    if (isVisible) return undefined;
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
          if (entry?.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        },
        { threshold: 0.1 }
      );

      observer.observe(el);
      return () => observer.disconnect();
    } catch {
      setIsVisible(true);
      return undefined;
    }
  }, [isVisible]);

  return (
    <div ref={plateRef} className="w-full overflow-hidden bg-[#EAEAE5]">
      <ResponsiveImage
        src={SHIFT_CLOSING_SRC}
        alt="SHIFT — Look Again: A Study of Changing Perspectives"
        sizes="100vw"
        className={`w-full h-auto block motion-reduce:transition-none motion-reduce:opacity-100 ${
          isVisible
            ? 'opacity-100 transition-opacity duration-[800ms] ease-out'
            : 'opacity-0'
        }`}
      />
    </div>
  );
}
