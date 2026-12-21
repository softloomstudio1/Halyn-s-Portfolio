import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Compass,
  Laptop,
  LayoutGrid,
  MessageSquare,
  Mic,
  Moon,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Sun,
} from 'lucide-react';

type SlideId =
  | 'overview'
  | 'branding'
  | 'ai-onboarding'
  | 'cash-flow'
  | 'tfsa-rrsp'
  | 'fee-preview'
  | 'ai-copilot'
  | 'web-ecosystem'
  | 'campaign';

type ProductThemeMode = 'dark' | 'light';

interface SlideMeta {
  id: SlideId;
  number: string;
  label: string;
}

const SLIDES: SlideMeta[] = [
  { id: 'overview', number: '01', label: 'Showcase' },
  { id: 'branding', number: '02', label: 'Identity' },
  { id: 'ai-onboarding', number: '03', label: 'AI Onboarding' },
  { id: 'cash-flow', number: '04', label: 'Cash Flow' },
  { id: 'tfsa-rrsp', number: '05', label: 'TFSA & RRSP' },
  { id: 'fee-preview', number: '06', label: 'Fee Preview' },
  { id: 'ai-copilot', number: '07', label: 'AI Copilot' },
  { id: 'web-ecosystem', number: '08', label: 'Web & Marketing' },
  { id: 'campaign', number: '09', label: 'Campaign' },
];

const COLOR_TOKENS = [
  {
    id: 'deep-midnight',
    name: 'Deep Midnight',
    hex: '#04101F',
    role: 'Primary Dark Canvas & 3D Backdrop',
    textDark: false,
  },
  {
    id: 'midnight-navy',
    name: 'Midnight Navy',
    hex: '#101D32',
    role: 'Elevated Dark UI Card Surface',
    textDark: false,
  },
  {
    id: 'electric-blue',
    name: 'Electric Blue',
    hex: '#0062FF',
    role: 'Primary Brand Accent & Actions',
    textDark: false,
  },
  {
    id: 'nexora-blue',
    name: 'Nexora Blue',
    hex: '#386BFA',
    role: 'Core Cash Flow & Gradient Anchor',
    textDark: false,
  },
  {
    id: 'ice-blue',
    name: 'Ice Blue',
    hex: '#91C5FF',
    role: 'Subtle Highlight & Secondary Data',
    textDark: true,
  },
  {
    id: 'ai-mint',
    name: 'AI Mint',
    hex: '#36C9A0',
    role: 'Exclusive to AI Guidance & Positive Metrics',
    textDark: true,
  },
  {
    id: 'chrome-silver',
    name: 'Chrome Silver',
    hex: '#C3CCD9',
    role: 'Brushed Metallic Trim & Muted Labels',
    textDark: true,
  },
  {
    id: 'pure-white',
    name: 'Pure White',
    hex: '#FFFFFF',
    role: 'High-Contrast Numerals & Clean Light Surface',
    textDark: true,
  },
];

const FLOATING_METRICS = [
  {
    id: 'cash-flow',
    category: 'Everyday Cash Flow',
    title: 'Safe to Invest',
    primaryMetric: '+$1,730',
    delta: '$12,480.00 Checking',
    detail: '$4,850 income · $3,120 bills',
    accent: '#0062FF',
    isAi: false,
  },
  {
    id: 'tfsa',
    category: 'TFSA Goal Guard',
    title: '2026 Room Left',
    primaryMetric: '$4,500',
    delta: '$18,420 (+8.4%)',
    detail: 'of $7,000 CRA annual limit',
    accent: '#36C9A0',
    isAi: false,
  },
  {
    id: 'fee-check',
    category: 'Ask Nexora AI Check',
    title: 'Zero FX & Commission',
    primaryMetric: '$0.00',
    delta: 'VFV.TO · $500.00 CAD',
    detail: '0.09% MER (~$0.45/yr)',
    accent: '#36C9A0',
    isAi: true,
  },
  {
    id: 'rrsp',
    category: 'RRSP Tax Preview',
    title: 'Est. Tax Refund',
    primaryMetric: '+$1,480',
    delta: '$9,650 (+6.2%)',
    detail: 'Ontario marginal bracket match',
    accent: '#91C5FF',
    isAi: false,
  },
];

const CAMPAIGN_FRAMES = [
  {
    num: '01',
    headline: 'Your money. Your next.',
    subline: 'Everyday cash flow and beginner investing unified in one calm dark-mode system.',
    image: '/src/assets/images/nexora_floating_devices_1797309242247.jpg',
    imageAlt: 'Nexora 3D dark studio ribbon with fluid electric blue curve',
    badge: 'Flagship Launch Theme',
  },
  {
    num: '02',
    headline: 'See the bigger picture.',
    subline: 'Checking balance, TFSA room, and RRSP tax impact connected without guesswork.',
    image: '/src/assets/images/nexora_sculpture_hero_1797309241290.jpg',
    imageAlt: 'Brushed chrome and cobalt blue flowing 3D fintech sculpture',
    badge: 'Unified Ecosystem',
  },
  {
    num: '03',
    headline: 'Less noise. More clarity.',
    subline: 'Transparent CAD pre-trade receipts and plain-English AI guidance before every order.',
    image: '/src/assets/images/nexora_campaign_wave_1797309242350.jpg',
    imageAlt: 'Ribbed chrome surface intersecting cobalt blue and mint AI wave',
    badge: 'AI Mint & Clarity',
  },
  {
    num: '04',
    headline: "Build what's next.",
    subline: 'Sculptural precision across mobile, desktop, and every financial milestone ahead.',
    image: '/src/assets/images/nexora_brand_symbol_1797309241826.jpg',
    imageAlt: 'Ribbed metallic Nexora geometric brand emblem on midnight navy plinth',
    badge: 'Brand Architecture',
  },
];

const CASH_RHYTHM_COLUMNS: {
  day: string;
  dots: number;
  kind: 'payday' | 'bill' | 'surplus';
  note: string;
}[] = [
  { day: '1', dots: 5, kind: 'bill', note: 'Day 1 · Rent -$1,850' },
  { day: '3', dots: 2, kind: 'surplus', note: 'Day 3 · Quiet cash day' },
  { day: '5', dots: 3, kind: 'surplus', note: 'Day 5 · Surplus buffer' },
  { day: '7', dots: 2, kind: 'surplus', note: 'Day 7 · Quiet cash day' },
  { day: '9', dots: 3, kind: 'surplus', note: 'Day 9 · Surplus buffer' },
  { day: '11', dots: 2, kind: 'surplus', note: 'Day 11 · Quiet cash day' },
  { day: '13', dots: 4, kind: 'bill', note: 'Day 13 · Hydro & Internet -$145' },
  { day: '15', dots: 6, kind: 'payday', note: 'Day 15 · Bi-weekly Payroll +$2,425' },
  { day: '17', dots: 3, kind: 'surplus', note: 'Day 17 · Post-payday buffer' },
  { day: '19', dots: 3, kind: 'surplus', note: 'Day 19 · Surplus buffer' },
  { day: '21', dots: 4, kind: 'bill', note: 'Day 21 · Groceries & Subscriptions -$420' },
  { day: '24', dots: 2, kind: 'surplus', note: 'Day 24 · Quiet cash day' },
  { day: '27', dots: 3, kind: 'surplus', note: 'Day 27 · Surplus buffer' },
  { day: '30', dots: 6, kind: 'payday', note: 'Day 30 · Bi-weekly Payroll +$2,425' },
  { day: '31', dots: 3, kind: 'surplus', note: 'Day 31 · End-of-month surplus +$1,730' },
];

const SPIRAL_DOTS = Array.from({ length: 36 }, (_, idx) => {
  const t = idx / 35;
  const angle = t * Math.PI * 3.8 - Math.PI / 2;
  const radius = 26 + t * 48;
  return {
    idx,
    x: 90 + Math.cos(angle) * radius,
    y: 90 + Math.sin(angle) * radius,
    r: 3.1 + t * 1.4,
    used: idx < 13,
  };
});

function NexoraSymbol({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="11" fill="#04101F" />
      <rect
        x="0.75"
        y="0.75"
        width="38.5"
        height="38.5"
        rx="10.25"
        stroke="#91C5FF"
        strokeOpacity="0.28"
        strokeWidth="1.5"
      />
      <path
        d="M11 27.5V16.5C11 13.4624 13.4624 11 16.5 11H18.5C21.5376 11 24 13.4624 24 16.5V23.5C24 26.5376 26.4624 29 29.5 29H29"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M11 23.5C11 26.5376 13.4624 29 16.5 29H18.5C21.5376 29 24 26.5376 24 23.5"
        stroke="#0062FF"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="29" cy="12" r="3" fill="#36C9A0" />
    </svg>
  );
}

function ArtVisual({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`bg-gradient-to-br from-[#04101F] via-[#101D32] to-[#0062FF]/40 flex items-center justify-center ${className}`}
      >
        <NexoraSymbol className="w-12 h-12" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function SlideIndexBar({
  activeId,
  onJump,
  uiMode,
  onToggleMode,
}: {
  activeId: SlideId;
  onJump: (id: SlideId) => void;
  uiMode: ProductThemeMode;
  onToggleMode: (mode: ProductThemeMode) => void;
}) {
  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-6 border-b border-[#C3CCD9]/15">
      <div className="inline-flex items-center gap-1 p-1 rounded-[12px] bg-[#04101F] border border-[#91C5FF]/20 self-start shrink-0">
        <button
          type="button"
          onClick={() => onToggleMode('dark')}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[9px] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            uiMode === 'dark'
              ? 'bg-[#0062FF] text-white'
              : 'text-[#C3CCD9] hover:text-white'
          }`}
        >
          <Moon className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Dark UI</span>
        </button>
        <button
          type="button"
          onClick={() => onToggleMode('light')}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[9px] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            uiMode === 'light'
              ? 'bg-[#FFFFFF] text-[#04101F]'
              : 'text-[#C3CCD9] hover:text-white'
          }`}
        >
          <Sun className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Light UI</span>
        </button>
      </div>

      <nav
        aria-label={`Section index — ${activeId}`}
        className="flex flex-wrap items-center justify-start xl:justify-end gap-1.5"
      >
        {SLIDES.map((slide) => {
          const isCurrent = slide.id === activeId;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => onJump(slide.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-tight transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#386BFA] ${
                isCurrent
                  ? 'bg-[#0062FF] text-white border border-[#0062FF]'
                  : 'bg-[#04101F]/70 text-[#C3CCD9] hover:text-white border border-[#C3CCD9]/20'
              }`}
            >
              {slide.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export function NexoraCaseStudy() {
  // Product UI defaults to Dark-Mode-First, with clean Light Mode toggle
  const [uiMode, setUiMode] = useState<ProductThemeMode>('dark');
  const isDark = uiMode === 'dark';

  // Section 02: Interactive Color Token Inspector
  const [selectedColorIdx, setSelectedColorIdx] = useState(2); // Electric Blue default

  // Section 03: AI Onboarding interactive goal & semicircular risk gauge
  const [selectedGoal, setSelectedGoal] = useState<
    'Build emergency fund' | 'Grow tax-free TFSA' | 'Save for retirement RRSP'
  >('Grow tax-free TFSA');
  const [riskLevel, setRiskLevel] = useState<number>(3);

  // Section 04: Everyday Cash Flow interactive period, account toggle & Ask Nexora dock
  const [cashPeriod, setCashPeriod] = useState<'Month' | 'Quarter' | 'Year'>('Month');
  const [cashAccount, setCashAccount] = useState<'Everyday Checking' | 'All Accounts'>(
    'Everyday Checking'
  );
  const [cashDockAnswer, setCashDockAnswer] = useState(false);

  // Section 05: TFSA & RRSP interactive account tabs
  const [goalTab, setGoalTab] = useState<'All Goals' | 'TFSA' | 'RRSP'>('TFSA');

  // Section 06: Fee Preview interactive receipt controls
  const [orderAmount, setOrderAmount] = useState<250 | 500 | 1000>(500);
  const [showAdjustAmount, setShowAdjustAmount] = useState(false);
  const [showMerExplain, setShowMerExplain] = useState(false);
  const [vfvConfirmed, setVfvConfirmed] = useState(false);

  // Section 07: Ask Nexora Card A & Card B interactive controls
  const [showWhyAmount, setShowWhyAmount] = useState(false);
  const [copilotTransferAmount, setCopilotTransferAmount] = useState<300 | 400 | 500>(400);
  const [copilotConfirmed, setCopilotConfirmed] = useState(false);
  const [jargonMerExpanded, setJargonMerExpanded] = useState(true);

  // Section 08: Web Dashboard interactive sidebar navigation & marketing band switcher
  const [webSection, setWebSection] = useState<
    'Overview' | 'Cash Flow' | 'TFSA & RRSP' | 'Invest' | 'Ask Nexora'
  >('Overview');

  const scrollToSlide = (id: SlideId) => {
    const el = document.getElementById(`nexora-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Shared Product UI tokens for Dark-mode-first vs Clean Light Mode
  const uiScreenBg = isDark ? 'bg-[#04101F]' : 'bg-[#FFFFFF]';
  const uiCardBg = isDark ? 'bg-[#101D32]' : 'bg-[#F5F7FA]';
  const uiElevatedCard = isDark ? 'bg-[#101D32] border border-[#91C5FF]/15' : 'bg-[#FFFFFF] border border-[#E5E8EB]';
  const uiBorder = isDark ? 'border-[#91C5FF]/15' : 'border-[#E5E8EB]';
  const uiInk = isDark ? 'text-[#FFFFFF]' : 'text-[#04101F]';
  const uiMuted = isDark ? 'text-[#C3CCD9]' : 'text-[#6B7684]';
  const uiMintText = isDark ? 'text-[#36C9A0]' : 'text-[#158F6D]';
  const uiIceText = isDark ? 'text-[#91C5FF]' : 'text-[#0062FF]';
  const uiBezel = isDark
    ? 'bg-[#0A1424] border border-[#C3CCD9]/25'
    : 'bg-[#101D32] border border-[#101D32]';

  const riskConfigs = [
    {
      label: 'Steady',
      equity: 30,
      bonds: 70,
      angleDeg: -72,
      note: 'Capital preservation with steady Canadian bond yield',
    },
    {
      label: 'Moderate',
      equity: 50,
      bonds: 50,
      angleDeg: -36,
      note: 'Balanced cash cushion and inflation protection',
    },
    {
      label: 'Balanced',
      equity: 80,
      bonds: 20,
      angleDeg: 0,
      note: 'Ideal for Maya (28) · 10+ year TFSA horizon',
    },
    {
      label: 'Growth',
      equity: 90,
      bonds: 10,
      angleDeg: 36,
      note: 'Broad North American equity tilt',
    },
    {
      label: 'All-Equity',
      equity: 100,
      bonds: 0,
      angleDeg: 72,
      note: 'Maximum long-horizon compounding via S&P 500 CAD ETF',
    },
  ];

  const activeRisk = riskConfigs[riskLevel - 1] ?? riskConfigs[2];
  const activeColor = COLOR_TOKENS[selectedColorIdx] ?? COLOR_TOKENS[2];

  const gaugeRad = ((activeRisk.angleDeg - 90) * Math.PI) / 180;
  const needleX = 100 + Math.cos(gaugeRad) * 62;
  const needleY = 100 + Math.sin(gaugeRad) * 62;

  return (
    <div className="nexora-deck space-y-12 mt-10">
      {/* ===================================================================== */}
      {/* SECTION 01 · ART DIRECTION & FLOATING PRODUCT SHOWCASE                */}
      {/* ===================================================================== */}
      <section
        id="nexora-overview"
        className="scroll-mt-24 bg-[#04101F] text-white border border-[#91C5FF]/15 rounded-[32px] p-6 md:p-10"
      >
        <SlideIndexBar
          activeId="overview"
          onJump={scrollToSlide}
          uiMode={uiMode}
          onToggleMode={setUiMode}
        />

        {/* Metadata Bar */}
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#C3CCD9]">
          <span>
            <strong className="font-semibold text-white">Art Direction:</strong> Premium Futuristic Fintech
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="font-semibold text-white">Interface:</strong> Dark-Mode-First + Clean Light UI
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong className="font-semibold text-white">Scenario:</strong> Maya (28, Ontario · CAD)
          </span>
        </div>

        {/* Two-Tone Editorial Headline + Subcopy */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-label text-[#91C5FF]">01 / Product Showcase</p>
            <h2 className="mt-2.5 text-3xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-balance">
              <span className="text-white">Your money. Your next.</span>{' '}
              <span className="text-[#C3CCD9]">
                Futuristic clarity for everyday banking &amp; investing.
              </span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm md:text-[15px] text-[#C3CCD9] leading-relaxed">
            Sculptural metallic depth, electric blue hierarchy, and restrained AI mint guidance unite everyday checking, TFSA/RRSP goals, and pre-trade fee transparency inside a calm dark-first system.
          </p>
        </div>

        {/* Cinematic 3D Studio Backdrop with Floating 3/4 Perspective Devices */}
        <div className="mt-10 relative rounded-[24px] border border-[#91C5FF]/20 overflow-hidden bg-[#04101F]">
          <div className="relative p-6 md:p-10">
            <ArtVisual
              src="/src/assets/images/nexora_floating_devices_1797309242247.jpg"
              alt="Nexora cinematic deep navy pedestal and fluid electric blue sculpture"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(4,16,31,0.45) 0%, rgba(4,16,31,0.88) 100%)',
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Angled Desktop Command Center Mockup */}
              <div className="lg:col-span-8 lg:-rotate-[1.2deg]">
                <div className="bg-[#0A1424] border border-[#C3CCD9]/25 rounded-[22px] p-3 shadow-2xl">
                  <div className={`${uiScreenBg} rounded-[15px] p-5 md:p-6 border ${uiBorder}`}>
                    <div className={`flex items-center justify-between pb-3.5 border-b ${uiBorder}`}>
                      <div className="flex items-center gap-2.5">
                        <NexoraSymbol className="w-6 h-6" />
                        <span className={`text-sm font-semibold tracking-[-0.02em] ${uiInk}`}>
                          nexora
                        </span>
                        <span className={`text-xs ${uiMuted}`}>· Maya (Ontario)</span>
                      </div>
                      <span className={`text-xs font-medium ${uiMuted} nexora-num`}>
                        Total Synced: $40,550.00 CAD
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div className={`${uiCardBg} border ${uiBorder} rounded-[16px] p-3.5`}>
                        <p className={`text-[11px] ${uiMuted}`}>Everyday Checking</p>
                        <p className={`mt-1 text-lg font-semibold tracking-[-0.03em] ${uiInk} nexora-num`}>
                          $12,480.00
                        </p>
                        <p className="mt-1 text-[11px] font-medium text-[#386BFA] nexora-num">
                          +$1,730 surplus
                        </p>
                      </div>
                      <div className={`${uiCardBg} border ${uiBorder} rounded-[16px] p-3.5`}>
                        <p className={`text-[11px] ${uiMuted}`}>TFSA Account</p>
                        <p className={`mt-1 text-lg font-semibold tracking-[-0.03em] ${uiInk} nexora-num`}>
                          $18,420
                        </p>
                        <p className={`mt-1 text-[11px] font-medium ${uiMintText} nexora-num`}>
                          +8.4% · $4,500 room
                        </p>
                      </div>
                      <div className={`${uiCardBg} border ${uiBorder} rounded-[16px] p-3.5`}>
                        <p className={`text-[11px] ${uiMuted}`}>RRSP Account</p>
                        <p className={`mt-1 text-lg font-semibold tracking-[-0.03em] ${uiInk} nexora-num`}>
                          $9,650
                        </p>
                        <p className={`mt-1 text-[11px] font-medium ${uiIceText} nexora-num`}>
                          +6.2% · +$1,480 refund
                        </p>
                      </div>
                    </div>

                    <div className={`mt-3.5 ${uiCardBg} border ${uiBorder} rounded-[16px] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3`}>
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-full bg-[#36C9A0]/15 border border-[#36C9A0]/40 text-[#36C9A0] flex items-center justify-center shrink-0">
                          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                        <p className={`text-xs ${uiInk}`}>
                          <strong>Ask Nexora:</strong> VFV.TO ($500.00 CAD) has{' '}
                          <span className={`${uiMintText} font-semibold`}>$0.00 commission &amp; FX</span>.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => scrollToSlide('fee-preview')}
                        className="px-3.5 py-1.5 rounded-full bg-[#0062FF] hover:bg-[#386BFA] text-white text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                      >
                        Inspect Receipt
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Three-Quarter Floating Smartphone Mockup */}
              <div className="lg:col-span-4 flex justify-center lg:rotate-[2.5deg]">
                <div className={`w-full max-w-[268px] ${uiBezel} rounded-[2.2rem] p-3 shadow-2xl`}>
                  <div className={`${uiScreenBg} rounded-[1.7rem] p-4 space-y-3 border ${uiBorder}`}>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className={`font-semibold ${uiInk}`}>Good morning, Maya</span>
                      <span className={uiMuted}>CAD</span>
                    </div>
                    <div
                      className="rounded-[16px] p-3.5 text-white border border-[#91C5FF]/25"
                      style={{
                        background: 'linear-gradient(135deg, #0062FF 0%, #101D32 100%)',
                      }}
                    >
                      <p className="text-[10px] text-[#91C5FF]">Safe to Invest</p>
                      <p className="mt-0.5 text-2xl font-semibold tracking-[-0.03em] nexora-num">
                        +$1,730
                      </p>
                      <p className="mt-1 text-[10px] text-[#C3CCD9] nexora-num">
                        $4,850 in · $3,120 bills
                      </p>
                    </div>
                    <div className="space-y-1.5 text-xs">
                      <div className={`flex justify-between py-1.5 border-b ${uiBorder}`}>
                        <span className={uiMuted}>TFSA Room Left</span>
                        <span className={`font-semibold ${uiMintText} nexora-num`}>$4,500</span>
                      </div>
                      <div className="flex justify-between py-1.5">
                        <span className={uiMuted}>VFV.TO Fee Check</span>
                        <span className={`font-semibold ${uiMintText} nexora-num`}>$0.00 FX</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => scrollToSlide('ai-copilot')}
                      className="w-full py-2 px-3 rounded-full bg-[#101D32] border border-[#36C9A0]/40 text-white text-[11px] font-medium flex items-center justify-center gap-1.5 cursor-pointer hover:border-[#36C9A0] transition-colors"
                    >
                      <Sparkles className="w-3 h-3 text-[#36C9A0]" aria-hidden="true" />
                      <span>Ask Nexora</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Floating Financial UI Component Cards */}
          <div className="relative z-10 px-6 md:px-10 pb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FLOATING_METRICS.map((card, idx) => (
              <div
                key={card.id}
                className={`rounded-[20px] p-4 bg-[#101D32] border transition-transform duration-200 ${
                  card.isAi ? 'border-[#36C9A0]/40' : 'border-[#91C5FF]/20'
                } ${
                  idx === 0
                    ? 'lg:-rotate-[1.2deg]'
                    : idx === 1
                    ? 'lg:-translate-y-1.5'
                    : idx === 2
                    ? 'lg:-translate-y-1.5'
                    : 'lg:rotate-[1.2deg]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-medium text-[#C3CCD9]">{card.category}</p>
                  {card.isAi && (
                    <Sparkles className="w-3.5 h-3.5 text-[#36C9A0]" aria-hidden="true" />
                  )}
                </div>
                <p className="mt-0.5 text-sm font-semibold text-white">{card.title}</p>
                <p
                  className="mt-2 text-2xl font-semibold tracking-[-0.03em] nexora-num"
                  style={{ color: card.accent }}
                >
                  {card.primaryMetric}
                </p>
                <div className="mt-3 pt-2.5 border-t border-[#C3CCD9]/15">
                  <p className="text-xs font-semibold text-white nexora-num">{card.delta}</p>
                  <p className="mt-0.5 text-[11px] text-[#C3CCD9] nexora-num">{card.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 02 · SCULPTURAL BRAND IDENTITY & COLOR SYSTEM                 */}
      {/* ===================================================================== */}
      <section
        id="nexora-branding"
        className="scroll-mt-24 bg-[#101D32] text-white border border-[#91C5FF]/15 rounded-[32px] p-6 md:p-10"
      >
        <SlideIndexBar
          activeId="branding"
          onJump={scrollToSlide}
          uiMode={uiMode}
          onToggleMode={setUiMode}
        />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-label text-[#91C5FF]">
              02 / Visual Identity &amp; Graphic Language
            </p>
            <h2 className="mt-2.5 text-3xl md:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-balance">
              <span className="text-white">Sculpted precision, brushed chrome,</span>{' '}
              <span className="text-[#C3CCD9]">and controlled electric blue.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm text-[#C3CCD9] leading-relaxed">
            Ribbed metallic forms and fluid cobalt ribbons express momentum and clarity. AI Mint (#36C9A0) is reserved strictly for AI interactions and positive financial signals.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Sculptural 3D Brand Object & App Icon Geometry */}
          <div className="lg:col-span-5 bg-[#04101F] border border-[#91C5FF]/15 rounded-[24px] p-6 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between text-xs text-[#C3CCD9]">
                <span>Metallic Brand Symbol · Studio Render</span>
                <span className="font-mono-tabular text-[#91C5FF]">3D Chrome</span>
              </div>
              <div className="mt-4 rounded-[18px] overflow-hidden border border-[#C3CCD9]/15 aspect-square relative bg-[#04101F]">
                <ArtVisual
                  src="/src/assets/images/nexora_brand_symbol_1797309241826.jpg"
                  alt="Nexora ribbed brushed chrome and midnight navy geometric brand emblem"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#C3CCD9]/15 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <NexoraSymbol className="w-11 h-11" />
                <div>
                  <p className="text-base font-semibold tracking-[-0.03em] text-white">nexora</p>
                  <p className="text-[11px] text-[#C3CCD9]">
                    Cash flow arc + mint AI directional node
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-mono-tabular text-[#91C5FF]">tabular-nums</span>
            </div>
          </div>

          {/* Right: Live Swatch Stage & 8-Color Palette System */}
          <div className="lg:col-span-7 bg-[#04101F] border border-[#91C5FF]/15 rounded-[24px] p-6 flex flex-col justify-between gap-6">
            <div
              className="rounded-[18px] px-6 py-10 flex flex-col items-center justify-center text-center gap-4 border border-[#C3CCD9]/20 transition-colors duration-200"
              style={{
                background:
                  activeColor.hex === '#04101F' || activeColor.hex === '#101D32'
                    ? `linear-gradient(135deg, ${activeColor.hex} 0%, #0062FF 100%)`
                    : activeColor.hex,
              }}
            >
              <div className="bg-[#04101F] text-white px-5 py-2.5 rounded-full inline-flex items-center gap-2.5 border border-[#91C5FF]/30 shadow-lg">
                <NexoraSymbol className="w-6 h-6" />
                <span className="text-sm font-semibold tracking-[-0.02em]">nexora.app</span>
              </div>
              <p
                className={`text-xs font-semibold ${
                  activeColor.textDark ? 'text-[#04101F]' : 'text-white'
                }`}
              >
                {activeColor.name} ·{' '}
                <span className="font-mono-tabular">{activeColor.hex}</span> — {activeColor.role}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-[#C3CCD9] mb-3">
                NEXORA 8-Token Color Direction (Select token to inspect contrast &amp; role)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {COLOR_TOKENS.map((token, idx) => {
                  const selected = idx === selectedColorIdx;
                  return (
                    <button
                      key={token.id}
                      type="button"
                      onClick={() => setSelectedColorIdx(idx)}
                      className={`text-left p-3 rounded-[14px] border transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#0062FF] bg-[#101D32]'
                          : 'border-[#C3CCD9]/15 bg-[#101D32]/50 hover:border-[#91C5FF]/40'
                      }`}
                    >
                      <span
                        className="block w-full h-7 rounded-[8px] border border-white/15 mb-2"
                        style={{ backgroundColor: token.hex }}
                        aria-hidden="true"
                      />
                      <p className="text-xs font-semibold text-white truncate">{token.name}</p>
                      <p className="text-[11px] font-mono-tabular text-[#C3CCD9]">{token.hex}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 03 · AI ONBOARDING (DARK-MODE-FIRST / LIGHT TOGGLEABLE)       */}
      {/* ===================================================================== */}
      <section
        id="nexora-ai-onboarding"
        className="scroll-mt-24 bg-[#04101F] text-white border border-[#91C5FF]/15 rounded-[32px] p-6 md:p-10"
      >
        <SlideIndexBar
          activeId="ai-onboarding"
          onJump={scrollToSlide}
          uiMode={uiMode}
          onToggleMode={setUiMode}
        />

        <div className="mt-8 max-w-3xl">
          <p className="text-[11px] font-label text-[#36C9A0]">03 / AI Onboarding</p>
          <h2 className="mt-2.5 text-3xl md:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-balance">
            <span className="text-white">Tailored in three steps.</span>{' '}
            <span className="text-[#C3CCD9]">Goals, risk comfort, account match.</span>
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Step 1 & Step 2 Product UI Cards */}
          <div className="lg:col-span-7 relative">
            {/* Step 1 */}
            <div className={`${uiScreenBg} ${uiElevatedCard} rounded-[24px] p-6 max-w-lg`}>
              <div className={`flex items-center justify-between text-xs ${uiMuted}`}>
                <span className="font-semibold text-[#386BFA]">Step 1 of 3</span>
                <span>Maya · Age 28 · Ontario</span>
              </div>
              <h3 className={`mt-2 text-lg font-semibold tracking-[-0.02em] ${uiInk}`}>
                What’s your primary goal?
              </h3>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(
                  [
                    'Build emergency fund',
                    'Grow tax-free TFSA',
                    'Save for retirement RRSP',
                  ] as const
                ).map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => setSelectedGoal(goal)}
                    className={`p-3 rounded-[14px] text-left text-xs font-semibold transition-colors cursor-pointer ${
                      selectedGoal === goal
                        ? 'bg-[#0062FF] text-white'
                        : `${uiCardBg} ${uiMuted} hover:${uiInk}`
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2 Semicircular Risk Gauge */}
            <div
              className={`mt-4 md:-mt-4 md:ml-12 ${uiScreenBg} ${uiElevatedCard} rounded-[24px] p-6 max-w-lg relative z-10 shadow-xl`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className={`font-semibold ${uiMintText}`}>Step 2 of 3 · AI Calibrated</span>
                <span className={`font-semibold ${uiInk}`}>{activeRisk.label}</span>
              </div>
              <h3 className={`mt-1.5 text-lg font-semibold tracking-[-0.02em] ${uiInk}`}>
                Comfort with market swings
              </h3>

              <div className="mt-3 flex flex-col items-center">
                <svg viewBox="0 0 200 112" className="w-56 h-32 overflow-visible" aria-hidden="true">
                  <defs>
                    <linearGradient id="nexoraRiskArc" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#36C9A0" />
                      <stop offset="50%" stopColor="#386BFA" />
                      <stop offset="100%" stopColor="#0062FF" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 24 100 A 76 76 0 0 1 176 100"
                    fill="none"
                    stroke={isDark ? '#1A2B47' : '#E5E8EB'}
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 24 100 A 76 76 0 0 1 176 100"
                    fill="none"
                    stroke="url(#nexoraRiskArc)"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <line
                    x1="100"
                    y1="100"
                    x2={needleX}
                    y2={needleY}
                    stroke={isDark ? '#FFFFFF' : '#04101F'}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle cx="100" cy="100" r="6" fill={isDark ? '#FFFFFF' : '#04101F'} />
                </svg>

                <input
                  type="range"
                  min={1}
                  max={5}
                  value={riskLevel}
                  onChange={(e) => setRiskLevel(Number(e.target.value))}
                  aria-label="Comfort with market swings"
                  className="w-full max-w-xs accent-[#0062FF] cursor-pointer"
                />
                <div className={`mt-1.5 w-full max-w-xs flex justify-between text-[11px] ${uiMuted}`}>
                  <span>Steady</span>
                  <span className={`font-semibold ${uiInk}`}>Balanced</span>
                  <span>All-Equity</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Tilted Step 3 Mobile UI */}
          <div className="lg:col-span-5 flex justify-center">
            <div className={`w-full max-w-[330px] ${uiBezel} rounded-[2.4rem] p-3.5 shadow-2xl lg:rotate-[2.2deg]`}>
              <div className={`${uiScreenBg} rounded-[1.85rem] p-5 space-y-4 border ${uiBorder}`}>
                <div className={`flex items-center justify-between text-xs ${uiMuted}`}>
                  <span className={`font-semibold ${uiInk}`}>Step 3 of 3</span>
                  <span className={uiMintText}>AI Match</span>
                </div>

                <div>
                  <p className={`text-[11px] font-medium ${uiMuted}`}>Recommended Account Mix</p>
                  <h3 className={`mt-1 text-base font-semibold tracking-[-0.02em] ${uiInk}`}>
                    {selectedGoal === 'Save for retirement RRSP'
                      ? 'Everyday Checking + RRSP Tax Match'
                      : selectedGoal === 'Build emergency fund'
                      ? 'High-Yield Checking + TFSA Cushion'
                      : 'Everyday Checking + TFSA Auto-Deposit'}
                  </h3>
                </div>

                <div
                  className="rounded-[16px] p-4 text-white border border-[#91C5FF]/25"
                  style={{
                    background:
                      selectedGoal === 'Save for retirement RRSP'
                        ? 'linear-gradient(135deg, #101D32 0%, #0062FF 100%)'
                        : 'linear-gradient(135deg, #101D32 0%, #36C9A0 120%)',
                  }}
                >
                  <p className="text-[11px] text-[#91C5FF]">Primary Match</p>
                  <p className="mt-1 text-lg font-semibold tracking-[-0.02em]">
                    {selectedGoal === 'Save for retirement RRSP'
                      ? 'RRSP · +$1,480 Est. Refund'
                      : 'TFSA · $4,500 Room Left'}
                  </p>
                  <p className="mt-1 text-xs text-white/90 nexora-num">
                    {activeRisk.equity}% Equities / {activeRisk.bonds}% Bonds · {activeRisk.label}
                  </p>
                </div>

                <div className={`${uiCardBg} border ${uiBorder} rounded-[16px] p-4 space-y-2 text-xs`}>
                  <div className="flex justify-between">
                    <span className={uiMuted}>Checking Safety Buffer</span>
                    <span className={`font-semibold ${uiInk} nexora-num`}>$12,480.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={uiMuted}>Monthly Auto-Deposit</span>
                    <span className={`font-semibold ${uiMintText} nexora-num`}>+$350 / mo</span>
                  </div>
                  <div className={`flex justify-between pt-1.5 border-t ${uiBorder}`}>
                    <span className={uiMuted}>ETF Match</span>
                    <span className={`font-semibold ${uiInk}`}>VFV.TO ($0.00 FX)</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => scrollToSlide('cash-flow')}
                  className="w-full py-2.5 px-4 rounded-full bg-[#0062FF] hover:bg-[#386BFA] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Continue to Cash Flow
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 04 · EVERYDAY CASH FLOW (MOBILE CORE + MACRO DETAILS)         */}
      {/* ===================================================================== */}
      <section
        id="nexora-cash-flow"
        className="scroll-mt-24 bg-[#101D32] text-white border border-[#91C5FF]/15 rounded-[32px] p-6 md:p-10"
      >
        <SlideIndexBar
          activeId="cash-flow"
          onJump={scrollToSlide}
          uiMode={uiMode}
          onToggleMode={setUiMode}
        />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-8">
            <div>
              <p className="text-[11px] font-label text-[#91C5FF]">04 / Everyday Cash Flow</p>
              <h2 className="mt-2.5 text-3xl md:text-4xl font-semibold tracking-[-0.03em] leading-[1.08] text-balance">
                <span className="text-white">Know what’s safe to invest.</span>{' '}
                <span className="text-[#C3CCD9]">Income, bills, spare cash.</span>
              </h2>
            </div>

            <div className="bg-[#04101F] border border-[#91C5FF]/15 rounded-[24px] p-5 space-y-2">
              <p className="text-[11px] font-label text-[#386BFA] font-medium">
                {isDark ? 'Dark-Mode-First Mobile Core' : 'Clean Light Mode Active'}
              </p>
              <p className="text-sm text-[#C3CCD9] leading-relaxed">
                High-contrast tabular numerals and a calm dot-matrix rhythm expose Maya’s safe surplus before a single dollar moves into ETFs.
              </p>
            </div>
          </div>

          {/* Center Column: Interactive Mobile App Screen */}
          <div className="lg:col-span-4 flex justify-center">
            <div className={`w-full max-w-[338px] ${uiBezel} rounded-[2.6rem] p-3.5 shadow-2xl`}>
              <div className={`${uiScreenBg} rounded-[2rem] p-4 space-y-3.5 border ${uiBorder}`}>
                {/* Header */}
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setCashAccount((prev) =>
                        prev === 'Everyday Checking' ? 'All Accounts' : 'Everyday Checking'
                      )
                    }
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full ${uiCardBg} border ${uiBorder} text-[10px] font-medium ${uiInk} cursor-pointer`}
                    title="Switch account view"
                  >
                    <ArrowLeft className={`w-3 h-3 ${uiMuted}`} aria-hidden="true" />
                    <span className="truncate max-w-[92px]">{cashAccount}</span>
                    <ChevronDown className={`w-3 h-3 ${uiMuted}`} aria-hidden="true" />
                  </button>
                  <span className={`text-xs font-semibold ${uiInk}`}>Cash Flow</span>
                  <button
                    type="button"
                    onClick={() => setCashDockAnswer((prev) => !prev)}
                    aria-label="Toggle AI cash check"
                    className={`w-7 h-7 rounded-full ${uiCardBg} border ${uiBorder} flex items-center justify-center ${uiInk} cursor-pointer`}
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                {/* Period Segmented Toggle */}
                <div className={`grid grid-cols-3 gap-1 p-1 ${uiCardBg} border ${uiBorder} rounded-full`}>
                  {(['Month', 'Quarter', 'Year'] as const).map((period) => (
                    <button
                      key={period}
                      type="button"
                      onClick={() => setCashPeriod(period)}
                      className={`py-1.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                        cashPeriod === period
                          ? 'bg-[#0062FF] text-white'
                          : `${uiMuted} hover:${uiInk}`
                      }`}
                    >
                      {period}
                    </button>
                  ))}
                </div>

                {/* Primary Hero Surplus Card + Dot-Matrix Rhythm */}
                <div
                  className="rounded-[22px] p-4 text-white border border-[#91C5FF]/25"
                  style={{
                    background: 'linear-gradient(145deg, #0062FF 0%, #101D32 100%)',
                  }}
                >
                  <div className="flex items-center justify-between text-[11px] text-[#91C5FF]">
                    <span className="font-medium">Safe to invest</span>
                    <span className="nexora-num">$12,480.00 bal</span>
                  </div>
                  <p className="mt-1 text-3xl font-semibold tracking-[-0.03em] text-white nexora-num">
                    {cashPeriod === 'Month'
                      ? '+$1,730'
                      : cashPeriod === 'Quarter'
                      ? '+$5,190'
                      : '+$20,760'}
                  </p>
                  <p className="text-[11px] text-[#C3CCD9]">
                    this {cashPeriod.toLowerCase()}
                  </p>

                  {/* 15-Column Dot-Matrix Rhythm Chart */}
                  <div className="mt-3.5 pt-3 border-t border-white/15">
                    <div className="grid grid-cols-[repeat(15,minmax(0,1fr))] gap-0.5 items-end h-[64px]">
                      {CASH_RHYTHM_COLUMNS.map((col) => (
                        <div
                          key={col.day}
                          title={col.note}
                          className="flex flex-col items-center justify-end gap-0.5 h-full"
                        >
                          <div className="flex flex-col-reverse gap-1 items-center">
                            {Array.from({ length: col.dots }).map((_, dotIdx) => (
                              <span
                                key={dotIdx}
                                className={`w-1.5 h-1.5 rounded-full ${
                                  col.kind === 'payday'
                                    ? 'bg-[#36C9A0]'
                                    : col.kind === 'bill'
                                    ? 'bg-[#91C5FF]'
                                    : 'bg-white/45'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-[8px] font-medium text-[#C3CCD9] nexora-num">
                      <span>Day 1</span>
                      <span className="font-bold text-[#36C9A0]">15th Payday</span>
                      <span className="font-bold text-[#36C9A0]">30th Payday</span>
                      <span>31</span>
                    </div>
                  </div>
                </div>

                {/* 2-Column Income / Expenses Cards */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className={`${uiCardBg} border ${uiBorder} rounded-[18px] p-3.5`}>
                    <p className={`text-[10px] font-medium ${uiMuted}`}>Income</p>
                    <p className={`mt-1 text-lg font-semibold tracking-[-0.03em] ${uiMintText} nexora-num`}>
                      {cashPeriod === 'Month'
                        ? '$4,850'
                        : cashPeriod === 'Quarter'
                        ? '$14,550'
                        : '$58,200'}
                    </p>
                    <p className={`text-[10px] ${uiMuted}`}>
                      this {cashPeriod.toLowerCase()}
                    </p>
                  </div>

                  <div className={`${uiCardBg} border ${uiBorder} rounded-[18px] p-3.5`}>
                    <p className={`text-[10px] font-medium ${uiMuted}`}>Expenses</p>
                    <p className={`mt-1 text-lg font-semibold tracking-[-0.03em] ${uiInk} nexora-num`}>
                      {cashPeriod === 'Month'
                        ? '$3,120'
                        : cashPeriod === 'Quarter'
                        ? '$9,360'
                        : '$37,440'}
                    </p>
                    <p className={`text-[10px] ${uiMuted}`}>
                      this {cashPeriod.toLowerCase()}
                    </p>
                  </div>
                </div>

                {/* Upcoming & Recent Bills */}
                <div className={`${uiCardBg} border ${uiBorder} rounded-[16px] p-3.5 space-y-1.5 text-[11px]`}>
                  <p className={`font-semibold ${uiInk}`}>Upcoming &amp; Recent</p>
                  <div className={`flex justify-between py-1 border-b ${uiBorder}`}>
                    <span className={uiMuted}>Rent (1st)</span>
                    <span className={`font-semibold ${uiInk} nexora-num`}>-$1,850</span>
                  </div>
                  <div className={`flex justify-between py-1 border-b ${uiBorder}`}>
                    <span className={uiMuted}>Hydro &amp; Internet</span>
                    <span className={`font-semibold ${uiInk} nexora-num`}>-$145</span>
                  </div>
                  <div className="flex justify-between pt-0.5">
                    <span className={uiMuted}>Grocery &amp; Subscriptions</span>
                    <span className={`font-semibold ${uiInk} nexora-num`}>-$420</span>
                  </div>
                </div>

                {cashDockAnswer && (
                  <div className={`${uiCardBg} border border-[#36C9A0]/45 rounded-[14px] p-2.5 text-[11px] ${uiInk}`}>
                    <span className={`font-semibold ${uiMintText}`}>Ask Nexora:</span> $1,730 stays safe after Rent &amp; recurring bills.
                  </div>
                )}

                {/* Floating AI Dock */}
                <div className={`${uiCardBg} border ${uiBorder} rounded-full p-1.5 flex items-center justify-between`}>
                  <button
                    type="button"
                    onClick={() => scrollToSlide('overview')}
                    aria-label="Account hub"
                    className={`w-9 h-9 rounded-full ${uiScreenBg} border ${uiBorder} flex items-center justify-center ${uiInk} transition-colors cursor-pointer`}
                  >
                    <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setCashDockAnswer((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0062FF] hover:bg-[#386BFA] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#36C9A0]" aria-hidden="true" />
                    <span>Ask Nexora</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSlide('ai-copilot')}
                    aria-label="Voice prompt"
                    className={`w-9 h-9 rounded-full ${uiScreenBg} border ${uiBorder} flex items-center justify-center ${uiInk} transition-colors cursor-pointer`}
                  >
                    <Mic className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Macro Breakdown */}
          <div className="lg:col-span-4 flex flex-col justify-end gap-4">
            <div className="bg-[#04101F] border border-[#91C5FF]/15 rounded-[24px] p-6 space-y-3">
              <p className="text-[11px] font-label text-[#36C9A0] font-medium">
                Macro UI Detail · Surplus Buffer
              </p>
              <p className="text-2xl font-semibold tracking-[-0.03em] text-white nexora-num">
                +$1,730 / month
              </p>
              <p className="text-sm text-[#C3CCD9] leading-relaxed">
                Bi-weekly paydays on the 15th and 30th appear in AI Mint alongside Ice Blue recurring obligations—preventing accidental overdrafts.
              </p>
            </div>

            <div className="bg-[#04101F] border border-[#91C5FF]/15 rounded-[24px] p-5 space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-[#C3CCD9]/15">
                <span className="text-[#C3CCD9]">Everyday Checking</span>
                <span className="font-semibold text-white nexora-num">$12,480.00</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#C3CCD9]/15">
                <span className="text-[#C3CCD9]">Mint Dots · Paydays</span>
                <span className="font-semibold text-[#36C9A0]">15th &amp; 30th</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-[#C3CCD9]">Ice Blue Dots · Fixed Bills</span>
                <span className="font-semibold text-[#91C5FF]">Rent, Hydro, Grocery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 05 · TFSA & RRSP GOALS                                        */}
      {/* ===================================================================== */}
      <section
        id="nexora-tfsa-rrsp"
        className="scroll-mt-24 bg-[#04101F] text-white border border-[#91C5FF]/15 rounded-[32px] p-6 md:p-10"
      >
        <SlideIndexBar
          activeId="tfsa-rrsp"
          onJump={scrollToSlide}
          uiMode={uiMode}
          onToggleMode={setUiMode}
        />

        <div className="mt-8 max-w-3xl">
          <p className="text-[11px] font-label text-[#91C5FF]">05 / TFSA &amp; RRSP Goals</p>
          <h2 className="mt-2.5 text-3xl md:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-balance">
            <span className="text-white">Track every contribution room.</span>{' '}
            <span className="text-[#C3CCD9]">TFSA, RRSP, tax perks.</span>
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Smartphone Mockup with Spiral Dot-Ring Chart */}
          <div className="lg:col-span-5 flex justify-center">
            <div className={`w-full max-w-[338px] ${uiBezel} rounded-[2.6rem] p-3.5 shadow-2xl flex flex-col`}>
              <div className={`${uiScreenBg} rounded-[2rem] p-4 flex-1 flex flex-col justify-between space-y-4 border ${uiBorder}`}>
                <div className={`grid grid-cols-3 gap-1 p-1 ${uiCardBg} border ${uiBorder} rounded-full text-[11px] font-semibold`}>
                  {(['All Goals', 'TFSA', 'RRSP'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setGoalTab(tab)}
                      className={`py-1.5 rounded-full transition-colors cursor-pointer ${
                        goalTab === tab
                          ? 'bg-[#0062FF] text-white'
                          : `${uiMuted} hover:${uiInk}`
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div>
                  <p className={`text-xs font-medium ${uiMuted}`}>Good morning, Maya</p>
                  <h3 className={`text-base font-semibold tracking-[-0.02em] ${uiInk}`}>
                    {goalTab === 'RRSP'
                      ? 'RRSP Retirement & Tax Refund'
                      : goalTab === 'All Goals'
                      ? 'Registered Accounts Overview'
                      : 'TFSA Contribution Room'}
                  </h3>
                </div>

                {/* Spiral Dot-Ring Gauge */}
                <div className={`${uiCardBg} border ${uiBorder} rounded-[20px] p-4 flex flex-col items-center`}>
                  <div className="relative w-44 h-44 flex items-center justify-center">
                    <svg viewBox="0 0 180 180" className="w-full h-full" aria-hidden="true">
                      {SPIRAL_DOTS.map((dot) => {
                        const isFilled =
                          goalTab === 'RRSP'
                            ? dot.idx < 22
                            : goalTab === 'All Goals'
                            ? dot.idx < 17
                            : dot.used;
                        const activeDotColor = goalTab === 'RRSP' ? '#386BFA' : '#36C9A0';
                        return (
                          <circle
                            key={dot.idx}
                            cx={dot.x}
                            cy={dot.y}
                            r={dot.r}
                            fill={
                              isFilled
                                ? activeDotColor
                                : isDark
                                ? '#233657'
                                : '#D5DCE4'
                            }
                            opacity={isFilled ? 0.95 : 0.75}
                          />
                        );
                      })}
                      <circle cx="90" cy="90" r="14" fill={isDark ? '#FFFFFF' : '#04101F'} />
                      <circle
                        cx="90"
                        cy="90"
                        r="5"
                        fill={goalTab === 'RRSP' ? '#0062FF' : '#36C9A0'}
                      />
                    </svg>
                  </div>

                  <div className="mt-1 text-center">
                    <p className={`text-base font-semibold tracking-[-0.02em] ${uiInk} nexora-num`}>
                      {goalTab === 'RRSP'
                        ? '$9,650 balance · +$1,480 refund'
                        : '$4,500 remaining in 2026'}
                    </p>
                    <p className={`mt-0.5 text-[11px] ${uiMuted} nexora-num`}>
                      {goalTab === 'RRSP'
                        ? '+6.2% return · Ontario bracket'
                        : '$2,500 contributed / $7,000 annual limit'}
                    </p>
                  </div>
                </div>

                {/* Today's Activity */}
                <div className="space-y-2">
                  <p className={`text-[11px] font-semibold ${uiMuted}`}>Today’s Activity</p>
                  <div className={`p-3 ${uiCardBg} border ${uiBorder} rounded-[14px] text-[11px] space-y-1`}>
                    <div className={`flex items-center justify-between font-semibold ${uiInk}`}>
                      <span>Auto-deposit +$350 scheduled</span>
                      <span className={`${uiMintText} nexora-num`}>May 1</span>
                    </div>
                    <p className={uiMuted}>Safe within Maya’s $4,500 remaining TFSA room</p>
                  </div>
                  <div className={`p-3 ${uiCardBg} border ${uiBorder} rounded-[14px] text-[11px] space-y-1`}>
                    <div className={`flex items-center justify-between font-semibold ${uiInk}`}>
                      <span>RRSP tax refund estimate</span>
                      <span className={`${uiIceText} nexora-num`}>Est. +$1,480</span>
                    </div>
                    <p className={uiMuted}>Synced to Ontario marginal tax bracket</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Bento Column: iOS Widget & Macro RRSP Card */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="bg-[#101D32] border border-[#91C5FF]/15 rounded-[24px] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-label text-[#C3CCD9]">
                  iOS Home Screen Widget
                </span>
                <span className="text-xs font-medium text-[#36C9A0]">
                  2026 Limit Guard
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
                <div
                  className="rounded-[22px] p-5 text-white border border-[#36C9A0]/40"
                  style={{
                    background: 'linear-gradient(135deg, #04101F 0%, #101D32 70%, #36C9A0 165%)',
                  }}
                >
                  <div className="space-y-3">
                    <p className="text-[10px] font-label text-[#36C9A0]">TFSA ROOM LEFT</p>
                    <p className="text-3xl font-semibold tracking-[-0.03em] text-white nexora-num">
                      $4,500
                    </p>
                    <div className="flex items-center gap-1.5" aria-label="36% contributed">
                      {Array.from({ length: 14 }).map((_, i) => (
                        <span
                          key={i}
                          className={`w-2 h-2 rounded-full ${
                            i < 5 ? 'bg-[#36C9A0]' : 'bg-[#C3CCD9]/25'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-xs font-medium text-[#C3CCD9]">
                      On track to max out by Nov
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 text-sm text-[#C3CCD9]">
                  <p className="font-semibold text-white">
                    Prevents accidental CRA over-contributions
                  </p>
                  <p className="leading-relaxed text-xs">
                    Beginners often worry about the 1%/month CRA over-contribution penalty. The widget surfaces Maya’s exact $4,500 remaining room before she transfers funds.
                  </p>
                  <p className="text-xs font-semibold text-[#36C9A0] nexora-num">
                    TFSA Balance: $18,420 (+8.4%)
                  </p>
                </div>
              </div>
            </div>

            {/* Macro RRSP Card */}
            <div
              className="rounded-[24px] p-6 md:p-7 text-white border border-[#91C5FF]/25 flex-1 flex flex-col justify-between"
              style={{
                background: 'linear-gradient(135deg, #101D32 0%, #0062FF 115%)',
              }}
            >
              <div className="space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-label text-[#91C5FF]">
                      Macro App Card · RRSP Goal
                    </p>
                    <h3 className="mt-1 text-2xl font-semibold tracking-[-0.03em] nexora-num">
                      RRSP Goal — $9,650 (+6.2%)
                    </h3>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full bg-[#04101F] border border-[#36C9A0]/45 text-[#36C9A0] text-xs font-semibold nexora-num">
                    Est. +$1,480 Tax Refund
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-white/15 text-xs">
                  <div>
                    <p className="text-[#91C5FF]">Current Balance</p>
                    <p className="mt-1 text-lg font-semibold nexora-num">$9,650</p>
                  </div>
                  <div>
                    <p className="text-[#91C5FF]">2026 Target</p>
                    <p className="mt-1 text-lg font-semibold nexora-num">$15,000 (64%)</p>
                  </div>
                  <div>
                    <p className="text-[#91C5FF]">Ontario Tax Perk</p>
                    <p className="mt-1 text-lg font-semibold text-[#36C9A0] nexora-num">
                      +$1,480 refund
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium text-white/95">
                    <span>Retirement Goal Progress</span>
                    <span className="nexora-num">64.3% toward 2026 milestone</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: 20 }).map((_, i) => (
                      <span
                        key={i}
                        className={`h-2 flex-1 rounded-full ${
                          i < 13 ? 'bg-[#36C9A0]' : 'bg-white/20'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 06 · TRANSPARENT FEE PREVIEW (MACRO PRE-TRADE RECEIPT)        */}
      {/* ===================================================================== */}
      <section
        id="nexora-fee-preview"
        className="scroll-mt-24 bg-[#101D32] text-white border border-[#91C5FF]/15 rounded-[32px] p-6 md:p-10"
      >
        <SlideIndexBar
          activeId="fee-preview"
          onJump={scrollToSlide}
          uiMode={uiMode}
          onToggleMode={setUiMode}
        />

        <div className="mt-8 max-w-3xl">
          <p className="text-[11px] font-label text-[#91C5FF]">06 / Transparent Fee Preview</p>
          <h2 className="mt-2.5 text-3xl md:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-balance">
            <span className="text-white">Zero surprises before you tap buy.</span>{' '}
            <span className="text-[#C3CCD9]">Fees, FX, net return.</span>
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Card: Pre-Trade Fee Receipt */}
          <div className={`lg:col-span-7 ${uiScreenBg} ${uiElevatedCard} rounded-[24px] p-6 md:p-8 flex flex-col justify-between`}>
            <div>
              <div className={`flex flex-wrap items-start justify-between gap-4 pb-5 border-b ${uiBorder}`}>
                <div>
                  <p className={`text-[11px] font-label ${uiMuted}`}>
                    Order Fee Receipt · TFSA Account
                  </p>
                  <h3 className={`mt-1.5 text-xl font-semibold tracking-[-0.02em] ${uiInk}`}>
                    Buy VFV.TO — ${orderAmount}.00 CAD
                  </h3>
                  <p className={`mt-0.5 text-xs ${uiMuted}`}>
                    Vanguard S&amp;P 500 Index ETF · CAD-listed ETF auto-matched
                  </p>
                </div>
                <p className={`text-2xl font-semibold tracking-[-0.03em] ${uiInk} nexora-num`}>
                  ${orderAmount}.00
                </p>
              </div>

              {showAdjustAmount && (
                <div className={`mt-4 p-3.5 ${uiCardBg} border ${uiBorder} rounded-[16px] flex flex-wrap items-center justify-between gap-3`}>
                  <span className={`text-xs font-semibold ${uiInk}`}>
                    Adjust Order Amount:
                  </span>
                  <div className="flex gap-1.5">
                    {([250, 500, 1000] as const).map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => {
                          setOrderAmount(amt);
                          setVfvConfirmed(false);
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer nexora-num ${
                          orderAmount === amt
                            ? 'bg-[#0062FF] text-white'
                            : `${uiScreenBg} ${uiMuted} border ${uiBorder}`
                        }`}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5 space-y-3 text-sm">
                <div className={`flex items-center justify-between py-2.5 border-b border-dashed ${uiBorder}`}>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className={`font-medium ${uiInk}`}>Trading Commission</span>
                    <span className={`px-2.5 py-0.5 rounded-full bg-[#36C9A0]/15 ${uiMintText} text-[11px] font-semibold`}>
                      Zero commission
                    </span>
                  </div>
                  <span className={`font-semibold ${uiMintText} nexora-num`}>$0.00</span>
                </div>

                <div className={`flex items-center justify-between py-2.5 border-b border-dashed ${uiBorder}`}>
                  <div>
                    <p className={`font-medium ${uiInk}`}>FX Conversion Fee</p>
                    <p className={`text-xs ${uiMuted}`}>CAD-listed ETF</p>
                  </div>
                  <span className={`font-semibold ${uiMintText} nexora-num`}>$0.00</span>
                </div>

                <div className={`flex items-center justify-between py-2.5 border-b border-dashed ${uiBorder}`}>
                  <div>
                    <p className={`font-medium ${uiInk}`}>Estimated Annual MER (0.09%)</p>
                    <p className={`text-xs ${uiMuted} nexora-num`}>
                      ~${((orderAmount * 0.0009) / 12).toFixed(2)} / month
                    </p>
                  </div>
                  <span className={`font-semibold ${uiInk} nexora-num`}>
                    ~${(orderAmount * 0.0009).toFixed(2)} / yr
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div>
                    <p className={`font-semibold ${uiInk}`}>Total Upfront Cost</p>
                    <p className={`text-xs ${uiMintText} font-medium`}>$0.00 hidden fees</p>
                  </div>
                  <p className={`text-xl font-semibold ${uiInk} nexora-num`}>
                    ${orderAmount}.00
                  </p>
                </div>
              </div>
            </div>

            <div className={`mt-6 pt-5 border-t ${uiBorder} flex flex-col sm:flex-row gap-3`}>
              <button
                type="button"
                onClick={() => setVfvConfirmed((prev) => !prev)}
                className={`flex-1 py-3 px-5 rounded-[14px] text-sm font-semibold transition-colors cursor-pointer ${
                  vfvConfirmed
                    ? 'bg-[#36C9A0] text-[#04101F]'
                    : 'bg-[#0062FF] hover:bg-[#386BFA] text-white'
                }`}
              >
                {vfvConfirmed
                  ? `Confirmed — $${orderAmount}.00 VFV.TO Queued`
                  : `Confirm & Invest $${orderAmount}.00`}
              </button>
              <button
                type="button"
                onClick={() => setShowAdjustAmount((prev) => !prev)}
                className={`py-3 px-5 rounded-[14px] text-sm font-semibold ${uiCardBg} border ${uiBorder} ${uiInk} hover:border-[#0062FF] transition-colors cursor-pointer`}
              >
                Adjust Amount
              </button>
            </div>
          </div>

          {/* Right Card: AI Fee Check Card */}
          <div className="lg:col-span-5 rounded-[24px] p-6 md:p-8 bg-[#04101F] border border-[#36C9A0]/35 text-white flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#36C9A0]">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  Nexora AI Fee Check
                </span>
                <button
                  type="button"
                  onClick={() => setShowMerExplain((prev) => !prev)}
                  className="px-3.5 py-1.5 rounded-full bg-[#101D32] border border-[#36C9A0]/40 text-white text-xs font-semibold hover:border-[#36C9A0] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {showMerExplain ? 'Hide MER Guide' : 'What is MER?'}
                </button>
              </div>

              <p className="text-lg md:text-xl font-semibold leading-snug tracking-[-0.02em]">
                Buying VFV.TO in CAD avoids a typical 1.5%–2.5% FX fee ($7.50–$12.50) and saves{' '}
                <span className="nexora-num text-[#36C9A0]">
                  ~${(orderAmount * 0.0196).toFixed(2)}/yr
                </span>{' '}
                compared to average bank mutual funds.
              </p>

              {showMerExplain && (
                <div className="bg-[#101D32] border border-[#36C9A0]/30 text-[#C3CCD9] rounded-[16px] p-4 text-xs leading-relaxed">
                  <strong className="text-white">Management Expense Ratio (MER):</strong> The fund’s annual operating cost. At 0.09%, VFV.TO costs only{' '}
                  <strong className="text-[#36C9A0] nexora-num">
                    ${(orderAmount * 0.0009).toFixed(2)}/year
                  </strong>{' '}
                  on ${orderAmount} versus{' '}
                  <strong className="text-white nexora-num">
                    ${(orderAmount * 0.0205).toFixed(2)}/year
                  </strong>{' '}
                  in a 2.05% bank mutual fund.
                </div>
              )}

              <div className="bg-[#101D32] border border-[#91C5FF]/15 rounded-[16px] p-4 space-y-3 text-xs">
                <div>
                  <div className="flex justify-between font-semibold mb-1">
                    <span className="text-white">VFV.TO CAD ETF (0.09% MER)</span>
                    <span className="text-[#36C9A0] nexora-num">
                      ${(orderAmount * 0.0009).toFixed(2)} / yr
                    </span>
                  </div>
                  <div className="h-2 bg-[#04101F] rounded-full overflow-hidden">
                    <div className="h-full w-[5%] bg-[#36C9A0] rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-medium text-[#C3CCD9] mb-1">
                    <span>Average Bank Mutual Fund (2.05% MER)</span>
                    <span className="text-[#91C5FF] font-semibold nexora-num">
                      ${(orderAmount * 0.0205).toFixed(2)} / yr
                    </span>
                  </div>
                  <div className="h-2 bg-[#04101F] rounded-full overflow-hidden">
                    <div className="h-full w-[92%] bg-[#386BFA] rounded-full" />
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-6 pt-4 border-t border-[#C3CCD9]/15 text-xs text-[#C3CCD9]">
              Plain-English AI fee checks run automatically before every trade—never buried in footnotes.
            </p>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 07 · ASK NEXORA AI COPILOT                                    */}
      {/* ===================================================================== */}
      <section
        id="nexora-ai-copilot"
        className="scroll-mt-24 bg-[#04101F] text-white border border-[#91C5FF]/15 rounded-[32px] p-6 md:p-10"
      >
        <SlideIndexBar
          activeId="ai-copilot"
          onJump={scrollToSlide}
          uiMode={uiMode}
          onToggleMode={setUiMode}
        />

        <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[11px] font-label text-[#36C9A0]">
              07 / AI Copilot · Ask Nexora
            </p>
            <h2 className="mt-2.5 text-3xl md:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-balance">
              <span className="text-white">Ask anything in plain language.</span>{' '}
              <span className="text-[#C3CCD9]">Mint intelligence, human approval.</span>
            </h2>
          </div>
          <p className="text-xs text-[#C3CCD9] max-w-sm">
            AI Mint (#36C9A0) highlights intelligent explanations and surplus math while every financial action waits for Maya’s confirmation.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Card A: Surplus Allocation Prompt */}
          <div className={`${uiScreenBg} ${uiElevatedCard} rounded-[24px] p-6 md:p-7 flex flex-col justify-between space-y-5`}>
            <div className={`flex items-center justify-between pb-4 border-b ${uiBorder}`}>
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#36C9A0]/15 border border-[#36C9A0]/40 text-[#36C9A0] flex items-center justify-center">
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className={`text-xs font-semibold ${uiInk}`}>Card A · Surplus Allocation</p>
                  <p className={`text-[11px] ${uiMuted}`}>Ask Nexora · Human-in-the-loop</p>
                </div>
              </div>
              <span className={`text-[11px] font-semibold ${uiMintText}`}>Cash Flow Aware</span>
            </div>

            <div className="space-y-4">
              <div className="ml-auto max-w-md bg-[#0062FF] text-white rounded-[20px] rounded-tr-sm px-4 py-3 text-sm">
                “How much can I safely move to my TFSA today?”
              </div>

              <div className={`${uiCardBg} border ${uiBorder} rounded-[20px] rounded-tl-sm p-5 space-y-3.5`}>
                <p className={`text-sm ${uiInk} leading-relaxed`}>
                  Your <strong className="nexora-num">$4,850</strong> monthly income minus{' '}
                  <strong className="nexora-num">$3,120</strong> upcoming bills leaves a{' '}
                  <strong className={`${uiMintText} nexora-num`}>$1,730</strong> buffer. Moving{' '}
                  <strong className="nexora-num">${copilotTransferAmount}</strong> to your TFSA keeps your rent &amp; cash cushion untouched.
                </p>

                {showWhyAmount && (
                  <div className={`${uiScreenBg} border ${uiBorder} rounded-[14px] p-3.5 text-xs ${uiMuted} space-y-1 nexora-num`}>
                    <div className="flex justify-between">
                      <span>Monthly Checking Inflow</span>
                      <span className={`font-semibold ${uiInk}`}>+$4,850</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Scheduled Rent, Hydro &amp; Groceries</span>
                      <span className={`font-semibold ${uiInk}`}>-$3,120</span>
                    </div>
                    <div className={`flex justify-between pt-1 border-t ${uiBorder}`}>
                      <span>Remaining Buffer After ${copilotTransferAmount} Transfer</span>
                      <span className={`font-semibold ${uiMintText}`}>
                        +${1730 - copilotTransferAmount}
                      </span>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowWhyAmount((prev) => !prev)}
                    className={`px-3.5 py-2 rounded-full ${uiScreenBg} border ${uiBorder} text-xs font-semibold ${uiInk} transition-colors cursor-pointer whitespace-nowrap shrink-0`}
                  >
                    {showWhyAmount ? 'Hide math' : 'Why this amount?'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCopilotTransferAmount((prev) =>
                        prev === 400 ? 500 : prev === 500 ? 300 : 400
                      );
                      setCopilotConfirmed(false);
                    }}
                    className={`px-3.5 py-2 rounded-full ${uiScreenBg} border ${uiBorder} text-xs font-semibold ${uiInk} transition-colors cursor-pointer whitespace-nowrap shrink-0 nexora-num`}
                  >
                    Edit ${copilotTransferAmount}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCopilotConfirmed((prev) => !prev)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      copilotConfirmed
                        ? 'bg-[#36C9A0] text-[#04101F]'
                        : 'bg-[#0062FF] hover:bg-[#386BFA] text-white'
                    }`}
                  >
                    {copilotConfirmed
                      ? `Transfer $${copilotTransferAmount} Queued`
                      : 'Confirm Transfer'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Card B: Jargon Translator */}
          <div className={`${uiScreenBg} ${uiElevatedCard} rounded-[24px] p-6 md:p-7 flex flex-col justify-between space-y-5`}>
            <div className={`flex items-center justify-between pb-4 border-b ${uiBorder}`}>
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#36C9A0] text-[#04101F] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className={`text-xs font-semibold ${uiInk}`}>Card B · Jargon Translator</p>
                  <p className={`text-[11px] ${uiMuted}`}>Tap-to-translate inline card</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setJargonMerExpanded((prev) => !prev)}
                className={`px-3 py-1 rounded-full ${uiCardBg} border border-[#36C9A0]/40 text-[11px] font-semibold ${uiMintText} cursor-pointer whitespace-nowrap shrink-0`}
              >
                What is MER?
              </button>
            </div>

            <div className="space-y-4">
              <div className={`${uiCardBg} border ${uiBorder} rounded-[16px] p-4 flex items-center justify-between`}>
                <div>
                  <p className={`text-xs font-semibold ${uiInk}`}>VFV.TO · $500.00 Order</p>
                  <p className={`text-[11px] ${uiMuted} nexora-num`}>
                    0.09% Management Expense Ratio
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setJargonMerExpanded((prev) => !prev)}
                  className="px-3 py-1.5 rounded-full bg-[#0062FF] text-white text-[11px] font-semibold cursor-pointer whitespace-nowrap shrink-0"
                >
                  {jargonMerExpanded ? 'Translated' : 'Translate MER'}
                </button>
              </div>

              {jargonMerExpanded && (
                <div className={`${uiCardBg} border ${uiBorder} rounded-[20px] p-5 space-y-4`}>
                  <p className={`text-sm ${uiInk} leading-relaxed`}>
                    <strong>Plain-English Translation:</strong> MER is the fund’s tiny yearly fee. On your{' '}
                    <strong className="nexora-num">$500</strong> investment,{' '}
                    <strong className="nexora-num">0.09%</strong> equals{' '}
                    <strong className={`${uiMintText} nexora-num`}>$0.45/year on $500</strong>.
                  </p>
                  <div className={`${uiScreenBg} border ${uiBorder} rounded-[16px] p-4 grid grid-cols-2 gap-4 text-xs`}>
                    <div>
                      <p className={uiMuted}>VFV.TO CAD ETF (0.09%)</p>
                      <p className={`mt-1 text-lg font-semibold ${uiMintText} nexora-num`}>
                        $0.45 / yr
                      </p>
                    </div>
                    <div>
                      <p className={uiMuted}>Typical Bank Fund (2.05%)</p>
                      <p className={`mt-1 text-lg font-semibold ${uiIceText} nexora-num`}>
                        $10.25 / yr
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className={`pt-3 border-t ${uiBorder} flex items-center gap-2 text-xs ${uiMuted}`}>
              <CheckCircle2 className={`w-4 h-4 ${uiMintText} shrink-0`} aria-hidden="true" />
              <span>Replaces opaque percentages with real CAD dollar impact.</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 08 · DESKTOP ECOSYSTEM & ALTERNATING DARK/LIGHT MARKETING WEB */}
      {/* ===================================================================== */}
      <section
        id="nexora-web-ecosystem"
        className="scroll-mt-24 bg-[#101D32] text-white border border-[#91C5FF]/15 rounded-[32px] p-6 md:p-10"
      >
        <SlideIndexBar
          activeId="web-ecosystem"
          onJump={scrollToSlide}
          uiMode={uiMode}
          onToggleMode={setUiMode}
        />

        {/* Desktop Command Center */}
        <div className="mt-10 text-center max-w-3xl mx-auto">
          <p className="text-[11px] font-label text-[#91C5FF]">
            08 / Desktop Dashboard &amp; Marketing Website
          </p>
          <h2 className="mt-2.5 text-3xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-balance">
            <span className="text-white">Every account, limit, and fee,</span>{' '}
            <span className="text-[#C3CCD9]">broken down on desktop.</span>
          </h2>
        </div>

        {/* Synchronized Desktop Web Application */}
        <div className={`mt-10 ${uiScreenBg} border ${uiBorder} rounded-[24px] overflow-hidden shadow-2xl`}>
          <div className={`px-5 py-3.5 ${uiCardBg} border-b ${uiBorder} flex items-center justify-between gap-4`}>
            <div className="flex items-center gap-2">
              <NexoraSymbol className="w-6 h-6" />
              <span className={`text-xs font-semibold ${uiInk}`}>nexora.app</span>
            </div>
            <span className={`text-xs ${uiMuted}`}>Maya · Ontario · CAD Unified Workspace</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <aside className={`lg:col-span-3 border-b lg:border-b-0 lg:border-r ${uiBorder} p-5 ${uiCardBg} flex flex-col justify-between gap-6`}>
              <div className="space-y-1">
                {(
                  ['Overview', 'Cash Flow', 'TFSA & RRSP', 'Invest', 'Ask Nexora'] as const
                ).map((navItem) => {
                  const active = webSection === navItem;
                  return (
                    <button
                      key={navItem}
                      type="button"
                      onClick={() => setWebSection(navItem)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-[12px] text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0062FF] text-white'
                          : `${uiMuted} hover:${uiInk}`
                      }`}
                    >
                      {navItem}
                    </button>
                  );
                })}
              </div>

              <div className={`p-3.5 rounded-[16px] ${uiScreenBg} border ${uiBorder} text-xs space-y-1`}>
                <p className={`font-semibold ${uiInk}`}>2026 CRA Guard</p>
                <p className={`${uiMintText} font-semibold nexora-num`}>$4,500 TFSA room left</p>
              </div>
            </aside>

            <div className="lg:col-span-9 p-6 md:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className={`p-4 ${uiCardBg} border ${uiBorder} rounded-[16px]`}>
                  <p className={`text-[11px] ${uiMuted}`}>Everyday Checking</p>
                  <p className={`mt-1 text-2xl font-semibold tracking-[-0.03em] ${uiInk} nexora-num`}>
                    $12,480.00
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#386BFA] nexora-num">
                    +$1,730 safe surplus
                  </p>
                </div>
                <div className={`p-4 ${uiCardBg} border ${uiBorder} rounded-[16px]`}>
                  <p className={`text-[11px] ${uiMuted}`}>TFSA Account</p>
                  <p className={`mt-1 text-2xl font-semibold tracking-[-0.03em] ${uiInk} nexora-num`}>
                    $18,420
                  </p>
                  <p className={`mt-1 text-xs font-medium ${uiMintText} nexora-num`}>
                    +8.4% · $4,500 room left
                  </p>
                </div>
                <div className={`p-4 ${uiCardBg} border ${uiBorder} rounded-[16px]`}>
                  <p className={`text-[11px] ${uiMuted}`}>RRSP Account</p>
                  <p className={`mt-1 text-2xl font-semibold tracking-[-0.03em] ${uiInk} nexora-num`}>
                    $9,650
                  </p>
                  <p className={`mt-1 text-xs font-medium ${uiIceText} nexora-num`}>
                    +6.2% · +$1,480 refund
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                <div
                  className={`md:col-span-7 p-5 rounded-[16px] border ${uiBorder} transition-opacity ${
                    webSection === 'Overview' || webSection === 'Cash Flow'
                      ? 'opacity-100'
                      : 'opacity-45'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className={`text-xs font-semibold ${uiInk}`}>
                        Dot-Matrix Cash Flow Rhythm
                      </p>
                      <p className={`text-[11px] ${uiMuted} nexora-num`}>
                        $4,850 income · $3,120 expenses
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#386BFA] nexora-num">+$1,730</span>
                  </div>
                  <div className="grid grid-cols-[repeat(15,minmax(0,1fr))] gap-1 items-end h-[76px] pt-2">
                    {CASH_RHYTHM_COLUMNS.map((col) => (
                      <div
                        key={col.day}
                        title={col.note}
                        className="flex flex-col items-center justify-end gap-1 h-full"
                      >
                        <div className="flex flex-col-reverse gap-1 items-center">
                          {Array.from({ length: col.dots }).map((_, dotIdx) => (
                            <span
                              key={dotIdx}
                              className={`w-1.5 h-1.5 rounded-full ${
                                col.kind === 'payday'
                                  ? 'bg-[#36C9A0]'
                                  : col.kind === 'bill'
                                  ? 'bg-[#0062FF]'
                                  : 'bg-[#C3CCD9]/45'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className={`mt-2 flex justify-between text-[10px] ${uiMuted} nexora-num`}>
                    <span>1st Rent</span>
                    <span>15th Payday</span>
                    <span>30th Payday</span>
                  </div>
                </div>

                <div
                  className={`md:col-span-5 p-5 rounded-[16px] border ${uiBorder} transition-opacity flex flex-col justify-between ${
                    webSection === 'Overview' || webSection === 'TFSA & RRSP'
                      ? 'opacity-100'
                      : 'opacity-45'
                  }`}
                >
                  <div>
                    <p className={`text-xs font-semibold ${uiInk}`}>
                      Contribution Room Tracker
                    </p>
                    <p className={`mt-2 text-2xl font-semibold ${uiMintText} nexora-num`}>
                      $4,500 left
                    </p>
                    <p className={`text-[11px] ${uiMuted} nexora-num`}>
                      $2,500 / $7,000 TFSA 2026 limit
                    </p>
                  </div>

                  <div className="my-3 flex items-center gap-1">
                    {Array.from({ length: 14 }).map((_, i) => (
                      <span
                        key={i}
                        className={`h-2 flex-1 rounded-full ${
                          i < 5
                            ? 'bg-[#36C9A0]'
                            : isDark
                            ? 'bg-[#1D2D49]'
                            : 'bg-[#E5E8EB]'
                        }`}
                      />
                    ))}
                  </div>

                  <div className={`pt-2 border-t ${uiBorder} flex justify-between text-xs`}>
                    <span className={uiMuted}>RRSP Refund Est.</span>
                    <span className={`font-semibold ${uiIceText} nexora-num`}>+$1,480</span>
                  </div>
                </div>
              </div>

              <div
                className={`p-5 rounded-[16px] border ${uiBorder} transition-opacity ${
                  webSection === 'Overview' ||
                  webSection === 'Invest' ||
                  webSection === 'Ask Nexora'
                    ? 'opacity-100'
                    : 'opacity-45'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <p className={`text-xs font-semibold ${uiInk}`}>Recent Fee-Free Orders</p>
                  <span className={`text-[11px] ${uiMintText} font-medium`}>
                    CAD-Listed Auto-Match Active
                  </span>
                </div>
                <div className={`grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs py-2.5 border-t ${uiBorder} items-center`}>
                  <div>
                    <p className={`font-semibold ${uiInk}`}>VFV.TO · TFSA</p>
                    <p className={`text-[11px] ${uiMuted}`}>Vanguard S&amp;P 500 CAD</p>
                  </div>
                  <div className="nexora-num">
                    <p className={uiMuted}>Amount</p>
                    <p className={`font-semibold ${uiInk}`}>$500.00 CAD</p>
                  </div>
                  <div className="nexora-num">
                    <p className={uiMuted}>Commission &amp; FX</p>
                    <p className={`font-semibold ${uiMintText}`}>$0.00 + $0.00</p>
                  </div>
                  <div className="nexora-num">
                    <p className={uiMuted}>Est. MER (0.09%)</p>
                    <p className={`font-semibold ${uiInk}`}>~$0.45/yr (Saves $9.80)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Alternating Dark / Light Marketing Website Showcase */}
        <div className="mt-10 rounded-[24px] overflow-hidden border border-[#91C5FF]/20">
          {/* Dark Hero Marketing Band */}
          <div className="relative bg-[#04101F] p-8 md:p-12 overflow-hidden">
            <ArtVisual
              src="/src/assets/images/nexora_sculpture_hero_1797309241290.jpg"
              alt="Abstract brushed chrome and electric blue 3D fintech sculpture"
              className="absolute inset-0 w-full h-full object-cover opacity-50"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(90deg, rgba(4,16,31,0.94) 0%, rgba(4,16,31,0.68) 65%, rgba(4,16,31,0.45) 100%)',
              }}
            />
            <div className="relative z-10 max-w-2xl space-y-4">
              <div className="flex items-center gap-2.5">
                <NexoraSymbol className="w-6 h-6" />
                <span className="text-xs font-semibold tracking-tight text-white">
                  nexora.app · Marketing Landing Concept
                </span>
              </div>
              <h3 className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-white">
                Banking clarity meets beginner-ready investing.
              </h3>
              <p className="text-sm md:text-base text-[#C3CCD9] leading-relaxed">
                Designed as an alternating dark-hero and editorial-light landing page so first-time investors experience futuristic visual craft alongside readable fee transparency.
              </p>
            </div>
          </div>

          {/* Alternating Clean Light Readability Band */}
          <div className="bg-[#FFFFFF] text-[#04101F] p-8 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#E5E8EB]">
            <div>
              <p className="text-[11px] font-label text-[#0062FF]">01 · Cash Flow</p>
              <p className="mt-1.5 text-lg font-semibold tracking-[-0.02em]">
                See safe surplus first
              </p>
              <p className="mt-1 text-xs text-[#6B7684] leading-relaxed">
                Rent, utilities, and paydays separate automatically before suggesting an investment transfer.
              </p>
            </div>
            <div>
              <p className="text-[11px] font-label text-[#158F6D]">02 · Registered Goals</p>
              <p className="mt-1.5 text-lg font-semibold tracking-[-0.02em]">
                Stay inside TFSA &amp; RRSP room
              </p>
              <p className="mt-1 text-xs text-[#6B7684] leading-relaxed">
                Visual contribution rings surface remaining CAD limits and estimated Ontario tax impact.
              </p>
            </div>
            <div>
              <p className="text-[11px] font-label text-[#0062FF]">03 · Fee Preview</p>
              <p className="mt-1.5 text-lg font-semibold tracking-[-0.02em]">
                Inspect every fee upfront
              </p>
              <p className="mt-1 text-xs text-[#6B7684] leading-relaxed">
                Plain-English receipts show $0.00 commissions, CAD FX matching, and yearly MER impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 09 · BRAND CAMPAIGN & 4 CORE THEMES                           */}
      {/* ===================================================================== */}
      <section
        id="nexora-campaign"
        className="scroll-mt-24 bg-[#04101F] text-white border border-[#91C5FF]/15 rounded-[32px] p-6 md:p-10"
      >
        <SlideIndexBar
          activeId="campaign"
          onJump={scrollToSlide}
          uiMode={uiMode}
          onToggleMode={setUiMode}
        />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-label text-[#36C9A0]">09 / Brand Campaign</p>
            <h2 className="mt-2.5 text-3xl md:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-balance">
              <span className="text-white">Four consistent campaign themes</span>{' '}
              <span className="text-[#C3CCD9]">built across sculptural studio visuals.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm text-[#C3CCD9] leading-relaxed">
            Every campaign frame aligns typography, nexora. signature placement, electric blue accents, and metallic studio depth without exaggerated claims.
          </p>
        </div>

        {/* 2x2 Editorial Brand Campaign Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {CAMPAIGN_FRAMES.map((frame) => (
            <div
              key={frame.num}
              className="rounded-[24px] overflow-hidden border border-[#91C5FF]/20 bg-[#101D32] flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#04101F]">
                <ArtVisual
                  src={frame.image}
                  alt={frame.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(4,16,31,0.25) 0%, rgba(4,16,31,0.88) 100%)',
                  }}
                />
                <div className="absolute top-4 left-5 right-5 flex items-center justify-between">
                  <div className="inline-flex items-center gap-2">
                    <NexoraSymbol className="w-5 h-5" />
                    <span className="text-xs font-semibold tracking-tight text-white">
                      nexora.
                    </span>
                  </div>
                  <span className="text-[11px] font-mono-tabular text-[#91C5FF]">
                    {frame.num} · {frame.badge}
                  </span>
                </div>
                <div className="absolute bottom-5 left-5 right-5">
                  <h3 className="text-2xl md:text-3xl font-semibold tracking-[-0.03em] text-white">
                    {frame.headline}
                  </h3>
                </div>
              </div>
              <div className="p-5 border-t border-[#91C5FF]/15">
                <p className="text-sm text-[#C3CCD9] leading-relaxed">{frame.subline}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Closing Reflection & Credits Footer */}
        <footer className="mt-8 bg-[#101D32] border border-[#91C5FF]/15 rounded-[24px] p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-2">
            <p className="text-[11px] font-label text-[#91C5FF]">
              Design Reflection &amp; Impact
            </p>
            <h3 className="text-lg md:text-xl font-semibold tracking-[-0.02em] text-white">
              Bridging everyday banking with beginner investing through dark-first clarity and transparent AI guidance.
            </h3>
            <p className="text-sm text-[#C3CCD9] leading-relaxed">
              By pairing sculptural fintech art direction with bi-weekly cash flow visibility, CRA contribution room guardrails, and plain-English pre-trade fee receipts, NEXORA keeps every decision legible across mobile and desktop.
            </p>
          </div>

          <div className="lg:col-span-4 bg-[#04101F] border border-[#91C5FF]/15 rounded-[16px] p-5 space-y-2 text-xs">
            <div className="flex items-center gap-2 text-white font-semibold">
              <Smartphone className="w-4 h-4 text-[#0062FF]" aria-hidden="true" />
              <Laptop className="w-4 h-4 text-[#36C9A0]" aria-hidden="true" />
              <Compass className="w-4 h-4 text-[#91C5FF]" aria-hidden="true" />
              <span>Project Credits</span>
            </div>
            <div className="pt-2 border-t border-[#C3CCD9]/15 space-y-1 text-[#C3CCD9]">
              <p>
                <strong className="text-white">Designer:</strong> Halyn Lee (Toronto, Canada)
              </p>
              <p>
                <strong className="text-white">Concept:</strong> NEXORA · Futuristic Fintech Identity
              </p>
              <p>
                <strong className="text-white">Focus:</strong> Dark-First UI, TFSA/RRSP, Fee Clarity
              </p>
            </div>
          </div>
        </footer>
      </section>
    </div>
  );
}
