import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { GraphicCategory, ProjectItem } from '../types/portfolio.ts';
import { GraphicPlaceholderFrame } from './GraphicPlaceholderFrame.tsx';

interface GraphicDesignSectionProps {
  projects: ProjectItem[];
  onOpenProject: (slug: string) => void;
}

const GRAPHIC_CATEGORIES: ('All' | GraphicCategory)[] = [
  'All',
  'Product Launch Campaigns',
  'E-commerce & Digital Campaigns',
  'Social Media Design',
  'Email Marketing',
  'Print & Editorial Design',
  'Creative Art Direction',
];

const PLACEHOLDER_TONES: ('ink' | 'paper' | 'soft-blue' | 'slate')[] = [
  'ink',
  'paper',
  'soft-blue',
  'slate',
  'paper',
  'ink',
];

export function GraphicDesignSection({
  projects,
  onOpenProject,
}: GraphicDesignSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GraphicCategory>('All');

  const graphicProjects = [...projects]
    .filter((p) => Boolean(p.graphicCategory))
    .sort((a, b) => a.order - b.order);

  const filteredProjects =
    selectedCategory === 'All'
      ? graphicProjects
      : graphicProjects.filter((p) => p.graphicCategory === selectedCategory);

  const featuredCampaign = filteredProjects[0];
  const galleryProjects = filteredProjects.slice(1);

  if (graphicProjects.length === 0) return null;

  return (
    <section
      id="graphic-design"
      className="border-t border-[#E5E8EB] bg-[#FFFFFF]"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-20 md:py-36">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#E5E8EB]">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-[14px] font-medium text-[#315EFB]">
              Editorial Archive · Graphic Design
            </p>
            <h2 className="font-display text-[36px] md:text-[56px] font-bold leading-[1.06] tracking-[-0.03em] text-[#191F28] text-balance">
              Graphic Design
            </h2>
          </div>
          <div className="lg:col-span-5 space-y-3">
            <p className="text-[18px] md:text-[20px] font-normal leading-[1.55] text-[#6B7684]">
              Visual storytelling that connects brands, products, and people.
            </p>
            <p className="text-[14px] text-[#6B7684]">
              Commercial Work &amp; Self-Initiated Concept Projects · Replaceable placeholder assets
            </p>
          </div>
        </div>

        {/* Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter Graphic Design projects by category"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {GRAPHIC_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-[10px] text-[13px] font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315EFB] ${
                  active
                    ? 'bg-[#315EFB] text-white'
                    : 'bg-[#F5F7FA] text-[#6B7684] hover:text-[#191F28] border border-[#E5E8EB]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Large Featured Campaign Visual */}
        {featuredCampaign && (
          <article className="mt-12 md:mt-16 group">
            <button
              type="button"
              onClick={() => onOpenProject(featuredCampaign.slug)}
              className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315EFB] rounded-[20px]"
            >
              <div className="rounded-[20px] overflow-hidden border border-[#E5E8EB] bg-[#F5F7FA]">
                <GraphicPlaceholderFrame
                  src={featuredCampaign.coverImage}
                  alt={`${featuredCampaign.title} — ${featuredCampaign.graphicCategory}`}
                  indexLabel="01 / Featured Campaign"
                  categoryLabel={featuredCampaign.graphicCategory ?? featuredCampaign.category}
                  formatLabel="Landscape 16:10"
                  specimenHeading={featuredCampaign.title}
                  tone="ink"
                  className="aspect-[16/10] w-full"
                  imgClassName="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                <div className="md:col-span-7 space-y-1.5">
                  <p className="text-[14px] text-[#6B7684]">
                    <span className="font-medium text-[#315EFB]">
                      {featuredCampaign.graphicCategory}
                    </span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>
                      {featuredCampaign.workScope ?? 'Self-Initiated Concept Project'}
                    </span>
                  </p>
                  <h3 className="font-display text-[24px] md:text-[32px] font-semibold tracking-[-0.025em] text-[#191F28] group-hover:text-[#315EFB] transition-colors duration-200">
                    {featuredCampaign.title}
                  </h3>
                </div>
                <div className="md:col-span-5 flex items-start justify-between gap-4 md:pt-1">
                  <p className="text-[15px] text-[#6B7684] leading-relaxed">
                    {featuredCampaign.summary}
                  </p>
                  <ArrowUpRight
                    className="w-5 h-5 text-[#6B7684] group-hover:text-[#315EFB] shrink-0 mt-0.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </button>
          </article>
        )}

        {/* Editorial Two-Column Gallery — Alternating Landscape & Portrait Compositions */}
        {galleryProjects.length > 0 && (
          <div className="mt-16 md:mt-24 pt-14 border-t border-[#E5E8EB] grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16 md:gap-y-20 items-start">
            {galleryProjects.map((project, idx) => {
              const isPortrait =
                project.aspectOrientation === 'portrait' ||
                (!project.aspectOrientation && idx % 2 === 0);
              const aspectClass = isPortrait ? 'aspect-[3/4]' : 'aspect-[4/3]';
              const formatLabel = isPortrait ? 'Portrait 3:4' : 'Landscape 4:3';
              const tone = PLACEHOLDER_TONES[(idx + 1) % PLACEHOLDER_TONES.length];
              const staggerClass = idx % 2 === 1 ? 'md:mt-14' : '';

              return (
                <article key={project.id} className={`group ${staggerClass}`}>
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.slug)}
                    className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315EFB] rounded-[20px]"
                  >
                    <div className="rounded-[20px] overflow-hidden border border-[#E5E8EB] bg-[#F5F7FA]">
                      <GraphicPlaceholderFrame
                        src={project.coverImage}
                        alt={`${project.title} — ${project.graphicCategory}`}
                        indexLabel={`0${idx + 2} / Editorial Plate`}
                        categoryLabel={project.graphicCategory ?? project.category}
                        formatLabel={formatLabel}
                        specimenHeading={project.title}
                        tone={tone}
                        className={`${aspectClass} w-full`}
                        imgClassName="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="mt-5 flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-[13px] text-[#6B7684]">
                          <span className="font-medium text-[#191F28]">
                            {project.graphicCategory}
                          </span>
                          <span className="mx-2" aria-hidden="true">·</span>
                          <span>
                            {project.workScope ?? 'Self-Initiated Concept Project'}
                          </span>
                        </p>
                        <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#191F28] group-hover:text-[#315EFB] transition-colors duration-200">
                          {project.title}
                        </h3>
                      </div>
                      <ArrowUpRight
                        className="w-5 h-5 text-[#6B7684] group-hover:text-[#315EFB] shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
