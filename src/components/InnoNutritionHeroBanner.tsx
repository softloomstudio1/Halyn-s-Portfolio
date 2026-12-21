import { useEffect, useRef } from 'react';
import { ResponsiveImage } from './ResponsiveImage.tsx';

const INNO_WHITE_LOGO_SRC = '/assets/aistudio/INNO_Horizontal_White_f59c1d89.png';

export function InnoNutritionHeroBanner() {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const reduceQuery =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    let entered = false;

    const restart = () => {
      hero.classList.remove('active');
      if (reduceQuery?.matches) return;
      void hero.offsetWidth;
      hero.classList.add('active');
    };

    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          if (entry.intersectionRatio >= 0.4 && !entered) {
            entered = true;
            restart();
          } else if (entry.intersectionRatio < 0.05) {
            entered = false;
            hero.classList.remove('active');
          }
        },
        { threshold: [0, 0.05, 0.4] }
      );
      observer.observe(hero);

      const handleReduceChange = () => {
        if (reduceQuery?.matches) {
          hero.classList.remove('active');
        }
      };
      reduceQuery?.addEventListener('change', handleReduceChange);

      return () => {
        observer.disconnect();
        reduceQuery?.removeEventListener('change', handleReduceChange);
      };
    }

    restart();
  }, []);

  return (
    <section
      ref={heroRef}
      id="inno-hero"
      aria-label="INNO NUTRITION"
      className="inno-hero"
    >
      <div className="inno-fill" aria-hidden="true" />
      <ResponsiveImage
        src={INNO_WHITE_LOGO_SRC}
        alt="INNO NUTRITION"
        sizes="(max-width: 600px) 86vw, 76vw"
        priority
        draggable={false}
        className="inno-brand"
      />
    </section>
  );
}
