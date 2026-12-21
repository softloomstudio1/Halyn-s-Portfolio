import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { ProjectCategory, ProjectItem } from '../types/portfolio.ts';
import { WorkCoverFrame, type WorkCoverVariant } from './WorkCoverFrame.tsx';

interface WorkViewProps {
  projects: ProjectItem[];
  lang: 'en' | 'ko';
  initialCategory?: 'All' | ProjectCategory;
  onOpenProject: (slug: string) => void;
  onBack?: () => void;
}

const FEATURED_WORK_SLUGS = [
  'beauty-skincare',
  'health-wellness',
  'food-beverage',
  'sports-lifestyle',
] as const;

const VARIANT_BY_SLUG: Record<string, WorkCoverVariant> = {
  'beauty-skincare': 'beauty',
  'health-wellness': 'wellness',
  'food-beverage': 'food',
  'sports-lifestyle': 'sports',
};

export function WorkView({
  projects,
  onOpenProject,
  onBack,
}: WorkViewProps) {
  const projectBySlug = new Map(projects.map((project) => [project.slug, project]));
  const workProjects = FEATURED_WORK_SLUGS
    .map((slug) => projectBySlug.get(slug))
    .filter((project): project is ProjectItem => Boolean(project));

  return (
    <section className="page-enter max-w-[1280px] mx-auto px-6 md:px-10 pt-10 pb-20 md:pt-14 md:pb-28 bg-[#FFFFFF]">
      {onBack && (
        <div className="mb-8">
          <button
            type="button"
            onClick={onBack}
            className="group inline-flex items-center gap-2 py-2 text-[14px] font-medium text-[#6B7684] hover:text-[#191F28] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315EFB]"
          >
            <ArrowLeft
              className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back</span>
          </button>
        </div>
      )}
      {/* Page Header */}
      <header className="max-w-2xl">
        <p className="text-[14px] font-medium text-[#315EFB]">Portfolio</p>
        <h1 className="mt-2.5 font-display text-[36px] md:text-[56px] font-bold leading-[1.08] tracking-[-0.03em] text-[#191F28] text-balance">
          Design with Purpose.
        </h1>
        <p className="mt-4 text-base md:text-[18px] text-[#6B7684] leading-[1.6]">
          Creating meaningful brands and intuitive digital experiences through thoughtful design.
        </p>
      </header>

      {/* Selected Work — 2x2 Desktop / 1-Column Mobile Grid */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
        {workProjects.map((project, index) => {
          const numberLabel =
            project.projectNumber ?? String(index + 1).padStart(2, '0');
          const categoryLabel = project.projectType;
          const scopeLabel = project.shortLabels ?? project.subtitle;
          const variant: WorkCoverVariant =
            VARIANT_BY_SLUG[project.slug] ?? 'beauty';

          return (
            <article key={project.id} className="group">
              <button
                type="button"
                onClick={() => onOpenProject(project.slug)}
                className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#315EFB] rounded-[16px]"
              >
                <WorkCoverFrame
                  src={project.coverImage}
                  alt={`${project.title} — ${categoryLabel}`}
                  variant={variant}
                  className="aspect-[16/9] w-full"
                  imgClassName="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                />

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[#6B7684]">
                      <span className="font-mono-tabular font-semibold text-[#315EFB]">
                        {numberLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#4E5968]">
                        {categoryLabel}
                      </span>
                    </div>
                    <h2 className="font-display text-[22px] md:text-[26px] font-semibold tracking-[-0.02em] text-[#191F28] group-hover:text-[#315EFB] transition-colors duration-200">
                      {project.title}
                    </h2>
                    <p className="text-[13px] text-[#6B7684] leading-[1.5]">
                      {scopeLabel}
                    </p>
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
    </section>
  );
}
