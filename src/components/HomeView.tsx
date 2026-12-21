import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Language } from '../i18n/translations.ts';
import { ResponsiveImage } from './ResponsiveImage.tsx';

let hasPlayedHomeHero = false;

type GalleryFilter = 'All Work' | 'Branding & Packaging' | 'UI/UX';

interface GalleryProjectEntry {
  slug: string;
  title: string;
  category: Exclude<GalleryFilter, 'All Work'>;
  discipline: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  surfaceBg: string;
}

const GALLERY_FILTERS: GalleryFilter[] = [
  'All Work',
  'Branding & Packaging',
  'UI/UX',
];

const GALLERY_PROJECTS: GalleryProjectEntry[] = [
  {
    slug: 'health-wellness',
    title: 'INNO NUTRITION',
    category: 'Branding & Packaging',
    discipline: 'BRAND IDENTITY · PACKAGING',
    description: 'Health & Wellness',
    imageSrc: '/assets/aistudio/01_INNO_NUTRITION_Gallery_d721f882.png',
    imageAlt: 'INNO NUTRITION — Supplement packaging lineup on red plinth',
    surfaceBg: '#EAE4DD',
  },
  {
    slug: 'beauty-skincare',
    title: 'PIPULU',
    category: 'Branding & Packaging',
    discipline: 'BRANDING · ART DIRECTION',
    description: 'Beauty & Cosmetics',
    imageSrc: '/assets/aistudio/02_PIPULU_Gallery_e6fe9e78.png',
    imageAlt: 'PIPULU — Lip tint bottle with cherry charm and brand logo',
    surfaceBg: '#FAF2DF',
  },
  {
    slug: 'food-beverage',
    title: 'HUIRO',
    category: 'Branding & Packaging',
    discipline: 'BRAND IDENTITY · PACKAGING',
    description: 'Tea & Beverage',
    imageSrc: '/assets/aistudio/03_HUIRO_Gallery_43ee311c.png',
    imageAlt: 'HUIRO — Matcha tin and ceramic bowl on natural stone',
    surfaceBg: '#1C2716',
  },
  {
    slug: 'sports-lifestyle',
    title: 'SHIFT',
    category: 'Branding & Packaging',
    discipline: 'VISUAL IDENTITY · MOTION',
    description: 'Graphic Design Exhibition',
    imageSrc: '/assets/aistudio/04_SHIFT_Gallery_da8c5b13.png',
    imageAlt: 'SHIFT — Blue and off-white graphic exhibition posters',
    surfaceBg: '#C8C1B6',
  },
  {
    slug: 'nexora',
    title: 'NEXORA',
    category: 'UI/UX',
    discipline: 'PRODUCT DESIGN · UI/UX',
    description: 'Digital Banking & Investment',
    imageSrc: '/assets/aistudio/05_NEXORA_Gallery_602380df.png',
    imageAlt: 'NEXORA — Digital banking and investment mobile app screens',
    surfaceBg: '#04101F',
  },
];

interface ScrollRevealItemProps {
  children: ReactNode;
  className?: string;
}

function ScrollRevealItem({ children, className = '' }: ScrollRevealItemProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      className={`editorial-scroll-reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

interface HomeViewProps {
  lang: Language;
  onOpenProject: (slug: string) => void;
}

export function HomeView({ onOpenProject }: HomeViewProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All Work');
  const [playHero] = useState<boolean>(() => !hasPlayedHomeHero);

  useEffect(() => {
    hasPlayedHomeHero = true;
  }, []);

  const heroItemClass = (delayClass = '') =>
    playHero ? `hero-seq-item ${delayClass}` : '';

  const visibleProjects =
    activeFilter === 'All Work'
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((project) => project.category === activeFilter);

  const scrollToGallery = () => {
    const target = document.getElementById('project-gallery');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#FAF9F6] text-[#202020] overflow-x-clip">
      {/* HERO SECTION: ASYMMETRIC MINIMAL EDITORIAL */}
      <section className="max-w-[1600px] mx-auto px-4 min-[360px]:px-5 md:px-12 lg:px-[80px] pt-8 pb-9 sm:pt-10 sm:pb-11 md:pt-16 md:pb-16 lg:pt-[76px] lg:pb-[64px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 sm:gap-y-8 lg:gap-x-10 items-end">
          <div className="lg:col-span-8 min-w-0">
            <p className={`${heroItemClass()} font-sans text-[11px] md:text-[12px] font-medium tracking-[0.16em] sm:tracking-[0.18em] uppercase text-[#777570]`}>
              PRODUCT &amp; BRAND DESIGNER
            </p>

            <h1 className={`${heroItemClass('hero-seq-delay-1')} mt-4 sm:mt-5 md:mt-6 text-[clamp(2.25rem,5.2vw+0.7rem,6.25rem)] leading-[1.02] md:leading-[0.96] tracking-[-0.045em] md:tracking-[-0.05em] text-[#202020]`}>
              <span className="block font-display font-medium">
                Thoughtfully
              </span>
              <span className="block font-serif-italic font-normal tracking-[-0.025em] pr-[0.06em]">
                designed.
              </span>
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-2 min-w-0">
            <div className={heroItemClass('hero-seq-delay-2')}>
              <p className="font-sans text-[clamp(0.875rem,0.35vw+0.8rem,1.0625rem)] font-normal leading-[1.65] text-[#5F5D58] max-w-[34ch]">
                Creating meaningful brands and intuitive digital experiences
                with clarity, character and intention.
              </p>

              <button
                type="button"
                onClick={scrollToGallery}
                className="group mt-5 sm:mt-6 inline-flex items-center gap-2 font-sans text-[13px] md:text-[14px] font-medium tracking-[0.01em] text-[#202020] hover:opacity-70 transition-opacity duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#202020]"
              >
                <span className="border-b border-[#202020]/30 group-hover:border-[#202020] pb-0.5 transition-colors duration-200">
                  Explore selected work
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
                >
                  ↓
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT GALLERY: EDITORIAL MINIMAL IVORY SURFACE */}
      <section
        id="project-gallery"
        aria-label="Project Gallery"
        className="scroll-mt-14 sm:scroll-mt-16 bg-[#FAF9F6] border-t border-[#E8E6DF] py-11 sm:py-14 md:py-24"
      >
        <div className="max-w-[1600px] mx-auto px-4 min-[360px]:px-5 md:px-12 lg:px-[80px]">
          {/* Section Header + Minimal Text Filters */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-y-5 gap-x-8 pb-6 md:pb-7 border-b border-[#E8E6DF]">
            <h2 className="text-[clamp(1.625rem,2.2vw+0.9rem,3rem)] leading-[1.08] tracking-[-0.035em] text-[#202020]">
              <span className="font-display font-medium">Selected </span>
              <span className="font-serif-italic font-normal tracking-[-0.02em]">
                Work
              </span>
            </h2>

            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-6 md:gap-x-8"
            >
              {GALLERY_FILTERS.map((filter) => {
                const isSelected = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative py-1.5 font-sans text-[13px] md:text-[14px] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#202020] ${
                      isSelected
                        ? 'text-[#202020] font-medium'
                        : 'text-[#777570] hover:text-[#202020]'
                    }`}
                  >
                    {filter}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 bottom-0 h-[1px] bg-[#202020] transition-opacity duration-200 ${
                        isSelected ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Two-Column 4:3 Editorial Grid (1 col mobile, 2 cols tablet/desktop) */}
          <div className="mt-8 sm:mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-[24px] md:gap-x-[32px] gap-y-10 sm:gap-y-12 md:gap-y-[56px] lg:gap-y-[64px] items-start">
            {visibleProjects.map((project, index) => (
              <ScrollRevealItem key={project.slug}>
                <article className="gallery-card">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.slug)}
                    className="w-full text-left block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#202020]"
                  >
                    <div
                      className="w-full aspect-[4/3] rounded-none overflow-hidden"
                      style={{ backgroundColor: project.surfaceBg }}
                    >
                      <ResponsiveImage
                        src={project.imageSrc}
                        alt={project.imageAlt}
                        sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) calc(50vw - 64px), (max-width: 1600px) calc(50vw - 96px), 704px"
                        priority={index === 0}
                        className="gallery-card-img w-full h-full object-cover object-center block motion-reduce:transition-none motion-reduce:transform-none"
                      />
                    </div>

                    {/* Concise Aligned Metadata (16px below thumbnail) */}
                    <div className="mt-[14px] sm:mt-[16px] flex items-start justify-between gap-3 sm:gap-4">
                      <div className="min-w-0">
                        <p className="font-sans text-[11px] md:text-[12px] font-normal leading-[1.35] tracking-[0.06em] uppercase text-[#777570]">
                          {project.discipline}
                        </p>
                        <h3 className="mt-1 sm:mt-1.5 font-display font-medium text-[clamp(1.1875rem,0.9vw+0.95rem,1.75rem)] leading-[1.18] tracking-[-0.025em] md:tracking-[-0.03em] text-[#202020]">
                          {project.title}
                        </h3>
                        <p className="mt-1 font-sans text-[14px] font-normal leading-[1.5] text-[#777570]">
                          {project.description}
                        </p>
                      </div>

                      <ArrowUpRight
                        className="gallery-card-arrow w-4 h-4 mt-1 text-[#202020] opacity-65 shrink-0 motion-reduce:transition-none motion-reduce:transform-none"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </article>
              </ScrollRevealItem>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
