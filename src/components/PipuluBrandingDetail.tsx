import { useState } from 'react';
import {
  Section01HeroCampaign,
  Section02ProjectOverview,
  Section03BrandConcept,
  Section04LogoIdentity,
  Section05ColorTypography,
  SectionClosingBanner,
} from './pipulu/PipuluSectionsPart1.tsx';
import { ImageLightbox, type LightboxImageInfo } from './ImageLightbox.tsx';

export function PipuluBrandingDetail() {
  const [lightboxImage, setLightboxImage] = useState<LightboxImageInfo | null>(null);

  return (
    <div className="w-full">
      {/* 01. Hero Campaign */}
      <Section01HeroCampaign />

      {/* 02. Project Overview */}
      <Section02ProjectOverview onInspect={setLightboxImage} />

      {/* 03. Brand Concept & Philosophy */}
      <Section03BrandConcept onInspect={setLightboxImage} />

      {/* 04. Logo & Visual Identity */}
      <Section04LogoIdentity onInspect={setLightboxImage} />

      {/* 05–10. Brand Boards, Product, Packaging, Campaign Wall & PR Gift Box */}
      <Section05ColorTypography onInspect={setLightboxImage} />

      {/* Full-Width Closing Banner */}
      <SectionClosingBanner />

      <ImageLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}
