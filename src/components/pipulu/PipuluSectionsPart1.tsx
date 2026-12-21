import {
  PipuluPlaceholderSlot,
  PipuluSectionBand,
  PipuluSectionHeader,
} from './PipuluSectionPrimitives.tsx';
import { PipuluStoriesCarousel } from './PipuluStoriesCarousel.tsx';
import { PipuluCherryIntro } from './PipuluCherryIntro.tsx';
import { ResponsiveImage } from '../ResponsiveImage.tsx';
import { ZoomablePlate, type LightboxImageInfo } from '../ImageLightbox.tsx';

interface PipuluSectionInspectProps {
  onInspect?: (info: LightboxImageInfo) => void;
}

export interface PipuluLightboxAsset {
  id: string;
  src: string;
  title: string;
  category: string;
  description: string;
}

export const PIPULU_HERO_ASSET: PipuluLightboxAsset = {
  id: 'pipulu-hero-campaign',
  src: '/assets/aistudio/Playful_Pipulu_Lip_Tint_Close-Up_31df378f.png',
  title: 'pipulu — JUICY LITTLE REBEL',
  category: '01 · Hero Campaign',
  description:
    'Full-width campaign hero banner for pipulu featuring JUICY POP Lip Tint — 01 Cherry Trouble.',
};

export const PIPULU_OVERVIEW_SECTION_ASSET: PipuluLightboxAsset = {
  id: 'pipulu-overview-section',
  src: '/assets/aistudio/PIPULU_02_Project_Overview_Revised_f24bba74.png',
  title: '01 / BRANDING & PACKAGING — pipulu',
  category: '01 / Branding & Packaging',
  description:
    'PIPULU Branding & Packaging Project Overview featuring JUICY POP Lip Tint product art direction.',
};

export const PIPULU_CONCEPT_SECTION_ASSET: PipuluLightboxAsset = {
  id: 'pipulu-concept-section',
  src: '/assets/aistudio/Perfectly_Imperfect_Retro_Collage_2795eecc.png',
  title: 'Brand Concept & Philosophy — Perfectly Imperfect.',
  category: 'Brand Concept & Philosophy',
  description:
    'Retro collage graphic board featuring the pipulu philosophy: Perfectly Imperfect. Beauty without rules.',
};

export const PIPULU_LOGO_IDENTITY_ASSET: PipuluLightboxAsset = {
  id: 'pipulu-logo-identity',
  src: '/assets/aistudio/PIPULU_04_Logo_Visual_Identity_1920x1080_bd82bc34.png?v=20261218b',
  title: '02 / LOGO & VISUAL IDENTITY — pipulu',
  category: '02 / Logo & Visual Identity',
  description:
    'Wordmark construction grid highlighting circular forms, soft curves, and rounded terminals.',
};

export const PIPULU_COLOR_TYPOGRAPHY_GUIDE_ASSET: PipuluLightboxAsset = {
  id: 'pipulu-color-typography-guide',
  src: '/assets/aistudio/PIPULU_Colour_and_Typography_Guide_clean.png?v=20261218b',
  title: '03 / COLOUR & TYPOGRAPHY',
  category: '03 / Colour & Typography',
  description:
    'Unified PIPULU colour system and typography specification featuring Fredoka Bold 700 and Pretendard.',
};

export const PIPULU_PRODUCT_DESIGN_BOARD_ASSET: PipuluLightboxAsset = {
  id: 'pipulu-product-design-board',
  src: '/assets/aistudio/Juicy_Pop_Lip_Tint_Lineup_clean.png?v=20261218b',
  title: '04 / PRODUCT DESIGN — JUICY POP LIP TINT',
  category: '04 / Product Design',
  description:
    'JUICY POP LIP TINT product design board showing Color Line-Up, Keyring Detail, and Texture & Finish across Orange Crush, Cherry Trouble, and Peach Please.',
};

export const PIPULU_PACKAGING_DESIGN_BOARD_ASSET: PipuluLightboxAsset = {
  id: 'pipulu-packaging-design-board',
  src: '/assets/aistudio/Juicy_Pop_Lip_Tint_Packaging_Board_clean.png?v=20261218b',
  title: '05 / PACKAGING DESIGN — JUICY POP LIP TINT',
  category: '05 / Packaging Design',
  description:
    'JUICY POP LIP TINT windowed carton packaging lineup and flat package die-line specification.',
};

export const PIPULU_CAMPAIGN_POSTERS_BOARD_ASSET: PipuluLightboxAsset = {
  id: 'pipulu-campaign-posters-board',
  src: '/assets/aistudio/Pipulu_Juicy_Little_Rebel_Campaign_c80422d7.png?v=20261218b',
  title: '06 / CAMPAIGN POSTERS — JUICY LITTLE REBEL',
  category: '06 / Campaign Posters',
  description:
    'Editorial campaign poster triptych featuring JUICY POP Cherry Lip Tint product still life, JUICY LITTLE REBEL model portrait, and lifestyle flatlay.',
};

export const PIPULU_POSTER_WALL_ASSET: PipuluLightboxAsset = {
  id: 'pipulu-poster-wall',
  src: '/assets/aistudio/Pipulu_Juicy_Pop_Poster_Wall_4293afde.png',
  title: '06 / Outdoor Campaign Poster Wall',
  category: '06 / Campaign Posters',
  description:
    'Outdoor framed poster wall installation showcasing the three JUICY LITTLE REBEL campaign posters in sunlit architectural stonework.',
};

export const PIPULU_SOCIAL_GRID_ASSET: PipuluLightboxAsset = {
  id: 'pipulu-social-grid',
  src: '/assets/aistudio/PIPULU_Instagram_Feed_Final_ee3abb5a.png',
  title: '07 / Social Media — @pipulu.beauty',
  category: 'Social Media',
  description:
    'Nine-card Instagram feed grid featuring Orange Crush, Take It Anywhere, Beauty Without Rules, Juicy By Nature, and Peach Please campaigns.',
};

export const PIPULU_GIFT_SET_ASSET: PipuluLightboxAsset = {
  id: 'pipulu-gift-set',
  src: '/assets/aistudio/Pipulu_Glossy_Lip_Balm_Gift_Set_ab0d91c4.png',
  title: '10 · PR Gift Box & Sticker Kit',
  category: '10 · Brand Applications',
  description:
    'PIPULU PR unboxing box featuring all three JUICY POP lip tints with fruit charms, message card, and die-cut stickers.',
};

export const PIPULU_CLOSING_BANNER_ASSET: PipuluLightboxAsset = {
  id: 'pipulu-closing-banner',
  src: '/assets/aistudio/Pipulu_Beauty_Without_Rules_70460344.png',
  title: 'pipulu — Beauty without rules',
  category: 'Closing',
  description:
    'Full-width closing brand banner featuring the pipulu wordmark and tagline: Beauty without rules.',
};


/**
 * 01. Hero Campaign — Full-width existing PIPULU campaign banner.
 */
export function Section01HeroCampaign() {
  return (
    <section
      id="section-01-hero-campaign"
      aria-label="01. Hero Campaign"
      className="w-full bg-[#FAF2DF] pt-0 pb-8 sm:pb-12 lg:pb-16"
    >
      <div className="w-full aspect-[1743/902] overflow-hidden bg-[#FAF2DF]">
        <ResponsiveImage
          src={PIPULU_HERO_ASSET.src}
          alt="pipulu JUICY LITTLE REBEL hero campaign banner"
          sizes="100vw"
          priority
          className="w-full h-full object-cover object-center block"
        />
      </div>
    </section>
  );
}

/**
 * 02. Project Overview — Full-width editorial spread directly below the main hero banner.
 */
export function Section02ProjectOverview({ onInspect }: PipuluSectionInspectProps) {
  const image = (
    <ResponsiveImage
      src={PIPULU_OVERVIEW_SECTION_ASSET.src}
      alt="PIPULU Project Overview — 01 / BRANDING & PACKAGING with JUICY POP Lip Tint product art direction"
      sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 64px), calc(100vw - 112px)"
      className="w-full h-auto rounded-[16px] sm:rounded-[24px] block"
    />
  );

  return (
    <section
      id="section-02-project-overview"
      aria-label="02. Project Overview"
      className="w-full bg-[#FAF2DF] pt-2 pb-8 sm:pb-12 lg:pb-16"
    >
      <div className="max-w-[1920px] mx-auto px-4 min-[360px]:px-5 sm:px-8 lg:px-14">
        {onInspect ? (
          <ZoomablePlate
            src={PIPULU_OVERVIEW_SECTION_ASSET.src}
            alt="PIPULU Project Overview — 01 / BRANDING & PACKAGING with JUICY POP Lip Tint product art direction"
            onInspect={onInspect}
            className="w-full rounded-[16px] sm:rounded-[24px] overflow-hidden bg-[#FAF2DF]"
          >
            {image}
          </ZoomablePlate>
        ) : (
          <div className="w-full rounded-[16px] sm:rounded-[24px] overflow-hidden bg-[#FAF2DF]">
            {image}
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * 03. Brand Concept & Philosophy — Full-width Perfectly Imperfect retro collage board.
 */
export function Section03BrandConcept({ onInspect }: PipuluSectionInspectProps) {
  const image = (
    <ResponsiveImage
      src={PIPULU_CONCEPT_SECTION_ASSET.src}
      alt="pipulu — Perfectly Imperfect. Beauty without rules. retro collage board"
      sizes="100vw"
      className="w-full h-auto block"
    />
  );

  return (
    <section
      id="section-03-brand-concept"
      aria-label="03. Brand Concept & Philosophy"
      className="w-full bg-[#FAF2DF] pt-2 pb-8 sm:pb-12 lg:pb-16"
    >
      {onInspect ? (
        <ZoomablePlate
          src={PIPULU_CONCEPT_SECTION_ASSET.src}
          alt="pipulu — Perfectly Imperfect. Beauty without rules. retro collage board"
          onInspect={onInspect}
          className="w-full overflow-hidden bg-[#E92B37]"
        >
          {image}
        </ZoomablePlate>
      ) : (
        <div className="w-full overflow-hidden bg-[#E92B37]">{image}</div>
      )}
    </section>
  );
}

/**
 * 02 / Logo & Visual Identity — Full-width 1920x1080 logo construction board.
 */
export function Section04LogoIdentity({ onInspect }: PipuluSectionInspectProps) {
  const image = (
    <ResponsiveImage
      src={PIPULU_LOGO_IDENTITY_ASSET.src}
      alt="PIPULU 02 / Logo & Visual Identity — Circular Forms, Soft Curves, Rounded Terminals"
      sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 64px), calc(100vw - 112px)"
      className="w-full h-auto rounded-[16px] sm:rounded-[24px] block"
    />
  );

  return (
    <section
      id="section-04-logo-identity"
      aria-label="02 / Logo & Visual Identity"
      className="w-full bg-[#FAF2DF] pt-2 pb-8 sm:pb-12 lg:pb-16"
    >
      <div className="max-w-[1920px] mx-auto px-4 min-[360px]:px-5 sm:px-8 lg:px-14">
        {onInspect ? (
          <ZoomablePlate
            src={PIPULU_LOGO_IDENTITY_ASSET.src}
            alt="PIPULU 02 / Logo & Visual Identity — Circular Forms, Soft Curves, Rounded Terminals"
            onInspect={onInspect}
            className="w-full rounded-[16px] sm:rounded-[24px] overflow-hidden bg-[#FAF2DF]"
          >
            {image}
          </ZoomablePlate>
        ) : (
          <div className="w-full rounded-[16px] sm:rounded-[24px] overflow-hidden bg-[#FAF2DF]">
            {image}
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * 03 / Colour & Typography — Single 16:9 Colour & Typography Guide board followed by Product, Packaging, and Campaign boards.
 */
export function Section05ColorTypography({ onInspect }: PipuluSectionInspectProps) {
  const boardSizes =
    '(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 64px), calc(100vw - 112px)';

  const renderBoard = (src: string, alt: string, rounded = false) => {
    const img = (
      <ResponsiveImage
        src={src}
        alt={alt}
        sizes={boardSizes}
        className={`w-full h-auto block ${rounded ? 'rounded-[16px] sm:rounded-[24px]' : ''}`}
      />
    );
    const wrapClass = `w-full overflow-hidden ${rounded ? 'rounded-[16px] sm:rounded-[24px] bg-[#FAF2DF]' : ''}`;
    return onInspect ? (
      <ZoomablePlate src={src} alt={alt} onInspect={onInspect} className={wrapClass}>
        {img}
      </ZoomablePlate>
    ) : (
      <div className={wrapClass}>{img}</div>
    );
  };

  return (
    <section
      id="section-05-color-typography"
      aria-label="03 / Colour & Typography"
      className="w-full bg-[#FAF2DF] pt-2 pb-0"
    >
      <div className="max-w-[1920px] mx-auto px-4 min-[360px]:px-5 sm:px-8 lg:px-14 space-y-8 sm:space-y-12 lg:space-y-16">
        {renderBoard(
          PIPULU_COLOR_TYPOGRAPHY_GUIDE_ASSET.src,
          'PIPULU 03 / Colour & Typography Guide — Colour System and Fredoka / Pretendard Type System'
        )}
      </div>

      {/* Compact 3D Cherry-to-Product Brand Motion Interlude */}
      <PipuluCherryIntro />

      <div className="max-w-[1920px] mx-auto px-4 min-[360px]:px-5 sm:px-8 lg:px-14 space-y-8 sm:space-y-12 lg:space-y-16">
        {renderBoard(
          PIPULU_PRODUCT_DESIGN_BOARD_ASSET.src,
          'PIPULU 04 / Product Design — JUICY POP LIP TINT Color Line-Up, Keyring Detail, and Texture & Finish'
        )}

        {renderBoard(
          PIPULU_PACKAGING_DESIGN_BOARD_ASSET.src,
          'PIPULU 05 / Packaging Design — JUICY POP LIP TINT Carton Boxes and Flat Die-Line'
        )}

        {renderBoard(
          PIPULU_CAMPAIGN_POSTERS_BOARD_ASSET.src,
          'PIPULU 06 / Campaign Posters — JUICY LITTLE REBEL editorial triptych',
          true
        )}
      </div>

      {/* Full-bleed Outdoor Campaign Poster Wall spanning 100% viewport width */}
      <div className="w-full overflow-hidden bg-[#FAF2DF] my-8 sm:my-12 lg:my-16">
        <ResponsiveImage
          src={PIPULU_POSTER_WALL_ASSET.src}
          alt="PIPULU Outdoor Campaign Poster Wall — Framed Triptych Installation"
          sizes="100vw"
          className="w-full h-auto block"
        />
      </div>

      {/* 9-Card Social Media Feed Grid */}
      <div className="max-w-[1920px] mx-auto px-4 min-[360px]:px-5 sm:px-8 lg:px-14 mb-8 sm:mb-12 lg:mb-16">
        {onInspect ? (
          <ZoomablePlate
            src={PIPULU_SOCIAL_GRID_ASSET.src}
            alt="PIPULU Social Media Feed — @pipulu.beauty nine-card Instagram grid"
            onInspect={onInspect}
            className="w-full max-w-[971px] mx-auto rounded-[16px] sm:rounded-[24px] overflow-hidden bg-[#FCF3E8]"
          >
            <ResponsiveImage
              src={PIPULU_SOCIAL_GRID_ASSET.src}
              alt="PIPULU Social Media Feed — @pipulu.beauty nine-card Instagram grid"
              width={971}
              height={1619}
              sizes="(max-width: 1024px) calc(100vw - 32px), 971px"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
        ) : (
          <div className="w-full max-w-[971px] mx-auto rounded-[16px] sm:rounded-[24px] overflow-hidden bg-[#FCF3E8]">
            <ResponsiveImage
              src={PIPULU_SOCIAL_GRID_ASSET.src}
              alt="PIPULU Social Media Feed — @pipulu.beauty nine-card Instagram grid"
              width={971}
              height={1619}
              sizes="(max-width: 1024px) calc(100vw - 32px), 971px"
              className="w-full h-auto block"
            />
          </div>
        )}
      </div>

      {/* Instagram Stories Coverflow Carousel */}
      <div className="mb-8 sm:mb-12 lg:mb-16">
        <PipuluStoriesCarousel />
      </div>

      <div className="w-full overflow-hidden bg-[#FAF2DF]">
        <ResponsiveImage
          src={PIPULU_GIFT_SET_ASSET.src}
          alt="PIPULU PR Gift Box Set — Three Lip Tints, Message Card, and Die-Cut Stickers"
          width={1671}
          height={941}
          sizes="100vw"
          className="w-full h-auto block"
        />
      </div>
    </section>
  );
}

/**
 * Full-bleed closing banner spanning 100% of the screen width directly after the PR Gift Box image.
 */
export function SectionClosingBanner() {
  return (
    <section
      id="section-closing-banner"
      aria-label="pipulu — Beauty without rules"
      className="w-full bg-[#AA0315]"
    >
      <div className="w-full overflow-hidden bg-[#AA0315]">
        <ResponsiveImage
          src={PIPULU_CLOSING_BANNER_ASSET.src}
          alt="pipulu — Beauty without rules"
          sizes="100vw"
          className="w-full h-auto block"
        />
      </div>
    </section>
  );
}

/**
 * 06. Graphic Language — Butter Cream (#FAF2DF) modular placeholder grid.
 */
export function Section06GraphicLanguage() {
  return (
    <PipuluSectionBand id="section-06-graphic-language" tone="butter">
      <PipuluSectionHeader
        id="section-06-graphic-language"
        index="06 · Graphic Language"
        title="Patterns, Fruits & Stickers"
        subtitle="Modular graphic system slots prepared for surface patterns, fruit illustrations, brand symbols, and vintage shade sticker elements."
        tone="butter"
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
        <div className="md:col-span-7">
          <PipuluPlaceholderSlot
            label="Graphic Patterns & Repeating Surface Motifs"
            spec="Placeholder · 16:10 Pattern Artwork"
            className="aspect-[16/10]"
            surface="neutral"
          />
        </div>
        <div className="md:col-span-5">
          <PipuluPlaceholderSlot
            label="Vintage Fruit Illustrations"
            spec="Placeholder · Cherry & Juicy Fruit Marks"
            className="aspect-[16/10] md:aspect-auto md:h-full"
            surface="neutral"
          />
        </div>
        <div className="md:col-span-5">
          <PipuluPlaceholderSlot
            label="Brand Symbols & Tactile Icons"
            spec="Placeholder · 4:3 Iconography Set"
            className="aspect-[4/3]"
            surface="neutral"
          />
        </div>
        <div className="md:col-span-7">
          <PipuluPlaceholderSlot
            label="Shade Stickers & Collectible Label Elements"
            spec="Placeholder · Die-Cut Sticker Sheet"
            className="aspect-[4/3] md:aspect-auto md:h-full"
            surface="neutral"
          />
        </div>
      </div>
    </PipuluSectionBand>
  );
}
