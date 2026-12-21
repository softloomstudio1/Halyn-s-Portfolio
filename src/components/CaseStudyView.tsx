import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { COPY, type Language } from '../i18n/translations.ts';
import type { ProjectItem } from '../types/portfolio.ts';
import { MediaFrame } from './MediaFrame.tsx';
import { GraphicPlaceholderFrame } from './GraphicPlaceholderFrame.tsx';
import { WorkCoverFrame, type WorkCoverVariant } from './WorkCoverFrame.tsx';
import { PipuluBrandingDetail } from './PipuluBrandingDetail.tsx';
import { HuiroHeroBanner } from './HuiroHeroBanner.tsx';
import { HuiroTypographyMarquee } from './HuiroTypographyMarquee.tsx';
import { HuiroClosingVisual } from './HuiroClosingVisual.tsx';
import { ShiftHeroBanner } from './ShiftHeroBanner.tsx';
import { ShiftMotionBreak } from './ShiftMotionBreak.tsx';
import { ShiftClosingPlate } from './ShiftClosingPlate.tsx';
import { InnoNutritionHeroBanner } from './InnoNutritionHeroBanner.tsx';
import { InnoProjectOverview } from './InnoProjectOverview.tsx';
import { InnoBrandPhilosophyPlate } from './InnoBrandPhilosophyPlate.tsx';
import { InnoBrandStatementKinetic } from './InnoBrandStatementKinetic.tsx';
import { InnoSocialMediaCarousel } from './InnoSocialMediaCarousel.tsx';
import { InnoClosingPlate } from './InnoClosingPlate.tsx';
import { NexoraHeroBanner } from './NexoraHeroBanner.tsx';
import { NexoraMotionDesign } from './NexoraMotionDesign.tsx';
import { NexoraClosingVisual } from './NexoraClosingVisual.tsx';
import { ResponsiveImage } from './ResponsiveImage.tsx';
import { ImageLightbox, ZoomablePlate, type LightboxImageInfo } from './ImageLightbox.tsx';

const WORK_VARIANT_MAP: Record<string, WorkCoverVariant> = {
  'beauty-skincare': 'beauty',
  'health-wellness': 'wellness',
  'food-beverage': 'food',
  'sports-lifestyle': 'sports',
  'uiux-project-01': 'uiux-01',
  'uiux-project-02': 'uiux-02',
};

interface CaseStudyViewProps {
  project: ProjectItem;
  allProjects: ProjectItem[];
  lang: Language;
  onBackToWork: () => void;
  onOpenProject: (slug: string) => void;
  onContactWithContext?: () => void;
}

export function CaseStudyView({
  project,
  allProjects,
  lang,
  onBackToWork,
  onOpenProject,
}: CaseStudyViewProps) {
  const GALLERY_ORDER_SLUGS = [
    'health-wellness',
    'beauty-skincare',
    'food-beverage',
    'sports-lifestyle',
    'nexora',
  ];
  const projectBySlug = new Map(allProjects.map((p) => [p.slug, p]));
  const orderedGalleryProjects = GALLERY_ORDER_SLUGS
    .map((slug) => projectBySlug.get(slug))
    .filter((p): p is ProjectItem => Boolean(p));

  const galleryIdx = orderedGalleryProjects.findIndex(
    (p) => p.slug === project.slug
  );
  const prevProject =
    galleryIdx > 0 ? orderedGalleryProjects[galleryIdx - 1] : null;
  const nextProject =
    galleryIdx >= 0 && orderedGalleryProjects.length > 1
      ? orderedGalleryProjects[(galleryIdx + 1) % orderedGalleryProjects.length]
      : orderedGalleryProjects[0] ?? null;

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    const raf = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    });
    return () => window.cancelAnimationFrame(raf);
  }, [project.slug]);

  const cs = project.caseStudy;
  const t = COPY[lang].caseStudy;
  const isNexora = project.slug === 'nexora';
  const isPipuluProject = project.slug === 'beauty-skincare';
  const isFoodBeverage = project.slug === 'food-beverage';
  const isInnoNutrition = project.slug === 'health-wellness';
  const isSportsLifestyle = project.slug === 'sports-lifestyle';
  const isGraphicEditorial = Boolean(project.graphicCategory);
  const [lightboxImage, setLightboxImage] = useState<LightboxImageInfo | null>(null);
  const workVariant = WORK_VARIANT_MAP[project.slug];

  return (
    <article
      className={`${isNexora ? '' : 'page-enter '}w-full ${
        isPipuluProject
          ? 'bg-[#FAF2DF]'
          : isSportsLifestyle
          ? 'bg-[#2345F5]'
          : isNexora
          ? 'bg-[#08162E]'
          : 'bg-[#FFFFFF]'
      }`}
    >

      {isPipuluProject ? (
        <PipuluBrandingDetail />
      ) : isFoodBeverage ? (
        <div className="w-full">
          <HuiroHeroBanner />
          <div className="w-full overflow-hidden bg-[#F3EFE6]">
            <ResponsiveImage
              src="/assets/aistudio/Before_the_World_Wakes_38b7c136.png"
              alt="HUIRO — Before the World Wakes: The Story of 曦 (First Light) and 露 (Morning Dew)"
              sizes="100vw"
              className="w-full h-auto block"
            />
          </div>
          <div className="w-full overflow-hidden bg-[#F3EFE6]">
            <ResponsiveImage
              src="/assets/aistudio/From_Nature_to_Form_9e166f48.png"
              alt="HUIRO — The Inspiration: From nature to form (First Light, Morning Dew, Still Water, Natural Rhythm)"
              sizes="100vw"
              className="w-full h-auto block"
            />
          </div>
          <ZoomablePlate
            src="/assets/aistudio/HUIRO_Minimalist_Brand_Identity_Board_f2bb12bd.png"
            alt="HUIRO — The Identity: Symbol Concept, Symbol Grid, and Logo Variations"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#1F2A18]"
          >
            <ResponsiveImage
              src="/assets/aistudio/HUIRO_Minimalist_Brand_Identity_Board_f2bb12bd.png"
              alt="HUIRO — The Identity: Symbol Concept, Symbol Grid, and Logo Variations"
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <ZoomablePlate
            src="/assets/aistudio/HUIRO_04-2_Preview_balanced.png"
            alt="HUIRO — Color & Typography: Color system and Typography system (Cormorant Garamond, Pretendard, Noto Serif KR)"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#F3F0E8]"
          >
            <ResponsiveImage
              src="/assets/aistudio/HUIRO_04-2_Preview_balanced.png"
              alt="HUIRO — Color & Typography: Color system and Typography system (Cormorant Garamond, Pretendard, Noto Serif KR)"
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <div className="w-full overflow-hidden bg-[#F3F0E8]">
            <ResponsiveImage
              src="/assets/aistudio/HUIRO_04-3_Graphic_Language_654f1eda.png"
              alt="HUIRO — Graphic Language & Patterns: The rhythm of nature (Natural Flow, Quiet Ripples, Morning Dew, First Light)"
              sizes="100vw"
              className="w-full h-auto block"
            />
          </div>
          <div className="w-full overflow-hidden bg-[#F3ECE4]">
            <ResponsiveImage
              src="/assets/aistudio/01.HUIRO_05-1_Retail_Collection_5dd8b0d4.png"
              alt="HUIRO — Retail Collection: Hojicha, Matcha, and Sencha tea tins"
              sizes="100vw"
              className="w-full h-auto block"
            />
          </div>
          <ZoomablePlate
            src="/assets/aistudio/02.HUIRO_05-2_Packaging_Design_System_Final_a7c7e4ea.png"
            alt="HUIRO — Packaging Design System: Designed for everyday rituals (Matcha rounded square tin specifications)"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#F3F0E8]"
          >
            <ResponsiveImage
              src="/assets/aistudio/02.HUIRO_05-2_Packaging_Design_System_Final_a7c7e4ea.png"
              alt="HUIRO — Packaging Design System: Designed for everyday rituals (Matcha rounded square tin specifications)"
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <ZoomablePlate
            src="/assets/aistudio/03.HUIRO_05-3_Packaging_Box_Dieline_fb50b712.png"
            alt="HUIRO — Packaging Box & Dieline: Folding carton collection and Matcha tuck-end carton dieline"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#F3F0E8]"
          >
            <ResponsiveImage
              src="/assets/aistudio/03.HUIRO_05-3_Packaging_Box_Dieline_fb50b712.png"
              alt="HUIRO — Packaging Box & Dieline: Folding carton collection and Matcha tuck-end carton dieline"
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <HuiroTypographyMarquee />
          <div className="w-full overflow-hidden bg-[#344538]">
            <ResponsiveImage
              src="/assets/aistudio/04.HUIRO_07_Social_Feed_Final_4a5d8075.png"
              alt="HUIRO — Social Campaign Feed Grid"
              sizes="100vw"
              className="w-full h-auto block"
            />
          </div>
          <div className="w-full overflow-hidden bg-[#344538]">
            <ResponsiveImage
              src="/assets/aistudio/05.HUIRO_Brand_Showcase_4f334108.png"
              alt="HUIRO — Complete Brand & Digital Experience Showcase"
              sizes="100vw"
              className="w-full h-auto block"
            />
          </div>
          <HuiroClosingVisual />
        </div>
      ) : isSportsLifestyle ? (
        <div className="w-full">
          <ShiftHeroBanner />
          <ZoomablePlate
            src="/assets/aistudio/SHIFT_02_Exhibition_Concept_c208f871.png"
            alt="SHIFT — Exhibition Concept: Perception is not fixed (Form, Shift, Reframe)"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#ECEBE6]"
          >
            <ResponsiveImage
              src="/assets/aistudio/SHIFT_02_Exhibition_Concept_c208f871.png"
              alt="SHIFT — Exhibition Concept: Perception is not fixed (Form, Shift, Reframe)"
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <ZoomablePlate
            src="/assets/aistudio/SHIFT_03_Typography_Visual_Identity_a2cab106.png"
            alt="SHIFT — Typography & Visual Identity: Wordmark construction, variations, and Inter Bold/Regular system"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#ECEBE6]"
          >
            <ResponsiveImage
              src="/assets/aistudio/SHIFT_03_Typography_Visual_Identity_a2cab106.png"
              alt="SHIFT — Typography & Visual Identity: Wordmark construction, variations, and Inter Bold/Regular system"
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <ZoomablePlate
            src="/assets/aistudio/SHIFT_04_Modular_Graphic_System_6c722fde.png"
            alt="SHIFT — Modular Graphic System: One rule, many forms (Displace, Repeat, Reverse, Reframe)"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#ECEBE6]"
          >
            <ResponsiveImage
              src="/assets/aistudio/SHIFT_04_Modular_Graphic_System_6c722fde.png"
              alt="SHIFT — Modular Graphic System: One rule, many forms (Displace, Repeat, Reverse, Reframe)"
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <div className="w-full overflow-hidden bg-[#ECEBE6]">
            <ResponsiveImage
              src="/assets/aistudio/SHIFT_05_Exhibition_Poster_Series_5c7bb1ac.png"
              alt="SHIFT — Exhibition Poster Series: Typography, Geometry, and Perspective"
              sizes="100vw"
              className="w-full h-auto block"
            />
          </div>
          <div className="w-full overflow-hidden bg-[#C4C6CA]">
            <ResponsiveImage
              src="/assets/aistudio/SHIFT_06_Editorial_Catalogue_8419833e.png"
              alt="SHIFT — Editorial Catalogue: Front cover, back cover, and opening spread"
              sizes="100vw"
              className="w-full h-auto block"
            />
          </div>
          <div className="w-full overflow-hidden bg-[#E5E0DA]">
            <ResponsiveImage
              src="/assets/aistudio/SHIFT_08-2_Spatial_Installation_abe80a2c.png"
              alt="SHIFT — Spatial installation featuring suspended blue geometric forms in a gallery space"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </div>
          <ShiftMotionBreak />
          <ShiftClosingPlate />
        </div>
      ) : isInnoNutrition ? (
        <div className="w-full bg-[#FFFFFF]">
          <InnoNutritionHeroBanner />
          <div className="w-full overflow-hidden bg-[#B81018]">
            <ResponsiveImage
              src="/assets/aistudio/INNO_NUTRITION_02_Premium_Brand_Introduction_07cec989.png"
              alt="INNO NUTRITION — Product lineup brand introduction"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </div>
          <InnoProjectOverview />
          <InnoBrandPhilosophyPlate />
          <InnoBrandStatementKinetic />
          <div className="w-full overflow-hidden bg-[#F5F2EB]">
            <ResponsiveImage
              src="/assets/aistudio/INNO_02-1_Tactile_Brand_Stationery_Line_Background_6a6cfba2.png"
              alt="INNO NUTRITION — Tactile brand stationery cards"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </div>
          <ZoomablePlate
            src="/assets/aistudio/INNO_02-2_Logo_Construction_Typographic_Macro_5329b67c.png"
            alt="INNO NUTRITION — Logo construction grid and typographic macro"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#F5F2EB]"
          >
            <ResponsiveImage
              src="/assets/aistudio/INNO_02-2_Logo_Construction_Typographic_Macro_5329b67c.png"
              alt="INNO NUTRITION — Logo construction grid and typographic macro"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <ZoomablePlate
            src="/assets/aistudio/INNO_02-3_Color_and_Typography_System_aligned.png"
            alt="INNO NUTRITION — Typography and color system"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#F5F2EB]"
          >
            <ResponsiveImage
              src="/assets/aistudio/INNO_02-3_Color_and_Typography_System_aligned.png"
              alt="INNO NUTRITION — Typography and color system"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <div className="w-full overflow-hidden bg-[#F5F2EB]">
            <ResponsiveImage
              src="/assets/aistudio/Inno_Nutrition__Material_to_Graphic_System_6e99c470.png"
              alt="INNO NUTRITION — Material, Geometry, and Graphic System"
              width={1672}
              height={941}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </div>
          <div className="w-full overflow-hidden bg-[#F5F2EB]">
            <ResponsiveImage
              src="/assets/aistudio/INNO_03-1_Signature_Product_Visual_Revised_0af8b690.png"
              alt="INNO NUTRITION — Signature product visual lineup"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </div>
          <ZoomablePlate
            src="/assets/aistudio/INNO_11_Packaging_Design_System_clean_header.png"
            alt="INNO NUTRITION — Packaging Design System: L-Citrulline wrap-around label"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#F5F2EB]"
          >
            <ResponsiveImage
              src="/assets/aistudio/INNO_11_Packaging_Design_System_clean_header.png"
              alt="INNO NUTRITION — Packaging Design System: L-Citrulline wrap-around label"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
            <h3 className="inno-section-title pointer-events-none select-none absolute left-[3.333%] top-[1.8%] sm:top-[3.9%]">
              Packaging Design System
            </h3>
          </ZoomablePlate>
          <ZoomablePlate
            src="/assets/aistudio/INNO_03-3_Modular_Product_Architecture_clean_header.png"
            alt="INNO NUTRITION — Product Line Architecture"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#F3EFE8]"
          >
            <ResponsiveImage
              src="/assets/aistudio/INNO_03-3_Modular_Product_Architecture_clean_header.png"
              alt="INNO NUTRITION — Product Line Architecture"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
            <h3 className="inno-section-title pointer-events-none select-none absolute left-[2.604%] top-[6.2%]">
              Product Line Architecture
            </h3>
          </ZoomablePlate>
          <div className="w-full overflow-hidden bg-[#EAE0D5]">
            <ResponsiveImage
              src="/assets/aistudio/INNO_13_Form_and_Origin_40bc4bb4.png"
              alt="INNO NUTRITION — Form & Origin: French Maritime Pine Bark"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </div>
          <ZoomablePlate
            src="/assets/aistudio/INNO_15_Digital_Brand_Experience_a33fa7c4.png"
            alt="INNO NUTRITION — Digital Brand Experience desktop and mobile"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#F5F2EB]"
          >
            <ResponsiveImage
              src="/assets/aistudio/INNO_15_Digital_Brand_Experience_a33fa7c4.png"
              alt="INNO NUTRITION — Digital Brand Experience desktop and mobile"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <InnoSocialMediaCarousel />
          <InnoClosingPlate />
        </div>
      ) : isNexora ? (
        <div className="w-full bg-[#08162E]">
          <NexoraHeroBanner />
          <ZoomablePlate
            src="/assets/aistudio/NEXORA_02_Project_Overview_5b1ae2bc.png"
            alt="NEXORA — Project Overview: One place for your financial life"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#F5F7FA]"
          >
            <ResponsiveImage
              src="/assets/aistudio/NEXORA_02_Project_Overview_5b1ae2bc.png"
              alt="NEXORA — Project Overview: One place for your financial life"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <div className="w-full overflow-hidden bg-[#E6F0FF]">
            <ResponsiveImage
              src="/assets/aistudio/NEXORA_01-1_Logo_Home_Dashboard_Revised_984e1682.png"
              alt="NEXORA — Home, at a glance: Unified view of everyday banking and investments"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </div>
          <div className="w-full overflow-hidden bg-[#0E1A2B]">
            <ResponsiveImage
              src="/assets/aistudio/NEXORA_01-2_Investment_Portfolio_Revised_7f83e3b2.png"
              alt="NEXORA — Invest with clarity: Portfolio allocation and ETF holdings overview"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </div>
          <ZoomablePlate
            src="/assets/aistudio/NEXORA_03_Problem_Opportunity_2e3789cd.png"
            alt="NEXORA — Problem & Opportunity: Money is connected. Why isn't the experience?"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#0E1A2B]"
          >
            <ResponsiveImage
              src="/assets/aistudio/NEXORA_03_Problem_Opportunity_2e3789cd.png"
              alt="NEXORA — Problem & Opportunity: Money is connected. Why isn't the experience?"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <ZoomablePlate
            src="/assets/aistudio/NEXORA_04_Target_Audience_Research_Plan_Revised_6c0f47e4.png"
            alt="NEXORA — Target Audience & Research Plan: Two mindsets, one financial journey"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#F4F6FA]"
          >
            <ResponsiveImage
              src="/assets/aistudio/NEXORA_04_Target_Audience_Research_Plan_Revised_6c0f47e4.png"
              alt="NEXORA — Target Audience & Research Plan: Two mindsets, one financial journey"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <ZoomablePlate
            src="/assets/aistudio/NEXORA_05_Information_Architecture_User_Flow_4772f15a.png"
            alt="NEXORA — Information Architecture & User Flow: One overview, two clear paths"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#0E1A2B]"
          >
            <ResponsiveImage
              src="/assets/aistudio/NEXORA_05_Information_Architecture_User_Flow_4772f15a.png"
              alt="NEXORA — Information Architecture & User Flow: One overview, two clear paths"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <ZoomablePlate
            src="/assets/aistudio/NEXORA_06_Design_System_dd8966f4.png"
            alt="NEXORA — Design System: Colour system, Manrope typography, core components, and financial data visualization"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#EEF3FB]"
          >
            <ResponsiveImage
              src="/assets/aistudio/NEXORA_06_Design_System_dd8966f4.png"
              alt="NEXORA — Design System: Colour system, Manrope typography, core components, and financial data visualization"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <ZoomablePlate
            src="/assets/aistudio/NEXORA_07_Wireframe_UI_Development_b3b0bd58.png"
            alt="NEXORA — Wireframe & UI Development: From structure to interaction (Home dashboard and Investment portfolio)"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#E6EFFC]"
          >
            <ResponsiveImage
              src="/assets/aistudio/NEXORA_07_Wireframe_UI_Development_b3b0bd58.png"
              alt="NEXORA — Wireframe & UI Development: From structure to interaction (Home dashboard and Investment portfolio)"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <ZoomablePlate
            src="/assets/aistudio/NEXORA_08-1_Money_Transfer_65b7c74e.png"
            alt="NEXORA — Core App Experience: Money transfer flow (Enter details, Review & confirm, Transfer complete)"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#0E1A2B]"
          >
            <ResponsiveImage
              src="/assets/aistudio/NEXORA_08-1_Money_Transfer_65b7c74e.png"
              alt="NEXORA — Core App Experience: Money transfer flow (Enter details, Review & confirm, Transfer complete)"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <ZoomablePlate
            src="/assets/aistudio/NEXORA_08-2_Investment_Experience_473eb0a6.png"
            alt="NEXORA — Investment Experience: Explore before you invest (Browse funds and Fund details)"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#0E1A2B]"
          >
            <ResponsiveImage
              src="/assets/aistudio/NEXORA_08-2_Investment_Experience_473eb0a6.png"
              alt="NEXORA — Investment Experience: Explore before you invest (Browse funds and Fund details)"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <ZoomablePlate
            src="/assets/aistudio/NEXORA_08-3_Transaction_History_Spending_Insights_29f3af3c.png"
            alt="NEXORA — Activity: See where your money goes (Transaction history and Spending insights)"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#F4F7FC]"
          >
            <ResponsiveImage
              src="/assets/aistudio/NEXORA_08-3_Transaction_History_Spending_Insights_29f3af3c.png"
              alt="NEXORA — Activity: See where your money goes (Transaction history and Spending insights)"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <ZoomablePlate
            src="/assets/aistudio/NEXORA_08-4_Account_Card_Management_b59abdab.png"
            alt="NEXORA — Account & Card: Control your card, stay in charge (Active card and Locked state)"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#F4F7FC]"
          >
            <ResponsiveImage
              src="/assets/aistudio/NEXORA_08-4_Account_Card_Management_b59abdab.png"
              alt="NEXORA — Account & Card: Control your card, stay in charge (Active card and Locked state)"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <ZoomablePlate
            src="/assets/aistudio/NEXORA_10_Responsive_Web_Experience_76b7ec11.png"
            alt="NEXORA — Responsive Web Experience: One experience, every screen (Desktop and Mobile dashboards)"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#E7EEFA]"
          >
            <ResponsiveImage
              src="/assets/aistudio/NEXORA_10_Responsive_Web_Experience_76b7ec11.png"
              alt="NEXORA — Responsive Web Experience: One experience, every screen (Desktop and Mobile dashboards)"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <NexoraMotionDesign />
          <ZoomablePlate
            src="/assets/aistudio/NEXORA_11_Usability_Testing_Plan_e7d1c2a0.png"
            alt="NEXORA — Usability Testing Plan (Proposed Study / Not Yet Conducted): Validate the moments that matter"
            onInspect={setLightboxImage}
            className="w-full overflow-hidden bg-[#F4F7FC]"
          >
            <ResponsiveImage
              src="/assets/aistudio/NEXORA_11_Usability_Testing_Plan_e7d1c2a0.png"
              alt="NEXORA — Usability Testing Plan (Proposed Study / Not Yet Conducted): Validate the moments that matter"
              width={1920}
              height={1080}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </ZoomablePlate>
          <div className="w-full overflow-hidden bg-[#08162E]">
            <ResponsiveImage
              src="/assets/aistudio/Smartphone_finance_amid_modern_architecture_7d3e5390.png"
              alt="NEXORA — See Beyond Your Balance: A clearer perspective on your financial future"
              width={1672}
              height={941}
              sizes="100vw"
              className="w-full h-auto block"
            />
          </div>
          <NexoraClosingVisual />
        </div>
      ) : (
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-12 md:py-20">
      {/* Hero Header */}
      <header className="mt-2">
        <p className="text-[14px] font-medium text-[#315EFB]">
          {isGraphicEditorial
            ? project.workScope ?? 'Self-Initiated Concept Project'
            : workVariant
            ? project.shortLabels ?? project.roleScope ?? project.category
            : t.placeholderBadge}
          <span className="mx-2 text-[#6B7684]" aria-hidden="true">·</span>
          <span className="text-[#6B7684]">
            {isGraphicEditorial ? project.graphicCategory : project.category}
          </span>
          <span className="mx-2 text-[#6B7684]" aria-hidden="true">·</span>
          <span className="text-[#6B7684]">{project.year}</span>
        </p>

        <h1 className="mt-3 font-display text-[36px] md:text-[56px] font-bold leading-[1.08] tracking-[-0.03em] text-[#191F28] text-balance">
          {isGraphicEditorial || workVariant ? project.title : `${project.title} — ${project.subtitle}`}
        </h1>

        <p className="mt-5 text-[18px] md:text-[20px] font-normal leading-[1.6] text-[#6B7684] max-w-3xl">
          {project.summary}
        </p>

        {/* Metadata Strip */}
        <div className="mt-8 py-6 border-t border-b border-[#E5E8EB] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-[14px] text-[#6B7684]">Role</p>
            <p className="mt-1 text-sm font-semibold text-[#191F28]">{project.role}</p>
          </div>
          <div>
            <p className="text-[14px] text-[#6B7684]">Status</p>
            <p className="mt-1 text-sm font-semibold text-[#191F28]">
              {isGraphicEditorial
                ? project.workScope ?? project.timeline
                : project.timeline}
            </p>
          </div>
          <div>
            <p className="text-[14px] text-[#6B7684]">
              {isGraphicEditorial ? 'Category' : 'Tools'}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#191F28]">
              {isGraphicEditorial
                ? project.graphicCategory
                : project.tools.join(' · ')}
            </p>
          </div>
          <div>
            <p className="text-[14px] text-[#6B7684]">
              {isGraphicEditorial ? 'Tools' : 'Accessibility'}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#191F28]">
              {isGraphicEditorial ? project.tools.join(' · ') : 'WCAG AA Contrast'}
            </p>
          </div>
        </div>
      </header>

      {/* Transparency / Concept Notice */}
      {cs.overview.contextNote && (
        <div className="mt-8 p-6 bg-[#EDF2FF] border border-[#E5E8EB] rounded-[24px]">
          <p className="text-[14px] font-semibold text-[#315EFB]">
            {isGraphicEditorial
              ? `${project.workScope ?? 'Concept Showcase'}`
              : workVariant
              ? 'Project Status'
              : 'Placeholder Case Study'}
          </p>
          <p className="mt-1.5 text-[15px] leading-relaxed text-[#191F28]">
            {cs.overview.contextNote}
          </p>
        </div>
      )}

      {/* Cover Showcase Image for Non-NEXORA Projects */}
      {!isGraphicEditorial && !isFoodBeverage && (
        <div className="mt-8">
          {workVariant ? (
            <WorkCoverFrame
              src={project.coverImage}
              alt={`${project.title} showcase`}
              variant={workVariant}
              className="aspect-[16/9] w-full"
            />
          ) : (
            <div className="bg-[#F5F7FA] border border-[#E5E8EB] rounded-[24px] overflow-hidden">
              <MediaFrame
                src={project.coverImage}
                alt={`${project.title} showcase`}
                titleFallback={project.title}
                subtitleFallback={project.subtitle}
                className="aspect-[16/9]"
              />
            </div>
          )}
        </div>
      )}

      {/* Dedicated Graphic Design Editorial Detail Layout */}
      {isGraphicEditorial ? (
        <div className="mt-12 space-y-14">
          {/* Lead Replaceable Hero Frame */}
          <div className="rounded-[24px] overflow-hidden border border-[#E5E8EB] bg-[#F5F7FA]">
            <GraphicPlaceholderFrame
              src={project.coverImage}
              alt={`${project.title} — Lead Key Visual`}
              indexLabel="Lead Showcase"
              categoryLabel={project.graphicCategory ?? project.category}
              formatLabel={
                project.aspectOrientation === 'portrait' ? 'Portrait 3:4' : 'Landscape 16:9'
              }
              specimenHeading={project.title}
              tone="ink"
              className="aspect-[16/9] w-full"
            />
          </div>

          {/* 01 · Project Overview */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t border-[#E5E8EB]">
            <div className="lg:col-span-4">
              <h2 className="font-display text-[22px] font-semibold text-[#191F28]">
                01 · Project Overview
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-3">
              <p className="text-base md:text-[18px] leading-[1.65] text-[#191F28]">
                {cs.overview.purpose}
              </p>
              <p className="text-[15px] text-[#6B7684]">
                {project.workScope ?? cs.overview.team} · {cs.overview.duration}
              </p>
            </div>
          </section>

          {/* 02 · Role */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t border-[#E5E8EB]">
            <div className="lg:col-span-4">
              <h2 className="font-display text-[22px] font-semibold text-[#191F28]">
                02 · Role
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-3">
              <p className="text-base md:text-[18px] font-semibold text-[#191F28]">
                {cs.overview.role}
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-[#6B7684]">
                {project.deliverables.map((del) => (
                  <span key={del}>— {del}</span>
                ))}
              </div>
            </div>
          </section>

          {/* 03 · Design Objectives */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t border-[#E5E8EB]">
            <div className="lg:col-span-4">
              <h2 className="font-display text-[22px] font-semibold text-[#191F28]">
                03 · Design Objectives
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-4">
              <p className="text-base md:text-[18px] leading-[1.65] text-[#191F28]">
                {cs.problem.statement}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(project.designObjectives ?? cs.strategy.priorities).map((objective, idx) => (
                  <div
                    key={idx}
                    className="p-5 bg-[#F5F7FA] border border-[#E5E8EB] rounded-[16px] text-[15px] text-[#191F28] leading-relaxed"
                  >
                    <span className="block font-mono-tabular text-xs font-semibold text-[#315EFB] mb-1.5">
                      0{idx + 1}
                    </span>
                    {objective}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 04 · Key Visuals */}
          <section className="space-y-8 pt-8 border-t border-[#E5E8EB]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4">
                <h2 className="font-display text-[22px] font-semibold text-[#191F28]">
                  04 · Key Visuals
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-4">
                <p className="text-base md:text-[18px] leading-[1.65] text-[#6B7684]">
                  {cs.design.visualDirection}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {cs.design.designSystemTokens.map((token) => (
                    <div
                      key={token.label}
                      className="p-4 bg-[#F5F7FA] border border-[#E5E8EB] rounded-[16px]"
                    >
                      <p className="text-[13px] text-[#6B7684]">{token.label}</p>
                      <p className="mt-1 font-mono-tabular text-xs font-semibold text-[#191F28]">
                        {token.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-7 rounded-[20px] overflow-hidden border border-[#E5E8EB]">
                <GraphicPlaceholderFrame
                  alt={`${project.title} — Primary Landscape Visual`}
                  indexLabel="Plate A · Primary Visual"
                  categoryLabel={project.graphicCategory ?? project.category}
                  formatLabel="Landscape 4:3"
                  specimenHeading={project.subtitle}
                  tone="paper"
                  className="aspect-[4/3] w-full"
                />
              </div>
              <div className="md:col-span-5 rounded-[20px] overflow-hidden border border-[#E5E8EB]">
                <GraphicPlaceholderFrame
                  alt={`${project.title} — Vertical Detail Composition`}
                  indexLabel="Plate B · Vertical Crop"
                  categoryLabel={project.graphicCategory ?? project.category}
                  formatLabel="Portrait 3:4"
                  specimenHeading="Typography & Grid"
                  tone="soft-blue"
                  className="aspect-[3/4] w-full"
                />
              </div>
            </div>
          </section>

          {/* 05 · Campaign Applications */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t border-[#E5E8EB]">
            <div className="lg:col-span-4">
              <h2 className="font-display text-[22px] font-semibold text-[#191F28]">
                05 · Campaign Applications
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5">
              <p className="text-base text-[#6B7684] leading-relaxed">
                {cs.process.iaSummary}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(project.campaignApplications ?? cs.process.userFlowSteps).map((app, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-[#F5F7FA] border border-[#E5E8EB] rounded-[16px] text-sm font-medium text-[#191F28]"
                  >
                    {app}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 06 · Final Showcase */}
          <section className="space-y-8 pt-8 border-t border-[#E5E8EB]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4">
                <h2 className="font-display text-[22px] font-semibold text-[#191F28]">
                  06 · Final Showcase
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-3">
                <p className="text-base md:text-[18px] font-medium leading-[1.65] text-[#191F28]">
                  {cs.outcome.summary}
                </p>
                <p className="text-[14px] text-[#6B7684]">{project.accessibilityNotes}</p>
              </div>
            </div>

            <div className="rounded-[24px] overflow-hidden border border-[#E5E8EB]">
              <GraphicPlaceholderFrame
                alt={`${project.title} — Final Campaign System Showcase`}
                indexLabel="Final Presentation Board"
                categoryLabel={project.graphicCategory ?? project.category}
                formatLabel="Wide 16:9 Rollout"
                specimenHeading={`${project.title} — System Rollout`}
                tone="slate"
                className="aspect-[16/9] w-full"
              />
            </div>
          </section>
        </div>
      ) : (
        <div className="mt-12 space-y-12">
        {/* 01. Project Overview */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t border-[#E5E8EB]">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[22px] font-semibold text-[#191F28]">
              {t.sections[0]}
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-3">
            <p className="text-base md:text-[18px] leading-[1.65] text-[#191F28]">
              {cs.overview.purpose}
            </p>
            <p className="text-[15px] text-[#6B7684]">
              {cs.overview.team} · {cs.overview.duration}
            </p>
          </div>
        </section>

        {/* 02. My Role */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t border-[#E5E8EB]">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[22px] font-semibold text-[#191F28]">
              {t.sections[1]}
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-3">
            <p className="text-base md:text-[18px] font-semibold text-[#191F28]">
              {cs.overview.role}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.deliverables.map((del) => (
                <span
                  key={del}
                  className="text-[14px] text-[#6B7684]"
                >
                  — {del}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 03. Problem Statement */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t border-[#E5E8EB]">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[22px] font-semibold text-[#191F28]">
              {t.sections[2]}
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-4">
            <p className="text-base md:text-[18px] font-medium leading-[1.65] text-[#191F28]">
              {cs.problem.statement}
            </p>
            <ul className="space-y-2.5 text-[15px] leading-relaxed text-[#6B7684]">
              {cs.problem.painPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="font-mono-tabular text-xs font-semibold text-[#315EFB] mt-1">
                    0{idx + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 04. Research */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t border-[#E5E8EB]">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[22px] font-semibold text-[#191F28]">
              {t.sections[3]}
            </h2>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-[#F5F7FA] border border-[#E5E8EB] rounded-[24px]">
              <h3 className="text-sm font-semibold text-[#191F28]">Methods</h3>
              <ul className="mt-3 space-y-2 text-[14px] text-[#6B7684] leading-relaxed">
                {cs.research.methods.map((method, idx) => (
                  <li key={idx}>— {method}</li>
                ))}
              </ul>
            </div>
            <div className="p-6 bg-[#F5F7FA] border border-[#E5E8EB] rounded-[24px]">
              <h3 className="text-sm font-semibold text-[#191F28]">Key Observations</h3>
              <ul className="mt-3 space-y-2 text-[14px] text-[#6B7684] leading-relaxed">
                {cs.research.insights.map((insight, idx) => (
                  <li key={idx}>— {insight}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 05. Design Strategy */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t border-[#E5E8EB]">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[22px] font-semibold text-[#191F28]">
              {t.sections[4]}
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-4">
            <p className="text-base md:text-[18px] leading-[1.65] text-[#6B7684]">
              {cs.strategy.direction}
            </p>
            <div className="space-y-2.5">
              {cs.strategy.priorities.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[#F5F7FA] border border-[#E5E8EB] rounded-[16px] text-[15px] text-[#191F28]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 06. User Flow */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t border-[#E5E8EB]">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[22px] font-semibold text-[#191F28]">
              {t.sections[5]}
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-4">
            <p className="text-base text-[#6B7684] leading-relaxed">{cs.process.iaSummary}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {cs.process.userFlowSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[#F5F7FA] border border-[#E5E8EB] rounded-[16px] text-sm font-medium text-[#191F28]"
                >
                  {step}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 07. Wireframes */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t border-[#E5E8EB]">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[22px] font-semibold text-[#191F28]">
              {t.sections[6]}
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-3">
            <ul className="space-y-2 text-[15px] text-[#6B7684] leading-relaxed">
              {cs.process.wireframeNotes.map((note, idx) => (
                <li key={idx}>— {note}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 08. Visual Design */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t border-[#E5E8EB]">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[22px] font-semibold text-[#191F28]">
              {t.sections[7]}
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-4">
            <p className="text-base md:text-[18px] leading-[1.65] text-[#6B7684]">
              {cs.design.visualDirection}
            </p>
            <ul className="space-y-2 text-[15px] text-[#191F28]">
              {cs.design.keyHighlights.map((highlight, idx) => (
                <li key={idx}>— {highlight}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 09. Design System */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t border-[#E5E8EB]">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[22px] font-semibold text-[#191F28]">
              {t.sections[8]}
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {cs.design.designSystemTokens.map((token) => (
                <div
                  key={token.label}
                  className="p-4 bg-[#F5F7FA] border border-[#E5E8EB] rounded-[16px]"
                >
                  <p className="text-[13px] text-[#6B7684]">{token.label}</p>
                  <p className="mt-1 font-mono-tabular text-xs font-semibold text-[#191F28]">
                    {token.value}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-[14px] text-[#6B7684]">{project.accessibilityNotes}</p>
          </div>
        </section>

        {/* 10. Prototype (Full 8-Section Interactive Showcase for NEXORA) */}
        <section className="pt-8 border-t border-[#E5E8EB] space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4">
              <h2 className="font-display text-[22px] font-semibold text-[#191F28]">
                {t.sections[9]}
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="text-base text-[#6B7684] leading-relaxed">
                Interactive prototype and visual presentation slot prepared for live Figma embeds or asset walkthroughs.
              </p>
            </div>
          </div>
        </section>

        {/* 11. Testing & Validation */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t border-[#E5E8EB]">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[22px] font-semibold text-[#191F28]">
              {t.sections[10]}
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-4">
            <p className="text-base leading-relaxed text-[#6B7684]">{cs.validation.approach}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-[#F5F7FA] border border-[#E5E8EB] rounded-[24px]">
                <h3 className="text-sm font-semibold text-[#191F28]">Observations</h3>
                <ul className="mt-3 space-y-2 text-[14px] text-[#6B7684]">
                  {cs.validation.findings.map((finding, idx) => (
                    <li key={idx}>— {finding}</li>
                  ))}
                </ul>
              </div>
              <div className="p-6 bg-[#F5F7FA] border border-[#E5E8EB] rounded-[24px]">
                <h3 className="text-sm font-semibold text-[#191F28]">Refinements</h3>
                <ul className="mt-3 space-y-2 text-[14px] text-[#6B7684]">
                  {cs.validation.iterations.map((iter, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-[#315EFB] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{iter}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 12. Outcomes & Learnings */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t border-[#E5E8EB]">
          <div className="lg:col-span-4">
            <h2 className="font-display text-[22px] font-semibold text-[#191F28]">
              {t.sections[11]}
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-5">
            <p className="text-base md:text-[18px] font-medium leading-[1.65] text-[#191F28]">
              {cs.outcome.summary}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-[#F5F7FA] border border-[#E5E8EB] rounded-[24px]">
                <h3 className="text-sm font-semibold text-[#191F28]">Key Learnings</h3>
                <ul className="mt-3 space-y-2 text-[14px] text-[#6B7684]">
                  {cs.outcome.learnings.map((learning, idx) => (
                    <li key={idx}>— {learning}</li>
                  ))}
                </ul>
              </div>
              <div className="p-6 bg-[#F5F7FA] border border-[#E5E8EB] rounded-[24px]">
                <h3 className="text-sm font-semibold text-[#191F28]">Next Steps</h3>
                <ul className="mt-3 space-y-2 text-[14px] text-[#6B7684]">
                  {cs.outcome.nextSteps.map((step, idx) => (
                    <li key={idx}>— {step}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
        </div>
      )}
        </div>
      )}

      {/* Unified Bottom Project Navigation across ALL projects */}
      <nav
        aria-label="Bottom project navigation"
        className="w-full bg-[#EFECE6] border-t border-[#111111]/12 text-[#111111] no-print"
      >
        <div className="max-w-[1600px] mx-auto px-4 min-[360px]:px-5 md:px-12 lg:px-[80px] py-8 md:py-12 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 sm:gap-8">
          <div className="min-w-0">
            {prevProject ? (
              <button
                type="button"
                onClick={() => onOpenProject(prevProject.slug)}
                className="group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
              >
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[#111111]/70">
                  {t.prevProject}
                </p>
                <p className="mt-1.5 font-display text-[clamp(1.125rem,1.4vw+0.7rem,1.625rem)] font-medium tracking-[-0.02em] text-[#111111] group-hover:opacity-65 transition-opacity duration-200 inline-flex items-center gap-2">
                  <ArrowLeft
                    className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    aria-hidden="true"
                  />
                  <span>{prevProject.title}</span>
                </p>
              </button>
            ) : (
              <button
                type="button"
                onClick={onBackToWork}
                className="group inline-flex items-center gap-2 py-2 font-sans text-[13px] md:text-[14px] font-medium tracking-[-0.01em] text-[#111111] hover:opacity-65 transition-opacity duration-200 motion-reduce:transition-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
              >
                <ArrowLeft
                  className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                  aria-hidden="true"
                />
                <span>Back to all work</span>
              </button>
            )}
          </div>

          {nextProject && (
            <div className="sm:text-right min-w-0">
              <button
                type="button"
                onClick={() => onOpenProject(nextProject.slug)}
                className="group text-left sm:text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
              >
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[#111111]/70">
                  {t.nextProject}
                </p>
                <p className="mt-1.5 font-display text-[clamp(1.125rem,1.4vw+0.7rem,1.625rem)] font-medium tracking-[-0.02em] text-[#111111] group-hover:opacity-65 transition-opacity duration-200 inline-flex items-center gap-2">
                  <span>{nextProject.title}</span>
                  <ArrowUpRight
                    className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                    aria-hidden="true"
                  />
                </p>
              </button>
            </div>
          )}
        </div>
      </nav>

      <ImageLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </article>
  );
}
