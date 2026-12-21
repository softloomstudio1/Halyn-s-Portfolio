import { useEffect, useRef, useState } from 'react';

const SCOPE_ITEMS = [
  'Visual Identity',
  'Packaging',
  'Art Direction',
  'Digital Experience',
];

export function InnoProjectOverview() {
  const sectionRef = useRef<HTMLElement | null>(null);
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
    if (isVisible) return;
    const el = sectionRef.current;
    if (!el) {
      setIsVisible(true);
      return;
    }

    try {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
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
        { threshold: 0.1 }
      );

      observer.observe(el);
      return () => observer.disconnect();
    } catch {
      setIsVisible(true);
      return undefined;
    }
  }, [isVisible]);

  const revealClass = `transition-[opacity,transform] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[12px]'
  }`;

  return (
    <section
      ref={sectionRef}
      aria-label="INNO NUTRITION Project Overview"
      className="font-inno-inter w-full bg-[#F5F2EB] text-[#161616] px-4 min-[360px]:px-5 md:px-[5vw] py-[clamp(44px,6.5vw,124px)]"
    >
      <div className={revealClass}>
        {/* Top Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-[clamp(14px,1.25vw,24px)] border-b border-[#161616]/15">
          <span className="text-[11px] md:text-[clamp(12px,0.7292vw,14px)] font-medium leading-none tracking-[0.08em] uppercase text-[#161616]">
            INNO NUTRITION
          </span>
          <span className="text-[11px] md:text-[clamp(12px,0.7292vw,14px)] font-medium leading-none tracking-[0.08em] uppercase text-[#161616]/75">
            PROJECT OVERVIEW
          </span>
        </div>

        {/* Center Asymmetric 12-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-8 md:gap-x-[clamp(16px,2vw,40px)] items-start md:items-center pt-[clamp(32px,5.2vw,100px)] pb-[clamp(36px,6.25vw,120px)]">
          <div className="md:col-span-6 min-w-0">
            <h2 className="font-inno-inter text-[clamp(36px,5.8333vw,112px)] font-medium leading-[1.02] tracking-[-0.045em] md:tracking-[-0.055em] text-[#161616]">
              Bridging
              <br />
              nature and
              <br />
              scientific
              <br />
              <span className="text-[#E41F28]">precision</span>
            </h2>
          </div>

          <div className="md:col-start-8 md:col-span-5 min-w-0">
            <p className="text-[11px] md:text-[clamp(12px,0.7292vw,14px)] font-medium leading-none tracking-[0.08em] uppercase text-[#161616]/60 mb-[clamp(12px,1.45vw,28px)]">
              ABOUT THE PROJECT
            </p>
            <div className="space-y-[clamp(14px,1.45vw,28px)] max-w-[34em] text-[clamp(14px,1.25vw,24px)] font-normal leading-[1.55] tracking-[-0.015em] text-[#161616]">
              <p>
                A cohesive brand experience for INNO NUTRITION, balancing
                scientific credibility with the simplicity of everyday wellness.
              </p>
              <p>
                Bold typography, structured packaging and botanical imagery
                create a clear and confident visual identity.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom 3-Column Meta Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-6 gap-x-6 md:gap-x-[clamp(16px,2vw,40px)] pt-[clamp(22px,2.6vw,48px)] border-t border-[#161616]/15">
          <div className="min-w-0">
            <p className="text-[11px] md:text-[clamp(12px,0.7292vw,14px)] font-medium leading-none tracking-[0.08em] uppercase text-[#161616]/55 mb-[clamp(8px,0.95vw,18px)]">
              INDUSTRY
            </p>
            <p className="text-[clamp(14px,1.0417vw,20px)] font-normal leading-[1.45] tracking-[-0.015em] text-[#161616]">
              Health &amp; Wellness
            </p>
          </div>

          <div className="min-w-0">
            <p className="text-[11px] md:text-[clamp(12px,0.7292vw,14px)] font-medium leading-none tracking-[0.08em] uppercase text-[#161616]/55 mb-[clamp(8px,0.95vw,18px)]">
              DISCIPLINE
            </p>
            <p className="text-[clamp(14px,1.0417vw,20px)] font-normal leading-[1.45] tracking-[-0.015em] text-[#161616]">
              Brand &amp; Digital Design
            </p>
          </div>

          <div className="min-w-0">
            <p className="text-[11px] md:text-[clamp(12px,0.7292vw,14px)] font-medium leading-none tracking-[0.08em] uppercase text-[#161616]/55 mb-[clamp(8px,0.95vw,18px)]">
              SCOPE
            </p>
            <ul className="space-y-1 text-[clamp(14px,1.0417vw,20px)] font-normal leading-[1.45] tracking-[-0.015em] text-[#161616]">
              {SCOPE_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
