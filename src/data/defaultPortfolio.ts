import type { PortfolioData } from '../types/portfolio.ts';

export const defaultPortfolioData: PortfolioData = {
  profile: {
    name: 'Halyn Lee',
    title: 'Product & Brand Designer',
    location: 'Toronto, Canada',
    availability: 'Available for opportunities',
    heroKicker: 'Product & Brand Designer · Toronto, Canada',
    heroHeadline: 'I design digital experiences and visual identities that move brands forward.',
    heroSubheadline: 'Product thinking meets thoughtful visual design.',
    heroDescription:
      'I combine product thinking, visual design, and brand strategy to create digital experiences and identities that connect with people.',
    disciplines: ['Product Design', 'UI/UX', 'Branding', 'Graphic Design'],
    introHeadline: 'A multidisciplinary designer with a product mindset.',
    introBody:
      'I bring together user-centered thinking, visual storytelling, and brand strategy to create purposeful design solutions. With a foundation in commercial graphic and brand design, I bridge visual craft with structured UX research, accessible design systems, and engineering-ready handoff.',
    tools: [
      'Figma',
      'FigJam',
      'Adobe Illustrator',
      'Adobe Photoshop',
      'Adobe InDesign',
      'Design Systems & Tokens',
      'Interactive Prototyping',
      'HTML & CSS Fundamentals',
    ],
    email: 'Halynn777@gmail.com',
    linkedinUrl: 'https://www.linkedin.com',
    responseExpectation: 'I typically respond within 1–2 business days (EST).',
    privacyNotice:
      'Your inquiry details are used solely to respond to your message and are never shared with third parties.',
    resumeEducation:
      'B.Des / Visual Communication & Digital Media Studies · Continuous Product Design & Accessibility (WCAG 2.1 AA) Specialization',
    resumeExperience: [
      {
        id: 'exp-1',
        role: 'Graphic & Brand Designer',
        organization: 'Commercial & Studio Practice · Toronto',
        period: '2022 – Present',
        type: 'Commercial Experience',
        highlights: [
          'Directed visual identity systems, editorial layouts, and campaign assets for retail, cultural, and lifestyle clients.',
          'Translated brand strategies into scalable typography hierarchies, packaging specifications, and responsive web visuals.',
          'Collaborated directly with stakeholders and web developers to deliver print-ready and digital-ready production files.',
        ],
      },
      {
        id: 'exp-2',
        role: 'Product Design Practice (Self-Initiated Case Studies)',
        organization: 'Independent Research & Prototyping · Toronto',
        period: '2024 – Present',
        type: 'Product Design Practice',
        highlights: [
          'Executed end-to-end UX case studies including NEXORA (Digital Banking & Investment concept) from competitive audit to usability testing.',
          'Designed multi-brand component libraries, accessible color tokens (WCAG 2.1 AA), and interactive mobile/web prototypes in Figma.',
          'Conducted moderated task-based usability evaluations to validate information architecture and reduce onboarding friction.',
        ],
      },
      {
        id: 'exp-3',
        role: 'Junior Graphic & Web Designer',
        organization: 'Creative Communications · Studio',
        period: '2020 – 2022',
        type: 'Commercial Experience',
        highlights: [
          'Designed responsive landing pages, marketing campaign visuals, and custom wordmark explorations.',
          'Maintained brand consistency across social media, email templates, and print collateral.',
        ],
      },
    ],
    capabilities: [
      {
        id: 'cap-1',
        indexLabel: '01',
        title: 'Product & UX Strategy',
        description:
          'User interviews, competitive benchmarking, information architecture, and problem framing that connect user needs with business goals.',
        linkedProjectSlug: 'nexora',
        linkedProjectLabel: 'See NEXORA Case Study',
        scopeItems: ['User Research & Synthesis', 'Information Architecture', 'User Flows & Prioritization'],
      },
      {
        id: 'cap-2',
        indexLabel: '02',
        title: 'UI Design & Prototyping',
        description:
          'Accessible interfaces, responsive layouts, interactive Figma prototypes, and tokenized design systems ready for engineering handoff.',
        linkedProjectSlug: 'form-function-supply',
        linkedProjectLabel: 'See Digital Experience',
        scopeItems: ['Design Systems & Tokens', 'WCAG AA Accessibility', 'Interactive Prototyping'],
      },
      {
        id: 'cap-3',
        indexLabel: '03',
        title: 'Brand Identity & Logo Design',
        description:
          'Distinctive brand positioning, custom wordmarks, geometric symbols, color systems, and comprehensive visual identity guidelines.',
        linkedProjectSlug: 'metier-collective',
        linkedProjectLabel: 'See Brand Identity',
        scopeItems: ['Visual Identity Systems', 'Logo & Monogram Craft', 'Brand Guidelines'],
      },
      {
        id: 'cap-4',
        indexLabel: '04',
        title: 'Graphic & Digital Design',
        description:
          'High-craft editorial typography, campaign art direction, marketing collateral, and digital assets that elevate brand perception.',
        linkedProjectSlug: 'swiss-dialogue-campaign',
        linkedProjectLabel: 'See Visual Campaign',
        scopeItems: ['Campaign Art Direction', 'Editorial Typography', 'Marketing Visuals'],
      },
    ],
  },
  projects: [
    {
      id: 'proj-nexora',
      slug: 'nexora',
      published: false,
      title: 'NEXORA',
      category: 'Product Design',
      projectType: 'Product Design · Fintech · Concept Project',
      subtitle: 'Digital Banking & Investment',
      year: '2025',
      role: 'Product Designer (End-to-End UX/UI, Brand Identity, Design System, AI Interaction)',
      timeline: 'Self-Initiated Concept Project',
      tools: ['Figma', 'FigJam', 'Design Tokens', 'AI Interaction UX', 'WCAG Contrast Review'],
      featured: true,
      order: 1,
      coverImage: '/src/assets/images/nexora_hand_smartphone_1797309724893.jpg',
      summary: 'A smarter way to bank and invest.',
      deliverables: [
        'Competitive UX Audit & Persona Architecture (Maya, Ontario)',
        'NEXORA Futuristic Visual Identity & Dark-First Design System',
        'Mobile & Web Design Token Library (Dark & Light UI)',
        'Ask Nexora AI Copilot, Marketing Site & Brand Campaign',
      ],
      accessibilityNotes:
        'All financial figures use tabular-nums alignment, minimum 4.5:1 contrast across data cards, explicit +/- symbols alongside semantic colors, and accessible touch targets.',
      caseStudy: {
        overview: {
          purpose:
            'Unify everyday checking cash flow, Canadian TFSA/RRSP contribution room tracking, and transparent pre-trade fee previews for first-time ETF investors in one calm mobile and desktop ecosystem.',
          duration: 'Self-Initiated Concept Case Study',
          role: 'Product Designer (End-to-End UX/UI, Brand Identity, Design System, AI Interaction)',
          team: 'Independent Concept Project (Designed for realistic engineering handoff)',
          contextNote:
            'Concept Project Note: NEXORA is a self-initiated fintech design study exploring clarity and fee transparency. Figures inside the UI follow one consistent illustrative scenario (Maya, Ontario) without fabricated live metrics.',
        },
        problem: {
          statement:
            'Everyday banking apps and investment brokerages operate in separate silos, leaving young professionals unsure how much cash is actually safe to invest—and intimidated by contribution rules and hidden fees.',
          painPoints: [
            'Disconnected banking and brokerage apps obscure real investable surplus after rent, utilities, and monthly bills.',
            'Tracking annual TFSA and RRSP contribution limits creates cognitive friction for first-time investors.',
            'FX conversion spreads, trading commissions, and fund management expense ratios (MER) often remain unclear until after an order is placed.',
          ],
        },
        research: {
          methods: [
            'Competitive heuristic audit of leading Canadian digital banking and brokerage mobile flows.',
            'Journey mapping around bi-weekly paydays, fixed monthly bills, and first-time ETF order confidence.',
          ],
          insights: [
            'Beginners verify safe monthly cash flow before deciding how much surplus to allocate to savings or investing.',
            'A plain-language pre-trade fee receipt builds trust faster than buried FAQ links.',
            'Natural-language AI guidance works best when calculations remain transparent and final approval stays strictly with the user.',
          ],
        },
        strategy: {
          direction:
            'Pair a deep midnight dark-first canvas (#04101F / #101D32) and clean light-mode support (#FFFFFF / #F5F7FA) with Electric Blue (#0062FF / #386BFA) actions and AI Mint (#36C9A0) strictly reserved for AI guidance and positive metrics.',
          priorities: [
            '01. Automatic income vs. fixed-bill categorization revealing safe monthly surplus.',
            '02. Visual TFSA and RRSP contribution room tracking to prevent accidental over-contribution.',
            '03. Transparent pre-trade fee receipt displaying $0.00 trading/FX fees and annual MER cost in CAD.',
          ],
        },
        process: {
          iaSummary:
            'Structured the mobile and desktop architecture around 4 synchronized hubs: Everyday Cash Flow, TFSA & RRSP Goals, Pre-Trade Fee Preview, and Ask Nexora Copilot.',
          userFlowSteps: [
            '01. AI Onboarding -> Match Goals & Risk Comfort in 3 Steps',
            '02. Cash Flow Check -> Verify Safe Investable Surplus',
            '03. TFSA & RRSP Track -> Confirm Remaining Room & Tax Impact',
            '04. Fee Receipt & Confirm -> Review Commission, FX & MER Before Buying',
          ],
          wireframeNotes: [
            'Maintained one unified persona dataset across mobile screens, radial contribution charts, fee receipts, and the desktop web dashboard.',
            'Anchored Ask Nexora in the bottom thumb zone for quick surplus checks and plain-English term explanations.',
          ],
        },
        design: {
          visualDirection:
            'Deep Midnight (#04101F) and Midnight Navy (#101D32) dark-mode-first interfaces paired with brushed chrome 3D sculptures, Electric Blue (#0062FF) actions, Ice Blue (#91C5FF) secondary markers, and AI Mint (#36C9A0) intelligence cues.',
          designSystemTokens: [
            { label: 'Deep Midnight / Navy', value: '#04101F / #101D32' },
            { label: 'Electric / Nexora Blue', value: '#0062FF / #386BFA' },
            { label: 'Ice Blue / Chrome', value: '#91C5FF / #C3CCD9' },
            { label: 'AI Mint / Light UI', value: '#36C9A0 / #FFFFFF' },
          ],
          keyHighlights: [
            'Custom sculptural NEXORA symbol and ribbed metallic brand assets bridging mobile UI, desktop command center, and 4 brand campaign themes.',
            'Strict tabular-nums alignment across both Dark-Mode-First and Clean Light UI modes.',
          ],
        },
        validation: {
          approach:
            'Evaluated the interactive prototype through structured self-audit and peer design critique against onboarding clarity, CRA room comprehension, and fee transparency criteria.',
          findings: [
            'Separating monthly bills visually from bi-weekly payday dots makes investable surplus scannable at a glance.',
            'Placing an inline "What is MER?" toggle directly inside the pre-trade fee sheet removes the need to leave checkout.',
          ],
          iterations: [
            'Added the Ask Nexora one-line jargon translator chip directly beside MER inside the order preview.',
            'Elevated CAD-listed ETF matching ($0.00 FX conversion) above the confirm button.',
          ],
        },
        outcome: {
          summary:
            'Delivered a 9-section interactive product & brand concept spanning futuristic 3D visual identity, dark/light mobile UX, AI copilot flows, desktop command center, alternating dark/light marketing website, and 4 brand campaign themes.',
          learnings: [
            'Combining everyday cash-flow clarity with upfront fee receipts addresses the two core trust barriers for beginner investors.',
            'Using a single consistent data scenario across mobile and desktop artifacts improves design review clarity.',
          ],
          nextSteps: [
            'Conduct moderated usability testing with beginner investors across Korea and Canada.',
            'Expand bilingual EN/KO and EN/FR disclosure microcopy testing.',
          ],
        },
      },
    },
    {
      id: 'proj-metier',
      slug: 'metier-collective',
      published: false,
      title: 'Metier Collective',
      category: 'Branding',
      projectType: 'Sample Placeholder · Branding',
      subtitle: 'Visual Identity System & Stationery',
      year: 'Placeholder',
      role: 'Brand & Visual Identity Designer',
      timeline: 'Placeholder Case Study',
      tools: ['Adobe Illustrator', 'Adobe InDesign', 'Typography Systems'],
      featured: true,
      order: 2,
      coverImage: '/src/assets/images/brand_identity_editorial_1797299117250.jpg',
      summary:
        'Placeholder case study structure showcasing a tactile brand identity system, monogram craft, and editorial print guidelines—ready for real client assets.',
      deliverables: [
        'Brand Positioning & Visual Direction',
        'Custom Monogram & Wordmark Suite',
        'Editorial Brand Guidelines Layout',
        'Stationery & Packaging Templates',
      ],
      accessibilityNotes:
        'Includes clear-space specifications, high-contrast ink ratios, and scalable digital typography rules.',
      caseStudy: {
        overview: {
          purpose:
            'Placeholder slot demonstrating how branding & visual identity work is structured inside this portfolio template until real project photography and deliverables are uploaded.',
          duration: 'Placeholder Scope',
          role: 'Brand & Visual Identity Designer',
          team: 'Concept / Placeholder Showcase',
          contextNote:
            'Placeholder Notice: This entry uses editorial placeholder assets and contains no invented client outcomes or commercial metrics.',
        },
        problem: {
          statement:
            'Demonstrates how fragmented brand touchpoints—packaging, stationery, and digital storefronts—can be unified into one disciplined identity system.',
          painPoints: [
            'Inconsistent typography and spacing across print and web collateral.',
            'Marks that lose legibility at small digital favicon or stamp sizes.',
          ],
        },
        research: {
          methods: ['Category visual audit and material texture benchmarking.'],
          insights: ['Restrained typography and consistent grid proportions create enduring brand recognition.'],
        },
        strategy: {
          direction:
            'Anchor the visual system in a modular Swiss typographic grid paired with a versatile geometric monogram.',
          priorities: [
            'Single-weight monogram engineered for print and digital scale.',
            'Two-typeface editorial hierarchy.',
          ],
        },
        process: {
          iaSummary: 'Structured brand manual covering Identity Core, Print Grid, Packaging, and Digital Usage.',
          userFlowSteps: [
            '01. Visual Positioning & Moodboarding',
            '02. Monogram Geometry & Kerning',
            '03. Print & Digital Layout Templates',
            '04. Brand Guidelines Packaging',
          ],
          wireframeNotes: ['Prepared to swap in high-resolution brand manual spreads and physical mockups.'],
        },
        design: {
          visualDirection: 'Warm neutral archival surfaces, charcoal ink, and disciplined typographic rhythm.',
          designSystemTokens: [
            { label: 'Charcoal Ink', value: '#1F2022' },
            { label: 'Paper Surface', value: '#F3EFEA' },
            { label: 'Accent Tone', value: '#9C8352' },
            { label: 'Grid System', value: '12-Col Modular' },
          ],
          keyHighlights: ['Template structured for vector logo sheets, stationery specs, and color systems.'],
        },
        validation: {
          approach: 'Placeholder validation block — replace with real client press-check or stakeholder feedback.',
          findings: ['Placeholder for production proof notes.'],
          iterations: ['Placeholder for optical kerning and print weight refinements.'],
        },
        outcome: {
          summary:
            'Ready-to-customize branding case study layout designed to present real identity deliverables cleanly.',
          learnings: ['Physical grid precision strengthens digital design discipline.'],
          nextSteps: ['Replace placeholder visuals with final client identity assets via Admin or portfolio data.'],
        },
      },
    },
    {
      id: 'proj-campaign',
      slug: 'swiss-dialogue-campaign',
      published: false,
      title: 'Design Dialogue 24',
      category: 'Graphic Design',
      projectType: 'Sample Placeholder · Graphic Design',
      subtitle: 'Visual Campaign & Editorial Print',
      year: 'Placeholder',
      role: 'Graphic Designer & Art Director',
      timeline: 'Placeholder Case Study',
      tools: ['Adobe InDesign', 'Adobe Illustrator', 'Adobe Photoshop'],
      featured: true,
      order: 3,
      coverImage: '/src/assets/images/visual_campaign_poster_1797299118389.jpg',
      summary:
        'Placeholder graphic design showcase highlighting Swiss-grid poster series, editorial publication layouts, and multi-channel marketing assets.',
      deliverables: [
        'Exhibition Poster Series Layout',
        'Editorial Prospectus Spreads',
        'Digital & Social Campaign Templates',
        'Typographic System Specs',
      ],
      accessibilityNotes:
        'High-contrast two-tone typography optimized for clear viewing across print posters and mobile screens.',
      caseStudy: {
        overview: {
          purpose:
            'Placeholder showcase illustrating editorial graphic design, marketing campaign systems, and large-format typographic layout capability.',
          duration: 'Placeholder Scope',
          role: 'Graphic Designer & Art Director',
          team: 'Concept / Placeholder Showcase',
          contextNote:
            'Placeholder Notice: Replace with real graphic design and marketing collateral samples when ready.',
        },
        problem: {
          statement:
            'Demonstrates unifying street-level print campaigns and digital social assets under one recognizable typographic grid.',
          painPoints: [
            'Visual inconsistency across print posters and digital announcements.',
            'Dense event schedules requiring clear visual hierarchy.',
          ],
        },
        research: {
          methods: ['Street-level legibility distance studies and typographic scale exploration.'],
          insights: ['Two-color high-contrast typography establishes instant recognition without visual clutter.'],
        },
        strategy: {
          direction:
            'Build an asymmetric editorial grid pairing bold display statements with structured tabular information.',
          priorities: ['High-contrast cobalt and ink palette', 'Modular templates for print and social'],
        },
        process: {
          iaSummary: 'Master 6-column poster grid adapted across print, desktop 16:9, and mobile social formats.',
          userFlowSteps: [
            '01. Typographic Scale Studies',
            '02. Master Poster Grid',
            '03. Editorial Spread System',
            '04. Digital Asset Rollout',
          ],
          wireframeNotes: ['Template ready for high-res poster photography and publication spreads.'],
        },
        design: {
          visualDirection: 'Architectural typography, balanced negative space, and crisp cobalt focal color.',
          designSystemTokens: [
            { label: 'Cobalt Spot', value: '#315EFB' },
            { label: 'Deep Ink', value: '#191F28' },
            { label: 'Surface', value: '#F5F7FA' },
            { label: 'Display Scale', value: 'Modular 1.333' },
          ],
          keyHighlights: ['Structured to showcase print production craft alongside digital marketing templates.'],
        },
        validation: {
          approach: 'Placeholder validation section — update with real print proofs or campaign observations.',
          findings: ['Placeholder for print proof and readability checks.'],
          iterations: ['Placeholder for tracking and optical alignment refinements.'],
        },
        outcome: {
          summary: 'Clean graphic design portfolio slot prepared for campaign and editorial design assets.',
          learnings: ['Typographic hierarchy in graphic design directly informs scannability in digital UI.'],
          nextSteps: ['Swap in real exhibition or marketing campaign deliverables.'],
        },
      },
    },
    {
      id: 'proj-logos',
      slug: 'mark-archive',
      published: false,
      title: 'Logo Collection',
      category: 'Logo Design',
      projectType: 'Sample Placeholder · Logo Design',
      subtitle: 'Symbol & Wordmark Exploration',
      year: 'Placeholder',
      role: 'Logo & Identity Designer',
      timeline: 'Ongoing Archive Placeholder',
      tools: ['Adobe Illustrator', 'Geometric Grid Construction', 'Optical Kerning'],
      featured: true,
      order: 4,
      coverImage: '/src/assets/images/logo_collection_grid_1797299119586.jpg',
      summary:
        'Placeholder logo archive demonstrating geometric symbol construction, custom wordmarks, and multi-scale legibility from 16px icons to print.',
      deliverables: [
        'Geometric Grid Constructions',
        'Custom Wordmarks & Monograms',
        'Monochrome & Spot Color Variations',
        'Clear-Space & Minimum Size Rules',
      ],
      accessibilityNotes:
        'Every mark is validated in pure black-and-white first to guarantee recognition without relying on gradients.',
      caseStudy: {
        overview: {
          purpose:
            'Placeholder archive for presenting custom logo explorations, symbol geometry, and wordmark refinements.',
          duration: 'Ongoing Archive Placeholder',
          role: 'Logo & Identity Designer',
          team: 'Concept / Placeholder Showcase',
          contextNote:
            'Placeholder Notice: Prepared for real client logotypes and geometric symbol case studies.',
        },
        problem: {
          statement:
            'Shows how disciplined subtraction and grid geometry prevent overly intricate marks from breaking at small digital sizes.',
          painPoints: [
            'Thin strokes collapsing at 16px favicon scale.',
            'Generic marks lacking distinctive silhouette.',
          ],
        },
        research: {
          methods: ['Silhouette recognition and category distinctiveness mapping.'],
          insights: ['Simple geometric silhouettes paired with tuned typography scale cleanly across every medium.'],
        },
        strategy: {
          direction:
            'Construct marks on mathematical grids first, then refine curves optically for human balance.',
          priorities: ['1-color legibility validation', '16px digital icon resilience'],
        },
        process: {
          iaSummary: 'Concept sketching -> Vector construction -> Optical refinement -> Production export.',
          userFlowSteps: [
            '01. Concept & Metaphor Studies',
            '02. Paper Thumbnail Sketches',
            '03. Vector Bezier Construction',
            '04. Light/Dark & Favicon Stress Test',
          ],
          wireframeNotes: ['Ready for custom vector lockup grids and before/after kerning slides.'],
        },
        design: {
          visualDirection: 'Crisp negative space, geometric tension, and custom letterforms.',
          designSystemTokens: [
            { label: 'Primary Ink', value: '#191F28' },
            { label: 'Accent Blue', value: '#315EFB' },
            { label: 'Min Digital', value: '16 × 16 px' },
            { label: 'Min Print', value: '10 mm Width' },
          ],
          keyHighlights: ['Structured for SVG, EPS, and dark/light adaptive lockup presentation.'],
        },
        validation: {
          approach: 'Placeholder validation section — update with real client approval and small-scale stress tests.',
          findings: ['Placeholder for favicon and print legibility notes.'],
          iterations: ['Placeholder for inner counter and curve adjustments.'],
        },
        outcome: {
          summary: 'Clean logo design showcase slot ready for final client logotypes.',
          learnings: ['Simplicity comes from removing every line that does not carry meaning.'],
          nextSteps: ['Upload real brand marks and symbol construction sheets.'],
        },
      },
    },
    {
      id: 'proj-digital-exp',
      slug: 'form-function-supply',
      published: false,
      title: 'Form & Function Supply',
      category: 'UI/UX Design',
      projectType: 'Sample Placeholder · UI/UX Design',
      subtitle: 'Digital Experience & Responsive Commerce',
      year: 'Placeholder',
      role: 'UI/UX & Web Designer',
      timeline: 'Placeholder Case Study',
      tools: ['Figma', 'Responsive Grid System', 'WCAG Accessibility Review'],
      featured: false,
      order: 5,
      coverImage: '/src/assets/images/digital_experience_web_1797299118203.jpg',
      summary:
        'Placeholder UI/UX web case study highlighting responsive product taxonomy, keyboard-accessible filtering, and calm checkout clarity.',
      deliverables: [
        'Sitemap & Navigation Architecture',
        'Desktop & Mobile Responsive UI',
        'Component States & Focus Specs',
        'Developer Handoff Documentation',
      ],
      accessibilityNotes:
        'Keyboard focus management for filter drawers and accessible mobile touch targets.',
      caseStudy: {
        overview: {
          purpose:
            'Placeholder UI/UX case study showing responsive web layout structure and component handoff rigor.',
          duration: 'Placeholder Scope',
          role: 'UI/UX & Web Designer',
          team: 'Concept / Placeholder Showcase',
          contextNote: 'Placeholder Notice: Prepared for real web product UI deliverables.',
        },
        problem: {
          statement:
            'Illustrates simplifying cluttered storefront navigation and unclear checkout flows into calm editorial screens.',
          painPoints: [
            'Competing badges and overlays on product tiles.',
            'Complex nested navigation menus on mobile.',
          ],
        },
        research: {
          methods: ['Heuristic usability review and responsive grid benchmarking.'],
          insights: ['Calm metadata and predictable 4/2-column grids improve visual scanning speed.'],
        },
        strategy: {
          direction:
            'Replace visual noise with clear material summaries, keyboard-friendly filters, and transparent checkout.',
          priorities: ['Single-row navigation', 'Consistent card anatomy across breakpoints'],
        },
        process: {
          iaSummary: 'Simplified collection structure paired with faceted material filtering.',
          userFlowSteps: [
            '01. Browse Collection Grid',
            '02. Filter by Material',
            '03. Inspect Specifications',
            '04. Express Cart Drawer',
          ],
          wireframeNotes: ['Designed responsive layouts at 1440px, 768px, and 375px breakpoints.'],
        },
        design: {
          visualDirection: 'Warm neutral studio photography framed by crisp 1px structural dividers.',
          designSystemTokens: [
            { label: 'Page Canvas', value: '#FFFFFF' },
            { label: 'Ink Primary', value: '#191F28' },
            { label: 'Border Hairline', value: '#E5E8EB' },
            { label: 'Max Width', value: '1200px' },
          ],
          keyHighlights: ['Documented hover, focus-visible, and empty filter states for build.'],
        },
        validation: {
          approach: 'Placeholder validation block — replace with live QA and user session findings.',
          findings: ['Placeholder for responsive breakpoint QA notes.'],
          iterations: ['Placeholder for mobile touch-target refinements.'],
        },
        outcome: {
          summary: 'Reusable UI/UX web case study template ready for production assets.',
          learnings: ['Early design-token alignment simplifies responsive engineering handoff.'],
          nextSteps: ['Replace placeholder assets with final product UI screens.'],
        },
      },
    },
    {
      id: 'proj-gd-launch',
      slug: 'seasonal-product-launch-system',
      published: false,
      title: 'Seasonal Hardware & Lifestyle Launch',
      category: 'Graphic Design',
      graphicCategory: 'Product Launch Campaigns',
      workScope: 'Commercial Work',
      aspectOrientation: 'landscape',
      projectType: 'Commercial Work · Product Launch Campaigns',
      subtitle: 'Launch Key Visuals & Multi-Channel Rollout',
      year: 'Placeholder',
      role: 'Lead Graphic Designer',
      timeline: 'Commercial Work · Replaceable Asset Slot',
      tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Figma'],
      featured: true,
      order: 6,
      coverImage: '',
      summary:
        'A cohesive visual launch system uniting hero key visuals, digital announcement frames, and retail point-of-sale materials.',
      deliverables: [
        'Primary Launch Key Visuals',
        'Web & Mobile Announcement Banners',
        'Retail Display Signage Specs',
        'Launch Typography & Grid Rules',
      ],
      designObjectives: [
        'Establish immediate product focus through high-contrast editorial typography and generous negative space.',
        'Maintain visual continuity across desktop hero banners, in-store displays, and mobile announcement cards.',
        'Build modular template layers for rapid localization and seasonal SKU updates.',
        'Separate commercial hierarchy clearly without overcrowding promotional frames.',
      ],
      campaignApplications: [
        '01. Desktop Hero Launch Banner (16:9)',
        '02. Mobile Storefront Reveal Card (4:5)',
        '03. Retail Display Counter Card (A3)',
        '04. Press & Partner Media Kit Covers',
      ],
      accessibilityNotes:
        'Type scale and color contrast checked across light and dark background plates for legible mobile reading.',
      caseStudy: {
        overview: {
          purpose:
            'Commercial launch design framework demonstrating how a single hero visual direction scales coherently from wide digital storefronts to physical retail touchpoints.',
          duration: 'Commercial Work Showcase',
          role: 'Lead Graphic Designer',
          team: 'Brand & Marketing Collaboration',
          contextNote:
            'Replaceable Placeholder Asset: Prepared for original launch key visuals and photography—no fabricated client names, testimonials, or performance metrics included.',
        },
        problem: {
          statement:
            'Product launches often suffer from fragmented visuals when web, retail, and social teams adapt artwork without a unified typographic and crop system.',
          painPoints: [
            'Inconsistent headline placement across horizontal and vertical campaign formats.',
            'Overcrowded product callouts competing with focal product photography.',
          ],
        },
        research: {
          methods: ['Format crop matrix audit across desktop, mobile, and retail signage dimensions.'],
          insights: ['Anchoring a single focal image with quiet metadata yields higher visual authority.'],
        },
        strategy: {
          direction:
            'Pair a deep charcoal studio canvas with structured Swiss-Korean grid proportions and clear product hierarchy.',
          priorities: ['Focal object clarity', 'Unified headline-to-margin ratio'],
        },
        process: {
          iaSummary:
            'Master key visual constructed on a 12-column horizontal and 6-column vertical grid for rapid multi-channel export.',
          userFlowSteps: [
            'Hero Key Visual',
            'Digital Announcement',
            'Retail Spec Sheet',
            'Channel Export Matrix',
          ],
          wireframeNotes: ['Replace placeholder plates with final studio photography or rendered key visuals.'],
        },
        design: {
          visualDirection:
            'Contemporary Korean editorial minimalism with deep neutral framing, crisp hairline structure, and restrained focal contrast.',
          designSystemTokens: [
            { label: 'Canvas Tone', value: '#101828 / #FFFFFF' },
            { label: 'Primary Ratio', value: '16:10 Hero' },
            { label: 'Grid Margin', value: '8% Outer Safe' },
            { label: 'Classification', value: 'Commercial Work' },
          ],
          keyHighlights: ['Structured for immediate swap-in of original campaign photography.'],
        },
        validation: {
          approach: 'Template ready for press-check notes and asset review upon final artwork upload.',
          findings: ['Placeholder slot awaiting final production review.'],
          iterations: ['Placeholder slot awaiting final production refinement.'],
        },
        outcome: {
          summary:
            'Ready-to-present product launch campaign case study uniting wide key visuals, vertical mobile crops, and clean campaign documentation.',
          learnings: ['Consistent safe margins keep headlines crisp across every screen ratio.'],
          nextSteps: ['Upload final campaign visuals via Portfolio Admin when ready.'],
        },
      },
    },
    {
      id: 'proj-gd-ecommerce',
      slug: 'ecommerce-promotional-architecture',
      published: false,
      title: 'Storefront & Seasonal Commerce System',
      category: 'Graphic Design',
      graphicCategory: 'E-commerce & Digital Campaigns',
      workScope: 'Commercial Work',
      aspectOrientation: 'portrait',
      projectType: 'Commercial Work · E-commerce & Digital Campaigns',
      subtitle: 'Digital Storefront Banners & Lookbook Grids',
      year: 'Placeholder',
      role: 'Graphic & Digital Campaign Designer',
      timeline: 'Commercial Work · Replaceable Asset Slot',
      tools: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator'],
      featured: false,
      order: 7,
      coverImage: '',
      summary:
        'Digital commerce campaign architecture spanning storefront hero graphics, seasonal promotion tiles, and mobile-first lookbook modules.',
      deliverables: [
        'Storefront Hero & Category Banners',
        'Mobile Lookbook Promotional Strips',
        'Collection Feature Cards',
        'Responsive Crop Guidelines',
      ],
      designObjectives: [
        'Organize seasonal collection highlights so shoppers scan product themes effortlessly.',
        'Eliminate noisy promotional stickers in favor of calm typographic balance.',
        'Ensure mobile portrait banners preserve crisp legibility on compact viewports.',
        'Standardize reusable Figma/Photoshop master frames for recurring seasonal drops.',
      ],
      campaignApplications: [
        '01. Homepage Promotional Hero (Desktop & Mobile)',
        '02. Collection Landing Header Graphics',
        '03. Vertical Lookbook Strip Tiles (3:4)',
        '04. Checkout & Cross-Sell Feature Cards',
      ],
      accessibilityNotes:
        'High-contrast editorial copy zones separated cleanly from background imagery for mobile readability.',
      caseStudy: {
        overview: {
          purpose:
            'Commercial digital campaign system designed to bring editorial polish and calm clarity to seasonal e-commerce promotions.',
          duration: 'Commercial Work Showcase',
          role: 'Graphic & Digital Campaign Designer',
          team: 'Digital Merchandising & Design',
          contextNote:
            'Replaceable Placeholder Asset: Ready for original e-commerce banners and lookbook imagery—zero invented sales figures or client claims.',
        },
        problem: {
          statement:
            'Dense promotional calendars often result in mismatched banners that clutter the storefront experience.',
          painPoints: [
            'Competing promotional badges fighting for user attention.',
            'Text overlays clipping when scaled down to mobile portrait proportions.',
          ],
        },
        research: {
          methods: ['Viewport legibility audit across desktop 1440px and mobile 375px commerce screens.'],
          insights: ['Dedicating clear negative space for titles outperforms floating starburst graphics.'],
        },
        strategy: {
          direction:
            'Structure digital campaign graphics using crisp neutral framing and disciplined two-tier typographic labels.',
          priorities: ['Mobile portrait readiness', 'Clean storefront integration'],
        },
        process: {
          iaSummary:
            'Built paired desktop landscape and mobile portrait templates sharing consistent baseline spacing.',
          userFlowSteps: [
            'Storefront Hero',
            'Collection Grid',
            'Mobile Lookbook',
            'Seasonal Archive',
          ],
          wireframeNotes: ['Ready for high-resolution storefront screenshots and product lookbooks.'],
        },
        design: {
          visualDirection:
            'Clean off-white studio surfaces with structured hairline dividers and crisp display typography.',
          designSystemTokens: [
            { label: 'Plate Aspect', value: '3:4 Portrait' },
            { label: 'Surface Base', value: '#F5F7FA' },
            { label: 'Accent Rule', value: '#315EFB' },
            { label: 'Classification', value: 'Commercial Work' },
          ],
          keyHighlights: ['Prepared to house real commercial storefront banners cleanly.'],
        },
        validation: {
          approach: 'Placeholder validation section ready for live storefront QA notes.',
          findings: ['Placeholder for desktop and mobile banner readability checks.'],
          iterations: ['Placeholder for typographic weight refinements.'],
        },
        outcome: {
          summary:
            'Structured e-commerce graphic design presentation highlighting calm visual merchandising and responsive campaign templates.',
          learnings: ['Designing mobile portrait banners first prevents awkward text scaling later.'],
          nextSteps: ['Upload real seasonal e-commerce campaign artwork via Portfolio Admin.'],
        },
      },
    },
    {
      id: 'proj-gd-social',
      slug: 'modular-editorial-social-grid',
      published: false,
      title: 'Modular Editorial Social Grid',
      category: 'Graphic Design',
      graphicCategory: 'Social Media Design',
      workScope: 'Commercial Work',
      aspectOrientation: 'landscape',
      projectType: 'Commercial Work · Social Media Design',
      subtitle: 'Multi-Slide Carousel & Feed Storytelling',
      year: 'Placeholder',
      role: 'Visual & Social Systems Designer',
      timeline: 'Commercial Work · Replaceable Asset Slot',
      tools: ['Figma', 'Adobe Illustrator', 'Adobe Photoshop'],
      featured: false,
      order: 8,
      coverImage: '',
      summary:
        'Editorial social media design system crafted for multi-slide product storytelling, seasonal spotlights, and cohesive feed rhythm.',
      deliverables: [
        'Carousel Storytelling Templates',
        'Feed Rhythm & Grid Guidelines',
        'Story & Vertical Motion Stills',
        'Typography Overlay System',
      ],
      designObjectives: [
        'Craft sequential carousel frames that guide readers smoothly from hook slide to closing takeaway.',
        'Maintain recognizable brand identity across portrait feeds, square tiles, and vertical stories.',
        'Balance editorial whitespace so text slides remain calm and scannable on mobile screens.',
        'Build an adaptable system for announcements, product highlights, and behind-the-scenes culture.',
      ],
      campaignApplications: [
        '01. 5-Slide Editorial Carousel Sequence',
        '02. Vertical Story Series (9:16)',
        '03. Product Spotlight Feed Frames',
        '04. Grid Continuity Overview Sheet',
      ],
      accessibilityNotes:
        'Minimum body copy sizing tuned for comfortable handheld mobile reading without zooming.',
      caseStudy: {
        overview: {
          purpose:
            'Commercial social media design showcase presenting cohesive carousel storytelling and structured feed templates.',
          duration: 'Commercial Work Showcase',
          role: 'Visual & Social Systems Designer',
          team: 'Brand & Content Team',
          contextNote:
            'Replaceable Placeholder Asset: Ready for original social media carousels and campaign stills—no fabricated engagement numbers.',
        },
        problem: {
          statement:
            'Daily social publishing frequently sacrifices visual cohesion when each post is designed in isolation.',
          painPoints: [
            'Inconsistent font scales across carousel slides.',
            'Visual fatigue from repetitive, heavy graphic templates.',
          ],
        },
        research: {
          methods: ['Mobile feed cadence review and thumb-scroll readability checks.'],
          insights: ['Alternating photographic frames with quiet typographic slides sustains reader attention.'],
        },
        strategy: {
          direction:
            'Create an alternating editorial feed grid balancing full-bleed visuals and structured typographic pause frames.',
          priorities: ['Readable slide pacing', 'Repeatable grid rhythm'],
        },
        process: {
          iaSummary: 'Master social kit structured across Cover, Narrative, Detail, and Closing frames.',
          userFlowSteps: [
            'Hook Cover Frame',
            'Editorial Narrative',
            'Detail Close-Up',
            'Closing Prompt',
          ],
          wireframeNotes: ['Prepared for full multi-slide carousel imagery and feed preview grids.'],
        },
        design: {
          visualDirection:
            'Soft blue-tinted highlights balanced with neutral studio plates and clear modular margins.',
          designSystemTokens: [
            { label: 'Plate Aspect', value: '4:3 Overview' },
            { label: 'Feed Frame', value: '4:5 / 9:16' },
            { label: 'Tone', value: '#EDF2FF / #191F28' },
            { label: 'Classification', value: 'Commercial Work' },
          ],
          keyHighlights: ['Designed to present sequential social slides cleanly in one gallery view.'],
        },
        validation: {
          approach: 'Placeholder validation section ready for post-launch editorial review notes.',
          findings: ['Placeholder for mobile legibility observations.'],
          iterations: ['Placeholder for slide pacing refinements.'],
        },
        outcome: {
          summary:
            'Clean social media graphic system presentation demonstrating storytelling structure across multi-frame sequences.',
          learnings: ['Restraint and whitespace make brand content stand out in crowded feeds.'],
          nextSteps: ['Replace placeholders with original social carousel graphics.'],
        },
      },
    },
    {
      id: 'proj-gd-email',
      slug: 'lifecycle-editorial-email-system',
      published: false,
      title: 'Lifecycle & Editorial Dispatch System',
      category: 'Graphic Design',
      graphicCategory: 'Email Marketing',
      workScope: 'Commercial Work',
      aspectOrientation: 'portrait',
      projectType: 'Commercial Work · Email Marketing',
      subtitle: 'Modular Newsletter & Product Dispatch Layouts',
      year: 'Placeholder',
      role: 'Digital & Email Designer',
      timeline: 'Commercial Work · Replaceable Asset Slot',
      tools: ['Figma', 'Adobe Photoshop', 'Responsive HTML Grid'],
      featured: false,
      order: 9,
      coverImage: '',
      summary:
        'Modular email marketing design system prioritizing clear visual hierarchy, dark/light inbox resilience, and readable editorial pacing.',
      deliverables: [
        'Modular Newsletter Component Library',
        'Product Dispatch & Launch Templates',
        'Header Visual & CTA Hierarchy',
        'Desktop & Mobile Inbox Previews',
      ],
      designObjectives: [
        'Simplify long-form email announcements into scannable editorial blocks.',
        'Ensure single-column mobile stacking keeps headlines, imagery, and CTAs clear.',
        'Pair custom hero graphics with live web-safe text rather than image-only email slices.',
        'Maintain strong contrast in both standard light and inverted dark email clients.',
      ],
      campaignApplications: [
        '01. Welcome & Brand Story Dispatch',
        '02. Seasonal Collection Editorial Newsletter',
        '03. Product Update Feature Email',
        '04. Event Invitation & Reminder Template',
      ],
      accessibilityNotes:
        'Live-text typography hierarchy and minimum 44px touch-friendly CTA buttons across mobile mail apps.',
      caseStudy: {
        overview: {
          purpose:
            'Commercial email marketing design system translating editorial magazine clarity into clean, responsive inbox communication.',
          duration: 'Commercial Work Showcase',
          role: 'Digital & Email Designer',
          team: 'Lifecycle & Brand Design',
          contextNote:
            'Replaceable Placeholder Asset: Prepared for original email campaign captures—no fabricated open rates or click metrics.',
        },
        problem: {
          statement:
            'Image-heavy promotional emails frequently break across mail clients and overwhelm readers with competing CTAs.',
          painPoints: [
            'Illegible text baked inside flattened promotional graphics.',
            'Cluttered multi-column layouts breaking awkwardly on mobile screens.',
          ],
        },
        research: {
          methods: ['Inbox client rendering audit and single-column hierarchy benchmarking.'],
          insights: ['One primary focal story followed by compact secondary rows improves visual flow.'],
        },
        strategy: {
          direction:
            'Design crisp 600px modular email blocks combining one lead graphic header with spacious live-text sections.',
          priorities: ['Single-column clarity', 'High-contrast CTA focus'],
        },
        process: {
          iaSummary: 'Modular stack comprising Header, Feature Visual, Editorial Body, Grid Pair, and Footer.',
          userFlowSteps: [
            'Header Visual',
            'Primary Story',
            '2-Up Feature Row',
            'Clear Primary CTA',
          ],
          wireframeNotes: ['Prepared for desktop and mobile inbox mockup screenshots.'],
        },
        design: {
          visualDirection:
            'Crisp white canvas, subtle cool-gray structural dividers, and focused cobalt action buttons.',
          designSystemTokens: [
            { label: 'Plate Aspect', value: '3:4 Portrait' },
            { label: 'Mail Width', value: '600px Modular' },
            { label: 'Accent Action', value: '#315EFB' },
            { label: 'Classification', value: 'Commercial Work' },
          ],
          keyHighlights: ['Built for easy module swapping across weekly and seasonal campaigns.'],
        },
        validation: {
          approach: 'Placeholder validation section ready for email client render check notes.',
          findings: ['Placeholder for mobile mail app readability notes.'],
          iterations: ['Placeholder for padding and line-height adjustments.'],
        },
        outcome: {
          summary:
            'Structured email marketing portfolio showcase demonstrating clean inbox hierarchy and reusable template craft.',
          learnings: ['Treating emails like calm mini-editorials elevates brand trust immediately.'],
          nextSteps: ['Upload real newsletter captures via Portfolio Admin.'],
        },
      },
    },
    {
      id: 'proj-gd-print',
      slug: 'korean-studio-editorial-monograph',
      published: false,
      title: 'Monograph & Exhibition Print Series',
      category: 'Graphic Design',
      graphicCategory: 'Print & Editorial Design',
      workScope: 'Self-Initiated Concept Project',
      aspectOrientation: 'landscape',
      projectType: 'Self-Initiated Concept Project · Print & Editorial Design',
      subtitle: 'Editorial Spreads, Poster Grid & Bilingual Typography',
      year: 'Concept',
      role: 'Editorial & Print Designer',
      timeline: 'Self-Initiated Concept Project',
      tools: ['Adobe InDesign', 'Adobe Illustrator', 'Bilingual Type System'],
      featured: false,
      order: 10,
      coverImage: '',
      summary:
        'Self-initiated editorial print exploration pairing contemporary Korean studio pacing with Swiss typographic grid discipline across spreads and posters.',
      deliverables: [
        'Editorial Publication Spreads',
        'Large-Format Poster Layout Grid',
        'English / Korean Type Pairing Rules',
        'Print Margin & Folio Specifications',
      ],
      designObjectives: [
        'Harmonize Latin (Manrope) and Hangul (Pretendard) baseline metrics inside structured editorial spreads.',
        'Explore generous paper margins and asymmetric column tension inspired by Seoul design studios.',
        'Translate a static poster grid cleanly into folded booklet and exhibition prospectus formats.',
        'Test subtle monochrome and single-spot cobalt ink contrast across tactile paper stocks.',
      ],
      campaignApplications: [
        '01. Saddle-Stitched Exhibition Booklet Spreads',
        '02. A1 Typographic Poster Series',
        '03. Gallery Wayfinding & Title Wall Graphics',
        '04. Printed Postcard & Invitation Suite',
      ],
      accessibilityNotes:
        'Careful optical kerning, generous leading, and strong ink contrast tested across print proof scales.',
      caseStudy: {
        overview: {
          purpose:
            'Self-initiated concept project investigating contemporary Korean editorial book design, bilingual type pairing, and Swiss spatial rhythm.',
          duration: 'Self-Initiated Concept Project',
          role: 'Editorial & Print Designer',
          team: 'Independent Studio Study',
          contextNote:
            'Self-Initiated Concept Project: Replaceable placeholder plates created to showcase print and editorial layout craft without invented client claims.',
        },
        problem: {
          statement:
            'Bilingual English and Korean publications frequently feel disjointed when Latin and Hangul typefaces share mismatched weights and line heights.',
          painPoints: [
            'Optical weight imbalance between English sans-serif headings and Korean body copy.',
            'Overly dense page margins reducing editorial breathing room.',
          ],
        },
        research: {
          methods: ['Contemporary Korean monograph pacing study and bilingual optical scale tests.'],
          insights: ['Adjusting Hangul tracking slightly tighter while opening line-height creates calm harmony.'],
        },
        strategy: {
          direction:
            'Anchor every spread on a 6-column baseline grid with deliberate asymmetric white columns.',
          priorities: ['Optical bilingual balance', 'Generous archival margins'],
        },
        process: {
          iaSummary: 'Developed master InDesign spread grids from cover folio through index tables.',
          userFlowSteps: [
            'Baseline Grid',
            'Bilingual Type Spec',
            'Asymmetric Spreads',
            'Poster Adaptation',
          ],
          wireframeNotes: ['Ready for physical print photography or flat-lay editorial spreads.'],
        },
        design: {
          visualDirection:
            'Archival paper tones, charcoal ink, restrained single-spot cobalt accents, and sharp structural lines.',
          designSystemTokens: [
            { label: 'Plate Aspect', value: '4:3 Landscape' },
            { label: 'Scripts', value: 'EN + KO Paired' },
            { label: 'Print Grid', value: '6-Col Asymmetric' },
            { label: 'Classification', value: 'Concept Project' },
          ],
          keyHighlights: ['Bridges print editorial craft directly with digital typography systems.'],
        },
        validation: {
          approach: 'Self-initiated print proof and optical scale critique.',
          findings: ['Placeholder for physical paper stock and print proof notes.'],
          iterations: ['Placeholder for folio margin refinements.'],
        },
        outcome: {
          summary:
            'Conceptual editorial monograph showcase ready for studio book photography and high-resolution poster plates.',
          learnings: ['Print grid discipline sharpens digital layout pacing and typographic restraint.'],
          nextSteps: ['Add photographed print mockups when final proofs are produced.'],
        },
      },
    },
    {
      id: 'proj-gd-artdir',
      slug: 'light-surface-material-direction',
      published: false,
      title: 'Light, Surface & Material Direction',
      category: 'Graphic Design',
      graphicCategory: 'Creative Art Direction',
      workScope: 'Self-Initiated Concept Project',
      aspectOrientation: 'portrait',
      projectType: 'Self-Initiated Concept Project · Creative Art Direction',
      subtitle: 'Studio Photography Direction & Visual Mood System',
      year: 'Concept',
      role: 'Art Director & Visual Designer',
      timeline: 'Self-Initiated Concept Project',
      tools: ['Art Direction', 'Studio Lighting Specs', 'Adobe Photoshop', 'Figma'],
      featured: false,
      order: 11,
      coverImage: '',
      summary:
        'Self-initiated creative art direction study defining studio lighting, tactile surface contrast, framing geometry, and color grading before production.',
      deliverables: [
        'Visual Mood & Lighting Direction',
        'Camera Framing & Crop Guides',
        'Surface & Prop Material Palette',
        'Campaign Color Grading Specs',
      ],
      designObjectives: [
        'Establish a cohesive photographic point of view centered on crisp directional light and architectural shadows.',
        'Define portrait and landscape crop rules so photography aligns cleanly with editorial headlines.',
        'Pair cool stone, brushed aluminum, and deep navy backdrops without visual noise.',
        'Create clear pre-production direction decks for seamless collaboration with photographers and stylists.',
      ],
      campaignApplications: [
        '01. Studio Lighting & Shadow Study Plates',
        '02. Tactile Material & Prop Board',
        '03. Editorial Portrait Crop Guidelines',
        '04. Pre-Production Art Direction Deck',
      ],
      accessibilityNotes:
        'Shot framing preserves dedicated low-contrast negative space zones whenever type overlays are required.',
      caseStudy: {
        overview: {
          purpose:
            'Self-initiated art direction concept establishing repeatable studio lighting, composition, and material curation principles.',
          duration: 'Self-Initiated Concept Project',
          role: 'Art Director & Visual Designer',
          team: 'Independent Creative Direction',
          contextNote:
            'Self-Initiated Concept Project: Replaceable visual plates prepared for original studio photography and mood boards.',
        },
        problem: {
          statement:
            'Without pre-defined framing and lighting rules, campaign shoots often produce visually disconnected assets.',
          painPoints: [
            'Inconsistent shadow direction and white balance across campaign images.',
            'Lack of intentional negative space for editorial typography.',
          ],
        },
        research: {
          methods: ['Minimalist studio lighting studies and architectural composition mapping.'],
          insights: ['Consistent side-lit geometry brings cohesion across diverse object categories.'],
        },
        strategy: {
          direction:
            'Unify still-life and digital compositions around sculptural light, cool neutrals, and deliberate framing.',
          priorities: ['Directional light consistency', 'Type-safe negative space'],
        },
        process: {
          iaSummary: 'Structured direction deck moving from Lighting Study -> Material Palette -> Crop Spec.',
          userFlowSteps: [
            'Lighting Concept',
            'Material Study',
            'Framing Matrix',
            'Color Calibration',
          ],
          wireframeNotes: ['Prepared for original studio photography series and behind-the-scenes contact sheets.'],
        },
        design: {
          visualDirection:
            'Deep charcoal studio contrast, sculptural highlights, and disciplined minimalist composition.',
          designSystemTokens: [
            { label: 'Plate Aspect', value: '3:4 Portrait' },
            { label: 'Lighting', value: 'Directional Side' },
            { label: 'Palette', value: 'Navy / Slate / Chrome' },
            { label: 'Classification', value: 'Concept Project' },
          ],
          keyHighlights: ['Demonstrates pre-production creative direction rigor from concept to final crop.'],
        },
        validation: {
          approach: 'Self-initiated composition and tonal consistency review.',
          findings: ['Placeholder for lighting test observations.'],
          iterations: ['Placeholder for crop ratio refinements.'],
        },
        outcome: {
          summary:
            'Editorial creative art direction concept built to house original still-life and campaign photography.',
          learnings: ['Clear art direction decisions upfront eliminate costly post-production fixes.'],
          nextSteps: ['Populate plates with original studio shoot photographs via Portfolio Admin.'],
        },
      },
    },
    {
      id: 'proj-bp-01',
      slug: 'beauty-skincare',
      published: true,
      projectNumber: '01',
      title: 'PIPULU',
      category: 'Branding',
      projectType: 'Beauty & Cosmetics',
      shortLabels: 'Brand Identity · Packaging Design · Art Direction',
      subtitle: 'Botanical Skincare Identity & Vessel Packaging',
      year: '2026',
      role: 'Brand & Packaging Designer',
      timeline: 'In Progress',
      tools: ['Adobe Illustrator', 'Adobe InDesign', 'Figma'],
      featured: true,
      order: 12,
      coverImage: '/assets/aistudio/Pipulu_Cherry_Lip_Tint_Hero_Banner_clean.png',
      summary:
        'Visual identity, typographic hierarchy, and tactile container packaging system crafted for a minimalist beauty and skincare line.',
      deliverables: [
        'Wordmark & Brand Guidelines',
        'Primary & Secondary Packaging Dielines',
        'Label Typography & Ingredient System',
        'Art Direction Specifications',
      ],
      accessibilityNotes:
        'Structured label typography with clear hierarchy and legible contrast across frosted glass and matte carton surfaces.',
      caseStudy: {
        overview: {
          purpose:
            'Establish a calm, refined brand identity and packaging architecture for a beauty and skincare collection, uniting primary vessels and outer cartons under one disciplined visual system.',
          duration: 'In Progress',
          role: 'Brand & Packaging Designer',
          team: 'Concept & Visual Development',
          contextNote:
            'Concept & visual development in progress — final photography and physical packaging documentation will be added once production assets are finalized.',
        },
        problem: {
          statement:
            'Beauty and skincare packaging often crowds small cylindrical labels with competing claims, obscuring product clarity.',
          painPoints: [
            'Limited printable surface area across serums, cleansers, and refill bottles.',
            'Maintaining visual recognition across varied vessel proportions and outer cartons.',
          ],
        },
        research: {
          methods: ['Category shelf audit and tactile paper/glass material benchmarking.'],
          insights: ['Restrained editorial typography and clean negative space establish quiet authority.'],
        },
        strategy: {
          direction:
            'Anchor the brand in neutral stone tones, crisp sans-serif typography, and modular front-panel zoning.',
          priorities: ['Scalable label grid', 'Cohesive vessel-to-carton alignment'],
        },
        process: {
          iaSummary: 'Unified label hierarchy spanning Brand Mark, Product Name, Key Formulation, and Usage Specs.',
          userFlowSteps: [
            '01. Brand Positioning & Wordmark',
            '02. Vessel Proportion Grid',
            '03. Outer Carton Dielines',
            '04. Print & Foil Finishing Specs',
          ],
          wireframeNotes: ['Prepared for studio bottle photography and flat-lay carton spread documentation.'],
        },
        design: {
          visualDirection: 'Warm neutral stone palette, refined charcoal ink, and balanced editorial spacing.',
          designSystemTokens: [
            { label: 'Surface', value: '#F4F3F0' },
            { label: 'Primary Ink', value: '#191F28' },
            { label: 'Grid Base', value: 'Modular Label' },
            { label: 'Discipline', value: 'Branding & Packaging' },
          ],
          keyHighlights: ['Structured label system adapting cleanly across multiple SKU volumes.'],
        },
        validation: {
          approach: 'Legibility review across curved 30ml and 100ml container scales.',
          findings: ['Short-line ingredient labeling improves scan speed at handheld distance.'],
          iterations: ['Refined baseline spacing between product title and volume indicator.'],
        },
        outcome: {
          summary:
            'Foundational brand identity and packaging framework ready for physical prototyping and studio photography.',
          learnings: ['Disciplined typographic pacing translates effortlessly from physical labels to digital shelves.'],
          nextSteps: ['Complete final packaging renders and physical print proofs.'],
        },
      },
    },
    {
      id: 'proj-bp-02',
      slug: 'health-wellness',
      published: true,
      projectNumber: '02',
      title: 'INNO NUTRITION',
      category: 'Branding',
      projectType: 'Health & Wellness',
      shortLabels: 'Branding · Packaging Design',
      subtitle: 'Daily Supplement Identity & Modular Packaging',
      year: '2026',
      role: 'Brand & Packaging Designer',
      timeline: 'In Progress',
      tools: ['Adobe Illustrator', 'Adobe InDesign', 'Figma'],
      featured: true,
      order: 13,
      coverImage: '',
      summary:
        'Clean brand identity and structured packaging system built around everyday clarity, dosage legibility, and calm visual trust.',
      deliverables: [
        'Identity System & Symbol Construction',
        'Supplement Box & Bottle Architecture',
        'Dosage & Nutrition Information Grid',
        'Color-Coded SKU System',
      ],
      accessibilityNotes:
        'Tabular dosage figures and clear category coding designed for effortless daily readability.',
      caseStudy: {
        overview: {
          purpose:
            'Design a trustworthy identity and packaging architecture for a health and wellness line that prioritizes clear information hierarchy and calm shelf presence.',
          duration: 'In Progress',
          role: 'Brand & Packaging Designer',
          team: 'Concept & Visual Development',
          contextNote:
            'Concept & visual development in progress — final photography and packaging mockups will be added once assets are finalized.',
        },
        problem: {
          statement:
            'Wellness packaging frequently mixes clinical jargon with loud graphics, making daily routines feel overwhelming.',
          painPoints: [
            'Hard-to-scan dosage and active-ingredient tables.',
            'Lack of visual differentiation across multi-product daily regimens.',
          ],
        },
        research: {
          methods: ['Information hierarchy benchmarking across modern supplement packaging.'],
          insights: ['Grouping benefit, routine timing, and dosage into predictable zones builds immediate confidence.'],
        },
        strategy: {
          direction:
            'Combine cool mineral-slate neutrals with disciplined geometric coding for each formulation.',
          priorities: ['Clear dosage legibility', 'Unified multi-SKU packaging grid'],
        },
        process: {
          iaSummary: 'Modular front-and-back panel architecture separating brand cue, functional role, and clinical specs.',
          userFlowSteps: [
            '01. Symbol & Identity Core',
            '02. SKU Color Coding',
            '03. Information Table Grid',
            '04. Carton & Bottle Adaptation',
          ],
          wireframeNotes: ['Prepared for front-of-pack detail shots and dosage system diagrams.'],
        },
        design: {
          visualDirection: 'Crisp mineral surfaces, restrained typography, and geometric product markers.',
          designSystemTokens: [
            { label: 'Surface', value: '#F1F5F4' },
            { label: 'Primary Ink', value: '#191F28' },
            { label: 'Accent Cue', value: '#315EFB' },
            { label: 'Discipline', value: 'Branding & Packaging' },
          ],
          keyHighlights: ['Modular nutrition and routine labeling engineered for clear scanning.'],
        },
        validation: {
          approach: 'Scale check on regulatory and dosage typography.',
          findings: ['Tabular numeric alignment improves multi-row supplement fact comparison.'],
          iterations: ['Increased contrast on secondary routine timing indicators.'],
        },
        outcome: {
          summary:
            'Cohesive health and wellness packaging structure ready for final product visuals and print validation.',
          learnings: ['Clarity in packaging directly reflects UX information architecture principles.'],
          nextSteps: ['Finalize studio vessel visuals and packaging rollout assets.'],
        },
      },
    },
    {
      id: 'proj-bp-03',
      slug: 'food-beverage',
      published: true,
      projectNumber: '03',
      title: 'HUIRO',
      category: 'Branding',
      projectType: 'Food & Beverage',
      shortLabels: 'Brand Identity · Packaging · Graphic System',
      subtitle: 'Artisanal Beverage Identity & Label Architecture',
      year: '2026',
      role: 'Brand & Packaging Designer',
      timeline: 'In Progress',
      tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Adobe InDesign'],
      featured: true,
      order: 14,
      coverImage: '/assets/aistudio/___HUIRO_Tea_at_Dawn_3f9ed300.png',
      summary:
        'Distinctive visual identity, custom wordmark, and tactile label architecture tailored for a contemporary food and beverage range.',
      deliverables: [
        'Custom Wordmark & Flavor Badging',
        'Can & Bottle Wrap-Around Labels',
        'Outer Multipack Carrier Design',
        'Shelf & Menu Point-of-Sale Specs',
      ],
      accessibilityNotes:
        'High-contrast flavor distinction and clear allergen/ingredient layout across curved and flat packaging.',
      caseStudy: {
        overview: {
          purpose:
            'Create an expressive yet disciplined visual identity and packaging system for a food and beverage collection spanning bottles, cans, and multipack carriers.',
          duration: 'In Progress',
          role: 'Brand & Packaging Designer',
          team: 'Concept & Visual Development',
          contextNote:
            'Concept & visual development in progress — final product photography and print spreads will be added once assets are finalized.',
        },
        problem: {
          statement:
            'Food and beverage ranges must stand out from a distance while communicating flavor profile and origin clearly up close.',
          painPoints: [
            'Flavor variants blending together on refrigerated shelves.',
            'Wrap-around labels distorting focal typography on cylindrical cans.',
          ],
        },
        research: {
          methods: ['Shelf-distance recognition study and cylindrical wrap legibility tests.'],
          insights: ['Dedicated flavor band framing paired with bold wordmark contrast improves instant recall.'],
        },
        strategy: {
          direction:
            'Balance warm paper-inspired label textures with sharp structural bands and custom typographic rhythm.',
          priorities: ['Shelf-distance wordmark clarity', 'Consistent flavor coding'],
        },
        process: {
          iaSummary: 'Wrap-around label grid aligning front hero lockup, tasting notes, and barcode/nutrition panel.',
          userFlowSteps: [
            '01. Custom Wordmark Studies',
            '02. Flavor Palette & Banding',
            '03. Wrap-Around Print Grid',
            '04. Multipack Carrier Layout',
          ],
          wireframeNotes: ['Prepared for chilled vessel photography and flat label specification sheets.'],
        },
        design: {
          visualDirection: 'Warm archival ground, crisp charcoal ink, and disciplined flavor accent rules.',
          designSystemTokens: [
            { label: 'Surface', value: '#F7F5F2' },
            { label: 'Primary Ink', value: '#191F28' },
            { label: 'Accent Tone', value: '#315EFB' },
            { label: 'Discipline', value: 'Branding & Packaging' },
          ],
          keyHighlights: ['Balanced front-panel focal mark designed for curved packaging surfaces.'],
        },
        validation: {
          approach: 'Cylindrical circumference wrap check for primary lockup framing.',
          findings: ['Restricting primary title width to 34% of label arc keeps edges crisp head-on.'],
          iterations: ['Tightened spacing across tasting note descriptors for cleaner balance.'],
        },
        outcome: {
          summary:
            'Flexible food and beverage brand system ready for production packaging visuals.',
          learnings: ['Respecting physical cylinder curvature early prevents awkward graphic distortion.'],
          nextSteps: ['Complete beverage vessel mockups and final packaging suite.'],
        },
      },
    },
    {
      id: 'proj-bp-04',
      slug: 'sports-lifestyle',
      published: true,
      projectNumber: '04',
      title: 'SHIFT',
      category: 'Branding',
      projectType: 'Art & Culture',
      shortLabels: 'Visual Identity · Editorial Design · Motion Graphics',
      subtitle: 'Performance Gear Identity, Packaging & Hangtags',
      year: '2026',
      role: 'Brand & Visual Systems Designer',
      timeline: 'In Progress',
      tools: ['Adobe Illustrator', 'Figma', 'Adobe InDesign'],
      featured: true,
      order: 15,
      coverImage: '/assets/aistudio/SHIFT_01_Main_Visual_3bca0a57.png',
      summary:
        'Dynamic identity system, modular equipment packaging, and garment hangtag architecture uniting performance utility with modern lifestyle aesthetics.',
      deliverables: [
        'Performance Monogram & Wordmark',
        'Equipment Box & Sleeve Packaging',
        'Woven Label & Hangtag System',
        'Modular Spec & Sizing Graphics',
      ],
      accessibilityNotes:
        'High-contrast technical size tables and tactile icon markers engineered for fast retail scanning.',
      caseStudy: {
        overview: {
          purpose:
            'Build an athletic yet refined brand system and packaging suite for a sports and lifestyle label covering hard-goods boxes, woven tags, and technical spec cards.',
          duration: 'In Progress',
          role: 'Brand & Visual Systems Designer',
          team: 'Concept & Visual Development',
          contextNote:
            'Concept & visual development in progress — final packaging photography and lookbook assets will be added once finalized.',
        },
        problem: {
          statement:
            'Sports packaging often relies on overly busy performance graphics that obscure technical sizing and material specs.',
          painPoints: [
            'Fragmented branding between hard-good boxes, hangtags, and care labels.',
            'Low legibility on technical dimension and sizing callouts.',
          ],
        },
        research: {
          methods: ['Athletic apparel tag architecture and hard-good box unboxing audit.'],
          insights: ['Technical precision and disciplined monochrome grids communicate performance credibility.'],
        },
        strategy: {
          direction:
            'Pair cool slate-blue studio surfaces with high-contrast modular grids and crisp numeric sizing cues.',
          priorities: ['Unified tag-to-box identity', 'Technical spec scannability'],
        },
        process: {
          iaSummary: 'Modular specification strip applied consistently across boxes, sleeves, and woven hangtags.',
          userFlowSteps: [
            '01. Geometric Symbol Craft',
            '02. Technical Spec Strip',
            '03. Box & Sleeve Dielines',
            '04. Hangtag & Label Suite',
          ],
          wireframeNotes: ['Prepared for studio packaging photos and woven label detail close-ups.'],
        },
        design: {
          visualDirection: 'Precision technical grids, cool neutral backgrounds, and cobalt performance accents.',
          designSystemTokens: [
            { label: 'Surface', value: '#F2F4F8' },
            { label: 'Primary Ink', value: '#191F28' },
            { label: 'Accent Mark', value: '#315EFB' },
            { label: 'Discipline', value: 'Branding & Packaging' },
          ],
          keyHighlights: ['Consistent technical specification grid spanning physical boxes and garment tags.'],
        },
        validation: {
          approach: 'Cross-format scale testing from 25mm woven labels to outer shipping sleeves.',
          findings: ['Simplified geometric mark holds crisp silhouette even at woven thread scale.'],
          iterations: ['Standardized padding around modular size and material spec cells.'],
        },
        outcome: {
          summary:
            'Structured sports and lifestyle branding and packaging system ready for physical asset photography.',
          learnings: ['Consistent numeric formatting anchors technical performance storytelling.'],
          nextSteps: ['Add final studio gear packaging photos and hangtag proofs.'],
        },
      },
    },
    {
      id: 'proj-uiux-01',
      slug: 'uiux-project-01',
      published: true,
      projectNumber: '01',
      title: 'Project 01',
      category: 'UI/UX Design',
      projectType: 'UI/UX Design',
      roleScope: 'Product & UI/UX Designer · End-to-End Concept',
      subtitle: 'Digital Product Architecture & Core Flows',
      year: '2026',
      role: 'Product & UI/UX Designer (Research, IA, Interface Design, Design System)',
      timeline: 'Topic Pending · Concept Slot',
      tools: ['Figma', 'Design Tokens', 'Interactive Prototyping'],
      featured: true,
      order: 16,
      coverImage: '',
      summary:
        'Full-length UI/UX product case study slot focused on end-to-end user flows, clear information hierarchy, and accessible interface systems. Final project topic to be defined.',
      deliverables: [
        'Problem Framing & User Research',
        'Information Architecture & Core Flows',
        'High-Fidelity Responsive Interface',
        'Component Library & Design Tokens',
      ],
      accessibilityNotes:
        'Designed with WCAG AA contrast ratios, clear focus states, and structured responsive typography.',
      caseStudy: {
        overview: {
          purpose:
            'Reserved UI/UX Design case study slot prepared to present end-to-end product thinking, user flow architecture, and high-craft interface systems once the final project topic is defined.',
          duration: 'Topic Pending',
          role: 'Product & UI/UX Designer (End-to-End Concept)',
          team: 'Independent Product Design',
          contextNote:
            'Project topic to be defined — this case study framework is prepared for upcoming UI/UX deliverables and interactive prototype documentation.',
        },
        problem: {
          statement:
            'Structured to frame a core user friction point, translate research observations into clear design priorities, and measure usability.',
          painPoints: [
            'Problem statement and user pain points will be documented upon topic selection.',
            'Key onboarding and task-completion friction areas to be mapped.',
          ],
        },
        research: {
          methods: ['Competitive UX audit and task-flow analysis (pending final topic).'],
          insights: ['User insights and synthesis notes will be added during discovery.'],
        },
        strategy: {
          direction:
            'Establish a calm, accessible interface hierarchy grounded in tokenized typography, color, and predictable navigation.',
          priorities: [
            '01. Clear information architecture and task prioritization',
            '02. Accessible high-contrast UI components',
          ],
        },
        process: {
          iaSummary: 'End-to-end UX structure moving from discovery and user flows into tokenized screens.',
          userFlowSteps: [
            '01. Problem & Discovery',
            '02. Information Architecture',
            '03. Wireframes & Flows',
            '04. High-Fidelity UI & Tokens',
          ],
          wireframeNotes: ['Ready for low-fidelity flow diagrams and high-fidelity prototype frames.'],
        },
        design: {
          visualDirection: 'Clean editorial layout, crisp white surfaces, and focused cobalt primary actions.',
          designSystemTokens: [
            { label: 'Canvas', value: '#FFFFFF' },
            { label: 'Secondary', value: '#F5F7FA' },
            { label: 'Accent', value: '#315EFB' },
            { label: 'Discipline', value: 'UI/UX Design' },
          ],
          keyHighlights: ['Prepared for interactive prototype captures and component specifications.'],
        },
        validation: {
          approach: 'Structured usability evaluation and accessibility review checklist.',
          findings: ['Usability findings will be documented once interactive testing concludes.'],
          iterations: ['Interface refinements will be recorded alongside before/after flows.'],
        },
        outcome: {
          summary:
            'Dedicated UI/UX case study page prepared for final product screens, prototype walkthroughs, and design learnings.',
          learnings: ['Design process documentation will be updated alongside final deliverables.'],
          nextSteps: ['Define final project topic and populate interactive UI screens.'],
        },
      },
    },
    {
      id: 'proj-uiux-02',
      slug: 'uiux-project-02',
      published: true,
      projectNumber: '02',
      title: 'Project 02',
      category: 'UI/UX Design',
      projectType: 'UI/UX Design',
      roleScope: 'Product & UI/UX Designer · Design System & Flows',
      subtitle: 'Responsive Experience & Interaction Design',
      year: '2026',
      role: 'Product & UI/UX Designer (UX Strategy, UI Design, Prototyping)',
      timeline: 'Topic Pending · Concept Slot',
      tools: ['Figma', 'Responsive Grid', 'WCAG Contrast Review'],
      featured: true,
      order: 17,
      coverImage: '',
      summary:
        'Responsive UI/UX case study slot highlighting interaction clarity, component consistency, and cross-device workflow design. Final project topic to be defined.',
      deliverables: [
        'UX Strategy & Workflow Mapping',
        'Desktop & Mobile Responsive UI',
        'Interactive Prototype States',
        'Design System Documentation',
      ],
      accessibilityNotes:
        'Built around keyboard navigation clarity, readable type scales, and accessible touch targets.',
      caseStudy: {
        overview: {
          purpose:
            'Reserved UI/UX Design case study slot structured to showcase responsive interface design, component states, and interaction craft once the final project topic is defined.',
          duration: 'Topic Pending',
          role: 'Product & UI/UX Designer (Design System & Flows)',
          team: 'Independent Product Design',
          contextNote:
            'Project topic to be defined — this case study framework will house upcoming responsive UI deliverables and interaction flows.',
        },
        problem: {
          statement:
            'Structured to diagnose workflow friction across desktop and mobile experiences and streamline core user journeys.',
          painPoints: [
            'Primary user workflow bottlenecks to be mapped upon topic definition.',
            'Cross-device consistency and clarity criteria to be established.',
          ],
        },
        research: {
          methods: ['Heuristic UX benchmarking and responsive layout evaluation (pending final topic).'],
          insights: ['Research findings will be documented upon discovery completion.'],
        },
        strategy: {
          direction:
            'Unify desktop and mobile workflows through consistent design tokens, clear state feedback, and scannable layouts.',
          priorities: [
            '01. Cross-device responsive consistency',
            '02. Clear interaction feedback and component states',
          ],
        },
        process: {
          iaSummary: 'Structured workflow progression covering research synthesis, responsive wireframes, and final UI.',
          userFlowSteps: [
            '01. UX Strategy & Audit',
            '02. Cross-Device Flows',
            '03. Component States',
            '04. Prototype Walkthrough',
          ],
          wireframeNotes: ['Prepared for responsive breakpoint comparisons and interaction specs.'],
        },
        design: {
          visualDirection: 'Balanced whitespace, crisp hairline borders, and disciplined typographic hierarchy.',
          designSystemTokens: [
            { label: 'Canvas', value: '#FFFFFF' },
            { label: 'Surface Tint', value: '#EDF2FF' },
            { label: 'Accent', value: '#315EFB' },
            { label: 'Discipline', value: 'UI/UX Design' },
          ],
          keyHighlights: ['Prepared for full-width UI showcase frames and component documentation.'],
        },
        validation: {
          approach: 'Cross-device usability review and responsive layout validation.',
          findings: ['Testing observations will be recorded after prototype evaluation.'],
          iterations: ['Layout and interaction refinements will be documented here.'],
        },
        outcome: {
          summary:
            'Dedicated UI/UX case study page prepared for responsive product screens and system specifications.',
          learnings: ['Key learnings will be captured upon project completion.'],
          nextSteps: ['Define final project topic and upload final product UI assets.'],
        },
      },
    },
  ],
};
