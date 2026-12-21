import { useEffect, useRef, useState } from 'react';
import { ResponsiveImage } from './ResponsiveImage.tsx';

const INNO_PHILOSOPHY_SRC =
  '/assets/aistudio/INNO_NUTRITION_03_Material_Brand_Philosophy_fcf637e9.png';

export function InnoBrandPhilosophyPlate() {
  const plateRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (isVisible) return;
    const el = plateRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <div
      ref={plateRef}
      className="w-full aspect-[16/9] overflow-hidden bg-[#E91D29]"
    >
      <ResponsiveImage
        src={INNO_PHILOSOPHY_SRC}
        alt="INNO NUTRITION — Brand philosophy: Nature meets precision"
        sizes="100vw"
        className={`w-full h-full object-cover object-center block transition-opacity duration-[900ms] ease-out motion-reduce:transition-none motion-reduce:opacity-100 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
