import { useEffect, useRef, useState } from 'react';
import { ResponsiveImage } from './ResponsiveImage.tsx';

export function HuiroClosingVisual() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative w-full aspect-[16/9] overflow-hidden bg-[#2C3A2E]"
    >
      <ResponsiveImage
        src="/assets/aistudio/HUIRO_10_Closing_Background_cb62190e.png"
        alt="HUIRO — Misty mountain lake at dawn"
        sizes="100vw"
        className="w-full h-full object-cover object-center block select-none"
      />
      <ResponsiveImage
        src="/assets/aistudio/HUIRO_10_Closing_Logo_2b199eff.png"
        alt="HUIRO — Slow down, Sip deeper"
        sizes="100vw"
        className={`absolute inset-0 w-full h-full object-cover object-center block pointer-events-none select-none ${
          revealed ? 'huiro-closing-logo-visible' : 'huiro-closing-logo-hidden'
        }`}
      />
    </div>
  );
}
