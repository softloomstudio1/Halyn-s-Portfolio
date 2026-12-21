import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio.ts';
import type { PipuluLightboxAsset } from './PipuluSectionsPart1.tsx';
import {
  PipuluPlaceholderSlot,
  PipuluSectionBand,
  PipuluSectionHeader,
} from './PipuluSectionPrimitives.tsx';

export const PIPULU_SIGNATURE_PRODUCT_ASSET: PipuluLightboxAsset = {
  id: 'pipulu-signature-product',
  src: '/src/assets/images/pipulu_lip_tint_1797342091432.jpg',
  title: 'JUICY POP Lip Tint — 01 Cherry Trouble',
  category: '07 · Signature Product Design',
  description:
    'Master product silhouette reference: short, chunky wavy translucent cherry-red bottle, glossy spherical bubblegum-pink cap, vertical lowercase "pipulu" logo, small cherry icon, and silver chain with double-cherry charm.',
};

export const PIPULU_CAMPAIGN_ASSETS: PipuluLightboxAsset[] = [
  {
    id: 'pipulu-campaign-portrait',
    src: '/src/assets/images/pipulu_campaign_hero_1797342501595.jpg',
    title: 'JUICY LITTLE REBEL — Editorial Portrait',
    category: '10 · Campaign & Art Direction',
    description:
      'Editorial campaign portrait celebrating unfiltered skin texture, braided orange pigtails, and glossy cherry-coral lips.',
  },
  {
    id: 'pipulu-campaign-lips',
    src: '/src/assets/images/pipulu_campaign_lips_1797342501747.jpg',
    title: '01 Cherry Trouble — Beauty Close-Up',
    category: '10 · Campaign & Art Direction',
    description:
      'Macro beauty shot focusing on natural freckles, glossy cherry-coral lip finish, and minimal retouching.',
  },
  {
    id: 'pipulu-campaign-social',
    src: '/src/assets/images/pipulu_social_editorial_1797342505147.jpg',
    title: 'Retro Pop Editorial Frame',
    category: '10 · Campaign & Art Direction',
    description:
      'Square campaign composition crafted for contemporary fashion magazine features and social storytelling.',
  },
];

interface SectionWithLightboxProps {
  onOpenAsset: (assetId: string) => void;
}

/**
 * 07. Signature Product Design — Bubblegum Pink (#F49BC1) band.
 */
export function Section07SignatureProduct({ onOpenAsset }: SectionWithLightboxProps) {
  return (
    <PipuluSectionBand id="section-07-signature-product" tone="pink">
      <PipuluSectionHeader
        id="section-07-signature-product"
        index="07 · Signature Product Design"
        title="JUICY POP Lip Tint"
        subtitle="Master industrial design featuring the short, chunky wavy translucent cherry-red bottle, glossy spherical bubblegum-pink cap, vertical lowercase pipulu wordmark, cherry icon, and silver-chained double-cherry charm."
        tone="pink"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Primary Product Photograph */}
        <div className="lg:col-span-7">
          <button
            type="button"
            onClick={() => onOpenAsset(PIPULU_SIGNATURE_PRODUCT_ASSET.id)}
            className="group block w-full aspect-[4/5] overflow-hidden bg-[#FAF2DF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#242020]"
            aria-label="Inspect JUICY POP Lip Tint product photograph"
          >
            <img
              src={PIPULU_SIGNATURE_PRODUCT_ASSET.src}
              alt="PIPULU JUICY POP Lip Tint — 01 Cherry Trouble sculptural bottle"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.015]"
            />
          </button>
        </div>

        {/* Stacked Product Detail Slots */}
        <div className="lg:col-span-5 grid grid-cols-1 gap-6 lg:gap-8">
          <PipuluPlaceholderSlot
            label="Glossy Spherical Cap & Short Wavy Bottle"
            spec="Placeholder · 4:3 Master Silhouette & Proportions"
            className="aspect-[4/3] lg:aspect-auto lg:h-full"
            surface="cream"
          />
          <PipuluPlaceholderSlot
            label="Silver Chain & Double-Cherry Charm"
            spec="Placeholder · 4:3 Charm & Attachment Hardware"
            className="aspect-[4/3] lg:aspect-auto lg:h-full"
            surface="cream"
          />
        </div>

        {/* Secondary Detail Row */}
        <div className="lg:col-span-6">
          <PipuluPlaceholderSlot
            label="Vertical Lowercase “pipulu” Wordmark"
            spec="Placeholder · 16:10 Translucent Cherry-Red Body Graphic"
            className="aspect-[16/10]"
            surface="cream"
          />
        </div>
        <div className="lg:col-span-6">
          <PipuluPlaceholderSlot
            label="Small Cherry Bottle Icon Detail"
            spec="Placeholder · 16:10 Graphic Placement Spec"
            className="aspect-[16/10]"
            surface="cream"
          />
        </div>
      </div>
    </PipuluSectionBand>
  );
}

/**
 * 08. Packaging Design — Butter Cream (#FAF2DF) band.
 */
export function Section08PackagingDesign() {
  return (
    <PipuluSectionBand id="section-08-packaging-design" tone="butter">
      <PipuluSectionHeader
        id="section-08-packaging-design"
        index="08 · Packaging Design"
        title="Cartons, Dielines & Materials"
        subtitle="Structural layout prepared for outer box mockups, flat packaging artwork, technical dielines, and paper stock finishes."
        tone="butter"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        <div className="lg:col-span-8">
          <PipuluPlaceholderSlot
            label="Outer Carton Packaging Mockup"
            spec="Placeholder · 16:10 Retail Box Presentation"
            className="aspect-[16/10]"
            surface="neutral"
          />
        </div>
        <div className="lg:col-span-4">
          <PipuluPlaceholderSlot
            label="Material & Print Finish Details"
            spec="Placeholder · Tactile Paper Stock & Spot Gloss"
            className="aspect-[4/5] lg:aspect-auto lg:h-full"
            surface="neutral"
          />
        </div>
        <div className="lg:col-span-6">
          <PipuluPlaceholderSlot
            label="Flat Carton Artwork"
            spec="Placeholder · 16:10 Unfolded Graphic Layout"
            className="aspect-[16/10]"
            surface="neutral"
          />
        </div>
        <div className="lg:col-span-6">
          <PipuluPlaceholderSlot
            label="Structural Packaging Dieline"
            spec="Placeholder · 16:10 Cut, Crease & Bleed Technical Spec"
            className="aspect-[16/10]"
            surface="neutral"
          />
        </div>
      </div>
    </PipuluSectionBand>
  );
}

/**
 * 09. Product Collection — Butter Cream (#FAF2DF) band with top hairline separation.
 */
export function Section09ProductCollection() {
  const collectionSlots = [
    { label: '01 · Cherry Trouble', spec: 'Signature Shade Slot · 3:4' },
    { label: '02 · Shade Variation Slot', spec: 'Individual SKU Slot · 3:4' },
    { label: '03 · Shade Variation Slot', spec: 'Individual SKU Slot · 3:4' },
    { label: '04 · Shade Variation Slot', spec: 'Individual SKU Slot · 3:4' },
  ];

  return (
    <PipuluSectionBand
      id="section-09-product-collection"
      tone="butter"
      className="border-t border-[#D5BEB2]"
    >
      <PipuluSectionHeader
        id="section-09-product-collection"
        index="09 · Product Collection"
        title="Shade Lineup & Variations"
        subtitle="Full-width collection presentation followed by individual shade variation frames across the JUICY POP range."
        tone="butter"
      />

      <div className="space-y-6 lg:space-y-8">
        <PipuluPlaceholderSlot
          label="Full-Width Product Collection Lineup"
          spec="Placeholder · 21:9 Group Lineup Photography"
          className="aspect-[16/9] lg:aspect-[21/9]"
          surface="neutral"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {collectionSlots.map((slot, idx) => (
            <div key={idx} className="space-y-3">
              <PipuluPlaceholderSlot
                label={slot.label}
                spec={slot.spec}
                className="aspect-[3/4]"
                surface="neutral"
              />
              <p className="font-pipulu-sans font-semibold text-[14px] text-[#242020]">
                {slot.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </PipuluSectionBand>
  );
}

/**
 * 10. Campaign & Art Direction — Cherry Red (#E92B37) editorial band.
 */
export function Section10CampaignArtDirection({ onOpenAsset }: SectionWithLightboxProps) {
  const [portraitAsset, lipsAsset, socialAsset] = PIPULU_CAMPAIGN_ASSETS;

  return (
    <PipuluSectionBand id="section-10-campaign-art-direction" tone="cherry">
      <PipuluSectionHeader
        id="section-10-campaign-art-direction"
        index="10 · Campaign & Art Direction"
        title="JUICY LITTLE REBEL"
        subtitle="Unfiltered editorial beauty photography paired with flexible lookbook frames for full campaign storytelling."
        tone="cherry"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Large Editorial Campaign Portrait */}
        <div className="lg:col-span-5">
          <button
            type="button"
            onClick={() => onOpenAsset(portraitAsset.id)}
            className="group block w-full aspect-[3/4] overflow-hidden bg-[#FAF2DF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF2DF]"
            aria-label={`Inspect ${portraitAsset.title}`}
          >
            <img
              src={portraitAsset.src}
              alt={portraitAsset.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
            />
          </button>
        </div>

        {/* Wide Beauty Close-Up */}
        <div className="lg:col-span-7 flex flex-col gap-6 lg:gap-8">
          <button
            type="button"
            onClick={() => onOpenAsset(lipsAsset.id)}
            className="group block w-full aspect-[4/3] lg:aspect-auto lg:flex-1 overflow-hidden bg-[#FAF2DF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF2DF]"
            aria-label={`Inspect ${lipsAsset.title}`}
          >
            <img
              src={lipsAsset.src}
              alt={lipsAsset.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[center_25%] transition-transform duration-500 ease-out group-hover:scale-[1.015]"
            />
          </button>
        </div>

        {/* Lower Editorial Trio: Approved Square Portrait + Editorial Placeholders */}
        <div className="lg:col-span-4">
          <button
            type="button"
            onClick={() => onOpenAsset(socialAsset.id)}
            className="group block w-full aspect-square overflow-hidden bg-[#FAF2DF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF2DF]"
            aria-label={`Inspect ${socialAsset.title}`}
          >
            <img
              src={socialAsset.src}
              alt={socialAsset.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[center_25%] transition-transform duration-500 ease-out group-hover:scale-[1.015]"
            />
          </button>
        </div>

        <div className="lg:col-span-4">
          <PipuluPlaceholderSlot
            label="Editorial Lookbook Frame 01"
            spec="Placeholder · 1:1 Studio Beauty Shot"
            className="aspect-square"
            surface="cream"
          />
        </div>

        <div className="lg:col-span-4">
          <PipuluPlaceholderSlot
            label="Editorial Lookbook Frame 02"
            spec="Placeholder · 1:1 Campaign Styling Shot"
            className="aspect-square"
            surface="cream"
          />
        </div>
      </div>
    </PipuluSectionBand>
  );
}

/**
 * 11. Brand Applications — Bubblegum Pink (#F49BC1) modular grid.
 */
export function Section11BrandApplications() {
  return (
    <PipuluSectionBand id="section-11-brand-applications" tone="pink">
      <PipuluSectionHeader
        id="section-11-brand-applications"
        index="11 · Brand Applications"
        title="Rollout & Touchpoints"
        subtitle="Modular portfolio grid organizing campaign posters, social assets, merchandise, retail bags, and PR unboxing experiences."
        tone="pink"
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
        <div className="md:col-span-7">
          <PipuluPlaceholderSlot
            label="Advertising Posters"
            spec="Placeholder · 16:10 OOH & Editorial Print Series"
            className="aspect-[16/10]"
            surface="cream"
          />
        </div>

        <div className="md:col-span-5">
          <PipuluPlaceholderSlot
            label="Social Media Templates"
            spec="Placeholder · Launch Feed & Story Grid"
            className="aspect-[16/10] md:aspect-auto md:h-full"
            surface="cream"
          />
        </div>

        <div className="md:col-span-4">
          <PipuluPlaceholderSlot
            label="Brand Merchandise"
            spec="Placeholder · 4:5 Collectible Accessories & Apparel"
            className="aspect-[4/5]"
            surface="cream"
          />
        </div>

        <div className="md:col-span-4">
          <PipuluPlaceholderSlot
            label="Shopping Bags"
            spec="Placeholder · 4:5 Retail Carrier Bag System"
            className="aspect-[4/5]"
            surface="cream"
          />
        </div>

        <div className="md:col-span-4">
          <PipuluPlaceholderSlot
            label="PR Packaging Box"
            spec="Placeholder · 4:5 Seeding & Unboxing Kit"
            className="aspect-[4/5]"
            surface="cream"
          />
        </div>
      </div>
    </PipuluSectionBand>
  );
}

interface Section12ProjectClosingProps {
  nextProject?: ProjectItem | null;
  nextProjectLabel?: string;
  onOpenProject?: (slug: string) => void;
}

/**
 * 12. Project Closing — Cherry Red (#E92B37) closing statement + Next Project link.
 */
export function Section12ProjectClosing({
  nextProject,
  nextProjectLabel = 'Next Project',
  onOpenProject,
}: Section12ProjectClosingProps) {
  return (
    <PipuluSectionBand id="section-12-project-closing" tone="cherry">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
        <div className="lg:col-span-7">
          <p className="font-pipulu-sans font-semibold text-[13px] tracking-[0.08em] uppercase text-[#FAF2DF]">
            12 · Project Closing
          </p>
          <p className="mt-5 font-pipulu-display font-bold text-[clamp(4rem,10vw,9.5rem)] leading-[0.88] tracking-[-0.02em] text-[#FAF2DF]">
            pipulu
          </p>
          <h2
            id="section-12-project-closing-heading"
            className="mt-4 font-pipulu-display font-bold text-[clamp(1.75rem,3vw,3rem)] leading-[1.1] text-[#FAF2DF]"
          >
            Perfectly Imperfect.
          </h2>
          <p className="mt-4 font-pipulu-sans text-[clamp(0.95rem,1.05vw,1.125rem)] leading-[1.6] text-[#FAF2DF] max-w-xl">
            Branding &amp; Packaging Project 01 — Conceptual Gen Z cosmetics identity built for fearless, tactile self-expression.
          </p>
        </div>

        {nextProject && onOpenProject && (
          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <button
              type="button"
              onClick={() => onOpenProject(nextProject.slug)}
              className="group w-full lg:w-auto text-left lg:text-right border-t lg:border-t-0 lg:border-l border-[#FAF2DF]/35 pt-8 lg:pt-0 lg:pl-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF2DF]"
            >
              <p className="font-pipulu-sans font-semibold text-[13px] tracking-[0.08em] uppercase text-[#FAF2DF]">
                {nextProjectLabel}
              </p>
              <p className="mt-2 font-pipulu-display font-bold text-[clamp(1.75rem,2.6vw,2.75rem)] leading-[1.08] text-[#FAF2DF] inline-flex items-center gap-3 transition-transform duration-200 group-hover:translate-x-1">
                <span>{nextProject.title}</span>
                <ArrowUpRight className="w-7 h-7 shrink-0" aria-hidden="true" />
              </p>
              <p className="mt-2 font-pipulu-sans text-[14px] text-[#FAF2DF]/85">
                {nextProject.subtitle}
              </p>
            </button>
          </div>
        )}
      </div>
    </PipuluSectionBand>
  );
}
