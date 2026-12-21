import { useEffect, useRef, useState } from 'react';
import { ResponsiveImage } from './ResponsiveImage.tsx';

interface SocialCard {
  id: string;
  src: string;
  alt: string;
}

const SOCIAL_CARDS: SocialCard[] = [
  {
    id: '16-01',
    src: '/assets/aistudio/16-01_Nature_in_Focus_3356dec6.png',
    alt: 'INNO NUTRITION Social Story 01 — Nature in Focus',
  },
  {
    id: '16-02',
    src: '/assets/aistudio/16-02_Broccoli_20X_0093a69d.png',
    alt: 'INNO NUTRITION Social Story 02 — Broccoli 20X',
  },
  {
    id: '16-03',
    src: '/assets/aistudio/16-03_Astaxanthin_15mg_6d7c6988.png',
    alt: 'INNO NUTRITION Social Story 03 — Astaxanthin 15mg',
  },
  {
    id: '16-04',
    src: '/assets/aistudio/16-04_The_Source_Matters_be245c52.png',
    alt: 'INNO NUTRITION Social Story 04 — The Source Matters',
  },
  {
    id: '16-05',
    src: '/assets/aistudio/16-05_Rhodiola_Rosea_ea23eb28.png',
    alt: 'INNO NUTRITION Social Story 05 — Rhodiola Rosea',
  },
  {
    id: '16-06',
    src: '/assets/aistudio/16-06_Every_Detail_0ec153a9.png',
    alt: 'INNO NUTRITION Social Story 06 — Every Detail Matters',
  },
];

const TOTAL = SOCIAL_CARDS.length;
const HOLD_MS = 3000;
const SLIDE_MS = 650;
const TRACK_SLIDES = [...SOCIAL_CARDS, ...SOCIAL_CARDS];

export function InnoSocialMediaCarousel() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [stepPx, setStepPx] = useState<number>(0);
  const [inViewport, setInViewport] = useState<boolean>(false);
  const [slideState, setSlideState] = useState<{ index: number; animate: boolean }>({
    index: 0,
    animate: true,
  });
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInViewport(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInViewport(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const measure = () => {
      const first = track.children[0] as HTMLElement | undefined;
      const second = track.children[1] as HTMLElement | undefined;
      if (first && second) {
        const distance = second.offsetLeft - first.offsetLeft;
        if (distance > 0) {
          setStepPx(distance);
        }
      }
    };

    measure();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(measure);
      ro.observe(track);
      const first = track.children[0] as HTMLElement | undefined;
      if (first) ro.observe(first);
      return () => ro.disconnect();
    }

    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    if (reducedMotion || !inViewport || stepPx <= 0) return undefined;

    const { index, animate } = slideState;

    if (!animate) {
      let raf1 = 0;
      let raf2 = 0;
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setSlideState({ index: 0, animate: true });
        });
      });
      return () => {
        window.cancelAnimationFrame(raf1);
        window.cancelAnimationFrame(raf2);
      };
    }

    if (index >= TOTAL) {
      const snapTimer = window.setTimeout(() => {
        setSlideState({ index: 0, animate: false });
      }, SLIDE_MS);
      return () => window.clearTimeout(snapTimer);
    }

    const holdTimer = window.setTimeout(() => {
      setSlideState({ index: index + 1, animate: true });
    }, HOLD_MS);

    return () => window.clearTimeout(holdTimer);
  }, [slideState, reducedMotion, inViewport, stepPx]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        setSlideState((prev) => ({
          index: prev.index >= TOTAL ? 0 : prev.index,
          animate: false,
        }));
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const translateX = -(slideState.index * stepPx);

  return (
    <section
      ref={sectionRef}
      aria-label="INNO NUTRITION — Social Media"
      className="font-inno-inter w-full bg-[#F5F2EB] text-[#161616] py-[clamp(44px,5.5vw,104px)] overflow-hidden"
    >
      {/* Header */}
      <div className="px-4 min-[360px]:px-5 md:px-[5vw] mb-[clamp(24px,2.8vw,52px)]">
        <div className="flex flex-wrap items-end justify-between gap-3 pb-[clamp(12px,1.2vw,22px)] border-b border-[#161616]/15">
          <h3 className="font-inno-inter text-[clamp(24px,2.5vw,48px)] font-normal leading-none tracking-[-0.03em] text-[#161616]">
            Social Media
          </h3>
          <span className="text-[11px] md:text-[clamp(12px,0.7292vw,14px)] font-medium leading-none tracking-[0.08em] uppercase text-[#161616]/60">
            INNO NUTRITION
          </span>
        </div>
      </div>

      {/* Seamless Step Carousel */}
      <div className="w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex flex-nowrap pl-4 min-[360px]:pl-5 md:pl-[5vw] will-change-transform"
          style={{
            transform: `translate3d(${translateX}px, 0, 0)`,
            transition:
              slideState.animate && !reducedMotion
                ? `transform ${SLIDE_MS}ms cubic-bezier(0.645, 0.045, 0.355, 1)`
                : 'none',
          }}
        >
          {TRACK_SLIDES.map((card, idx) => (
            <div
              key={`${card.id}-${idx}`}
              aria-hidden={idx >= TOTAL}
              className="shrink-0 w-[74vw] sm:w-[38vw] md:w-[29vw] lg:w-[22vw] max-w-[360px] pr-[16px] md:pr-[24px] box-content"
            >
              <div className="w-full aspect-[9/16] overflow-hidden bg-[#161616]/5">
                <ResponsiveImage
                  src={card.src}
                  alt={card.alt}
                  sizes="(max-width: 639px) 74vw, (max-width: 767px) 38vw, (max-width: 1023px) 29vw, 360px"
                  className="w-full h-full object-cover object-center block"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
