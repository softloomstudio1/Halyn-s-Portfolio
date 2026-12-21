export const DESIGN_TOKENS = {
  colors: {
    primary: '#315EFB',
    primaryText: '#191F28',
    background: '#FFFFFF',
    secondaryBackground: '#F5F7FA',
    secondaryText: '#6B7684',
    border: '#E5E8EB',
    softBlue: '#EDF2FF',
    accentYellow: '#FFF4D1',
    darkNavy: '#101828',
  },
  typography: {
    english: 'Manrope',
    korean: 'Pretendard',
    mono: 'IBM Plex Mono',
  },
  layout: {
    maxContentWidth: '1200px',
    buttonRadius: '12px',
    projectImageRadius: '24px',
  },
  motion: {
    pageEntranceMs: 500,
    imageHoverMs: 300,
    buttonHoverMs: 200,
    scrollRevealMs: 400,
  },
} as const;
