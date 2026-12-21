import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio.ts';
import { NuveEditorialPlate, type NuvePlateVariant } from './NuveSkincarePlates.tsx';

interface NuveBrandingDetailProps {
  project: ProjectItem;
}

interface GalleryPlate {
  id: string;
  variant: NuvePlateVariant;
  title: string;
  category: string;
  description: string;
  src?: string;
}

const APPLICATION_PLATES: (GalleryPlate & { gridClass: string })[] = [
  {
    id: 'app-packaging',
    variant: 'app-packaging',
    title: 'Packaging Designs',
    category: 'Brand Applications',
    description:
      'Primary serum dropper, cleansing bottle, and outer carton system unified through calm proportions and tactile paper stocks.',
    gridClass: 'md:col-span-8 md:row-span-2 aspect-[16/10] md:aspect-auto',
  },
  {
    id: 'app-mockups',
    variant: 'app-mockups',
    title: 'Product Mockups',
    category: 'Brand Applications',
    description:
      'Studio vessel mockups pairing frosted glass textures with mineral stone surfaces for refined retail presentation.',
    gridClass: 'md:col-span-4 md:row-span-2 aspect-[4/5] md:aspect-auto',
  },
  {
    id: 'app-campaign',
    variant: 'app-campaign',
    title: 'Campaign Visuals',
    category: 'Brand Applications',
    description:
      'Directional natural light and subtle botanical water reflections establishing NUVÉ’s serene seasonal campaign mood.',
    gridClass: 'md:col-span-5 md:row-span-2 aspect-[4/3] md:aspect-auto',
  },
  {
    id: 'app-graphic',
    variant: 'app-graphic',
    title: 'Graphic Design',
    category: 'Brand Applications',
    description:
      'Modular formulation cards, editorial leaflets, and typographic inserts supporting clear daily skincare guidance.',
    gridClass: 'md:col-span-7 md:row-span-1 aspect-[16/9] md:aspect-auto',
  },
  {
    id: 'app-collateral',
    variant: 'app-collateral',
    title: 'Brand Collateral',
    category: 'Brand Applications',
    description:
      'Blind-debossed stationery, unboxing greeting slips, and minimalist paper sleeves crafted for physical brand touchpoints.',
    gridClass: 'md:col-span-3 md:row-span-1 aspect-[4/3] md:aspect-auto',
  },
  {
    id: 'app-social',
    variant: 'app-social',
    title: 'Social Media Applications',
    category: 'Brand Applications',
    description:
      'Balanced carousel frames and vertical story layouts tailored for quiet product storytelling across digital feeds.',
    gridClass: 'md:col-span-4 md:row-span-1 aspect-[4/3] md:aspect-auto',
  },
];

const BRANDBOOK_COVER: GalleryPlate = {
  id: 'brandbook-cover',
  variant: 'brandbook-cover',
  title: 'NUVÉ Brand Guidelines',
  category: 'Brandbook Cover',
  description:
    'Comprehensive identity manual governing NUVÉ brand strategy, typography, tactile packaging standards, and digital rollout.',
};

const BRANDBOOK_PAGES: (GalleryPlate & { indexLabel: string })[] = [
  {
    id: 'page-strategy',
    indexLabel: '01',
    variant: 'page-strategy',
    title: 'Brand Strategy',
    category: 'Brandbook · 01',
    description: 'Brand essence, positioning pillars, and calm editorial voice principles.',
  },
  {
    id: 'page-logo',
    indexLabel: '02',
    variant: 'page-logo',
    title: 'Logo System',
    category: 'Brandbook · 02',
    description: 'Primary wordmark clear space, optical balance, and monochrome variations.',
  },
  {
    id: 'page-color',
    indexLabel: '03',
    variant: 'page-color',
    title: 'Color Palette',
    category: 'Brandbook · 03',
    description: 'Alabaster, warm sand, sage mineral, and deep charcoal tonal architecture.',
  },
  {
    id: 'page-typography',
    indexLabel: '04',
    variant: 'page-typography',
    title: 'Typography',
    category: 'Brandbook · 04',
    description: 'Display hierarchy, ingredient table legibility, and controlled letter spacing.',
  },
  {
    id: 'page-graphic',
    indexLabel: '05',
    variant: 'page-graphic',
    title: 'Graphic Elements',
    category: 'Brandbook · 05',
    description: 'Botanical geometry, structural hairline rules, and modular framing motifs.',
  },
  {
    id: 'page-photography',
    indexLabel: '06',
    variant: 'page-photography',
    title: 'Photography Direction',
    category: 'Brandbook · 06',
    description: 'Soft diffused daylight, architectural shadows, and stone surface staging.',
  },
  {
    id: 'page-packaging',
    indexLabel: '07',
    variant: 'page-packaging',
    title: 'Packaging Guidelines',
    category: 'Brandbook · 07',
    description: 'Vessel label proportions, carton dieline safe zones, and print finishing rules.',
  },
  {
    id: 'page-digital',
    indexLabel: '08',
    variant: 'page-digital',
    title: 'Digital Applications',
    category: 'Brandbook · 08',
    description: 'Responsive e-commerce templates, product detail cards, and mobile framing.',
  },
];

const HERO_PLATE: GalleryPlate = {
  id: 'hero',
  variant: 'hero',
  title: 'NUVÉ — Botanical Skincare Identity',
  category: 'Project Hero',
  description:
    'Replaceable hero visual showcasing the frosted serum dropper bottle and matte carton packaging direction.',
};

const ALL_LIGHTBOX_PLATES: GalleryPlate[] = [
  HERO_PLATE,
  ...APPLICATION_PLATES,
  BRANDBOOK_COVER,
  ...BRANDBOOK_PAGES,
];

export function NuveBrandingDetail({ project }: NuveBrandingDetailProps) {
  const [activeLightboxId, setActiveLightboxId] = useState<string | null>(null);

  const activeIndex = activeLightboxId
    ? ALL_LIGHTBOX_PLATES.findIndex((item) => item.id === activeLightboxId)
    : -1;
  const activePlate = activeIndex >= 0 ? ALL_LIGHTBOX_PLATES[activeIndex] : null;

  useEffect(() => {
    if (!activeLightboxId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveLightboxId(null);
      } else if (event.key === 'ArrowRight') {
        setActiveLightboxId((prev) => {
          const idx = ALL_LIGHTBOX_PLATES.findIndex((item) => item.id === prev);
          return ALL_LIGHTBOX_PLATES[(idx + 1) % ALL_LIGHTBOX_PLATES.length].id;
        });
      } else if (event.key === 'ArrowLeft') {
        setActiveLightboxId((prev) => {
          const idx = ALL_LIGHTBOX_PLATES.findIndex((item) => item.id === prev);
          return ALL_LIGHTBOX_PLATES[
            (idx - 1 + ALL_LIGHTBOX_PLATES.length) % ALL_LIGHTBOX_PLATES.length
          ].id;
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightboxId]);

  const metadataRows = [
    {
      label: 'Services',
      value: 'Brand Identity · Packaging Design · Art Direction · Brand Guidelines',
    },
    { label: 'Industry', value: 'Beauty & Botanical Skincare' },
    { label: 'Year', value: '2026' },
    { label: 'Project Type', value: 'Self-Initiated Concept Project' },
    { label: 'Design Tools', value: 'To be confirmed' },
  ];

  return (
    <div className="mt-8 space-y-24 md:space-y-32">
      {/* SECTION 01 — PROJECT INTRODUCTION */}
      <section aria-labelledby="nuve-intro-heading">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[14px] font-medium text-[#315EFB]">
                Branding &amp; Packaging · Project 01
              </p>

              <h1
                id="nuve-intro-heading"
                className="mt-3 font-display text-[44px] md:text-[56px] font-bold leading-[1.04] tracking-[-0.03em] text-[#191F28] text-balance"
              >
                NUVÉ
              </h1>

              <p className="mt-2 text-[17px] font-medium text-[#6B7684]">
                Botanical Skincare Identity &amp; Packaging System
              </p>

              {/* Metadata Specification Table */}
              <dl className="mt-8 border-t border-[#E5E8EB] divide-y divide-[#E5E8EB]">
                {metadataRows.map((row) => (
                  <div
                    key={row.label}
                    className="py-3.5 grid grid-cols-12 gap-3 items-baseline"
                  >
                    <dt className="col-span-4 text-[13px] font-medium text-[#6B7684]">
                      {row.label}
                    </dt>
                    <dd className="col-span-8 text-[14px] font-semibold text-[#191F28] font-mono-tabular">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Project Overview & Design Brief */}
            <div className="mt-8 pt-6 border-t border-[#E5E8EB] space-y-6">
              <div>
                <h2 className="text-[13px] font-semibold text-[#191F28]">
                  Project Overview
                </h2>
                <p className="mt-2 text-[15px] leading-[1.68] text-[#6B7684]">
                  NUVÉ is an original botanical skincare brand direction built around quiet tactile restraint, calm everyday rituals, and clear formulation communication across glass vessels and paper cartons.
                </p>
              </div>

              <div>
                <h2 className="text-[13px] font-semibold text-[#191F28]">
                  Design Brief
                </h2>
                <p className="mt-2 text-[15px] leading-[1.68] text-[#6B7684]">
                  Unify primary serum bottles, jars, cartons, and digital brand touchpoints under one disciplined typographic and material system—eliminating visual noise while keeping ingredient clarity effortless at handheld scale.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column — Large Brand Hero Image */}
          <div className="lg:col-span-7 flex">
            <button
              type="button"
              onClick={() => setActiveLightboxId('hero')}
              className="group relative w-full h-full min-h-[380px] lg:min-h-[620px] rounded-[20px] overflow-hidden border border-[#E5E8EB] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315EFB] text-left"
              aria-label="Inspect NUVÉ brand hero showcase"
            >
              <NuveEditorialPlate
                src={project.coverImage}
                alt="NUVÉ botanical skincare brand hero packaging showcase"
                variant="hero"
                className="w-full h-full"
                imgClassName="group-hover:scale-[1.02]"
              />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 02 — BRAND APPLICATIONS */}
      <section aria-labelledby="nuve-applications-heading" className="pt-12 border-t border-[#E5E8EB]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[14px] font-medium text-[#315EFB] font-mono-tabular">
              Section 02
            </p>
            <h2
              id="nuve-applications-heading"
              className="mt-1.5 font-display text-[28px] md:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-[#191F28]"
            >
              Brand Applications
            </h2>
          </div>
          <p className="text-[15px] text-[#6B7684] max-w-md">
            Packaging vessels, studio mockups, campaign frames, print collateral, and social media formats.
          </p>
        </div>

        {/* Image-Focused Bento Grid Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 md:auto-rows-[210px] gap-4 md:gap-5">
          {APPLICATION_PLATES.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => setActiveLightboxId(tile.id)}
              className={`group relative overflow-hidden rounded-[16px] border border-[#E5E8EB] bg-[#F6F5F2] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315EFB] ${tile.gridClass}`}
              aria-label={`${tile.title} — Open full view`}
            >
              <NuveEditorialPlate
                src={tile.src}
                alt={`${tile.title} — NUVÉ skincare application`}
                variant={tile.variant}
                className="w-full h-full"
                imgClassName="group-hover:scale-[1.025]"
              />
            </button>
          ))}
        </div>
      </section>

      {/* SECTION 03 — BRANDBOOK */}
      <section aria-labelledby="nuve-brandbook-heading" className="pt-12 border-t border-[#E5E8EB]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[14px] font-medium text-[#315EFB] font-mono-tabular">
              Section 03
            </p>
            <h2
              id="nuve-brandbook-heading"
              className="mt-1.5 font-display text-[28px] md:text-[38px] font-bold leading-[1.12] tracking-[-0.025em] text-[#191F28]"
            >
              Brandbook
            </h2>
          </div>
          <p className="text-[15px] text-[#6B7684] max-w-md">
            Identity manual defining strategy, logo geometry, palette, typography, imagery, packaging, and digital rules.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Large Brand Guidelines Cover */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <button
              type="button"
              onClick={() => setActiveLightboxId(BRANDBOOK_COVER.id)}
              className="group w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315EFB] rounded-[16px]"
              aria-label="Inspect NUVÉ Brand Guidelines cover"
            >
              <div className="rounded-[16px] overflow-hidden border border-[#E5E8EB]">
                <NuveEditorialPlate
                  src={BRANDBOOK_COVER.src}
                  alt="NUVÉ Brand Guidelines Cover"
                  variant="brandbook-cover"
                  className="aspect-[3/4] w-full"
                  imgClassName="group-hover:scale-[1.02]"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <p className="font-display text-[17px] font-semibold text-[#191F28] group-hover:text-[#315EFB] transition-colors">
                  Brand Guidelines Cover
                </p>
                <span className="text-[13px] font-mono-tabular text-[#6B7684]">
                  00 / Manual
                </span>
              </div>
            </button>
          </div>

          {/* Modular Gallery of Brandbook Pages */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {BRANDBOOK_PAGES.map((page) => (
              <button
                key={page.id}
                type="button"
                onClick={() => setActiveLightboxId(page.id)}
                className="group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315EFB] rounded-[16px]"
                aria-label={`${page.indexLabel} ${page.title} — Inspect brandbook spread`}
              >
                <div className="rounded-[16px] overflow-hidden border border-[#E5E8EB] bg-[#FFFFFF]">
                  <NuveEditorialPlate
                    src={page.src}
                    alt={`NUVÉ Brandbook page ${page.indexLabel}: ${page.title}`}
                    variant={page.variant}
                    className="aspect-[4/3] w-full"
                    imgClassName="group-hover:scale-[1.025]"
                  />
                </div>
                <div className="mt-3 flex items-baseline gap-2.5">
                  <span className="text-[12px] font-mono-tabular font-semibold text-[#315EFB]">
                    {page.indexLabel}
                  </span>
                  <h3 className="font-display text-[15px] font-semibold text-[#191F28] group-hover:text-[#315EFB] transition-colors">
                    {page.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Viewer */}
      {activePlate && (
        <div
          className="fixed inset-0 z-50 bg-[#101828]/85 backdrop-blur-xs flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePlate.title}
          onClick={() => setActiveLightboxId(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#FFFFFF] rounded-[20px] overflow-hidden border border-[#E5E8EB]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#E5E8EB]">
              <div className="min-w-0">
                <p className="text-[12px] font-medium text-[#315EFB]">{activePlate.category}</p>
                <h3 className="font-display text-[17px] font-semibold text-[#191F28] truncate">
                  {activePlate.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const prevIdx =
                      (activeIndex - 1 + ALL_LIGHTBOX_PLATES.length) %
                      ALL_LIGHTBOX_PLATES.length;
                    setActiveLightboxId(ALL_LIGHTBOX_PLATES[prevIdx].id);
                  }}
                  className="w-9 h-9 inline-flex items-center justify-center rounded-[10px] border border-[#E5E8EB] text-[#191F28] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
                  aria-label="Previous plate"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = (activeIndex + 1) % ALL_LIGHTBOX_PLATES.length;
                    setActiveLightboxId(ALL_LIGHTBOX_PLATES[nextIdx].id);
                  }}
                  className="w-9 h-9 inline-flex items-center justify-center rounded-[10px] border border-[#E5E8EB] text-[#191F28] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
                  aria-label="Next plate"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLightboxId(null)}
                  className="w-9 h-9 inline-flex items-center justify-center rounded-[10px] bg-[#191F28] text-white hover:bg-[#315EFB] transition-colors cursor-pointer"
                  aria-label="Close viewer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-[#F6F5F2] max-h-[70vh] flex items-center justify-center overflow-hidden">
              <NuveEditorialPlate
                src={activePlate.src}
                alt={activePlate.title}
                variant={activePlate.variant}
                className="w-full aspect-[16/10] max-h-[70vh]"
              />
            </div>

            <div className="px-5 py-4 border-t border-[#E5E8EB] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-[14px] text-[#6B7684]">{activePlate.description}</p>
              <span className="text-[12px] font-mono-tabular text-[#6B7684] whitespace-nowrap shrink-0">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(ALL_LIGHTBOX_PLATES.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
