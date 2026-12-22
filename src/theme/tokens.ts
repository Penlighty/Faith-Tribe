export interface TonalPalette {
  seed: string;
  bgTint: string;
  surfaceContainer: string;
  surfaceContainerHigh: string;
  surfaceContainerHighest?: string;
  surfaceCard: string;
  primaryAction: string;
  primaryActionHover: string;
  primaryActionText: string;
  onContainer: string;
  onContainerVariant: string;
  chipBg: string;
  chipText: string;
  accentSecondary: string;
  borderTint: string;
}

export interface ThemeColors {
  light: TonalPalette;
  dark: TonalPalette;
}

const CANONICAL_LIGHT_BASE = {
  bgTint: '#F6F5F0',
  surfaceCard: '#FFFFFF',
  primaryAction: '#2F5D3A',
  primaryActionHover: '#24482D',
  primaryActionText: '#FFFFFF',
  onContainer: '#1B2A21',
  onContainerVariant: '#4A5A4F',
  accentSecondary: '#B87D18',
  borderTint: 'rgba(27, 42, 33, 0.1)',
};

const CANONICAL_DARK_BASE = {
  bgTint: '#111714',
  surfaceCard: '#1A241E',
  primaryAction: '#86D696',
  primaryActionHover: '#9BE0A9',
  primaryActionText: '#0A2E14',
  onContainer: '#E6ECE7',
  onContainerVariant: '#A8B7AC',
  accentSecondary: '#E4B45A',
  borderTint: 'rgba(230, 236, 231, 0.12)',
};

// Unified Faith Tribe palettes — consistent Sacred Forest primary + warm ivory/forest canvas with gentle game container tinting
export const PALETTE_PRESETS: Record<string, { light: TonalPalette; dark: TonalPalette }> = {
  // Default App Palette (Warm Ivory & Sacred Forest)
  lavender: {
    light: {
      ...CANONICAL_LIGHT_BASE,
      seed: '#2F5D3A',
      surfaceContainer: '#ECEBE4',
      surfaceContainerHigh: '#E2E0D7',
      surfaceContainerHighest: '#D7D5CA',
      chipBg: '#E6E4DC',
      chipText: '#1B2A21',
    },
    dark: {
      ...CANONICAL_DARK_BASE,
      seed: '#86D696',
      surfaceContainer: '#18211C',
      surfaceContainerHigh: '#212D26',
      surfaceContainerHighest: '#2A3830',
      chipBg: '#243129',
      chipText: '#E6ECE7',
    },
  },
  // Warm Parchment Gold (Who Said That, Six Degrees)
  butter: {
    light: {
      ...CANONICAL_LIGHT_BASE,
      seed: '#EDE58C',
      surfaceContainer: '#F2EFE0',
      surfaceContainerHigh: '#EAE4CC',
      surfaceContainerHighest: '#DFD8BA',
      chipBg: '#EFEAD3',
      chipText: '#2A250A',
    },
    dark: {
      ...CANONICAL_DARK_BASE,
      seed: '#37320D',
      surfaceContainer: '#1C221A',
      surfaceContainerHigh: '#262E22',
      surfaceContainerHighest: '#30392B',
      chipBg: '#2B3224',
      chipText: '#ECEAE0',
    },
  },
  // Botanical Mint (Tares Among the Wheat, One Accord)
  mint: {
    light: {
      ...CANONICAL_LIGHT_BASE,
      seed: '#CFEFD2',
      surfaceContainer: '#E7F1E8',
      surfaceContainerHigh: '#DAE9DC',
      surfaceContainerHighest: '#CBE0CE',
      chipBg: '#E0EEE2',
      chipText: '#15301C',
    },
    dark: {
      ...CANONICAL_DARK_BASE,
      seed: '#1B3522',
      surfaceContainer: '#17231C',
      surfaceContainerHigh: '#1F2F25',
      surfaceContainerHighest: '#283B2F',
      chipBg: '#213328',
      chipText: '#E3F0E6',
    },
  },
  // Warm Terracotta Sand (Hot Coal)
  peach: {
    light: {
      ...CANONICAL_LIGHT_BASE,
      seed: '#FCE3C8',
      surfaceContainer: '#F4EDE4',
      surfaceContainerHigh: '#ECE1D3',
      surfaceContainerHighest: '#E2D3C1',
      chipBg: '#EFE5D8',
      chipText: '#2E1F14',
    },
    dark: {
      ...CANONICAL_DARK_BASE,
      seed: '#3A2617',
      surfaceContainer: '#1D201B',
      surfaceContainerHigh: '#272B24',
      surfaceContainerHighest: '#32362D',
      chipBg: '#2B2F27',
      chipText: '#EFEAE4',
    },
  },
  // Soft Rose Clay (Fake-a-Proverb)
  blush: {
    light: {
      ...CANONICAL_LIGHT_BASE,
      seed: '#F9D6DB',
      surfaceContainer: '#F3EAE9',
      surfaceContainerHigh: '#EBDDDC',
      surfaceContainerHighest: '#E1CECD',
      chipBg: '#EFE3E2',
      chipText: '#2D1D1F',
    },
    dark: {
      ...CANONICAL_DARK_BASE,
      seed: '#381C22',
      surfaceContainer: '#1C1F1D',
      surfaceContainerHigh: '#262A27',
      surfaceContainerHighest: '#303632',
      chipBg: '#292D2A',
      chipText: '#EDE8E8',
    },
  },
  // Soft Slate Sage (Shelf Rush)
  purple: {
    light: {
      ...CANONICAL_LIGHT_BASE,
      seed: '#E8D2E8',
      surfaceContainer: '#EFEBF0',
      surfaceContainerHigh: '#E6DFE8',
      surfaceContainerHighest: '#DAD1DD',
      chipBg: '#EAE4EC',
      chipText: '#281E2B',
    },
    dark: {
      ...CANONICAL_DARK_BASE,
      seed: '#26332A',
      surfaceContainer: '#18211C',
      surfaceContainerHigh: '#212D26',
      surfaceContainerHighest: '#2A3830',
      chipBg: '#243129',
      chipText: '#E6ECE7',
    },
  },
  // Soft River Mist (Bible or Not)
  cyan: {
    light: {
      ...CANONICAL_LIGHT_BASE,
      seed: '#CFFAFE',
      surfaceContainer: '#E9F1F0',
      surfaceContainerHigh: '#DCE8E7',
      surfaceContainerHighest: '#CEDEDC',
      chipBg: '#E1ECEB',
      chipText: '#152A2C',
    },
    dark: {
      ...CANONICAL_DARK_BASE,
      seed: '#1B3332',
      surfaceContainer: '#162220',
      surfaceContainerHigh: '#1E2E2B',
      surfaceContainerHighest: '#273A37',
      chipBg: '#20322F',
      chipText: '#E3EEEC',
    },
  },
};

// Aliases for game IDs
PALETTE_PRESETS['fake-a-proverb'] = PALETTE_PRESETS.blush;
PALETTE_PRESETS['tares-among-the-wheat'] = PALETTE_PRESETS.mint;
PALETTE_PRESETS['hot-coal'] = PALETTE_PRESETS.peach;
PALETTE_PRESETS['who-said'] = PALETTE_PRESETS.butter;
PALETTE_PRESETS['who-said-that'] = PALETTE_PRESETS.butter;
PALETTE_PRESETS['testament-sort'] = PALETTE_PRESETS.lavender;
PALETTE_PRESETS['shelf-rush'] = PALETTE_PRESETS.purple;
PALETTE_PRESETS['blueprint-from-the-mountain'] = PALETTE_PRESETS.lavender;
PALETTE_PRESETS['one-accord'] = PALETTE_PRESETS.mint;
PALETTE_PRESETS['six-degrees-of-abraham'] = PALETTE_PRESETS.butter;
PALETTE_PRESETS['bible-or-not'] = PALETTE_PRESETS.cyan;


export const SHAPE_TOKENS = {
  cardRadius: '28px',
  heroRadius: '32px',
  pillRadius: '9999px',
  sheetRadius: '32px',
  buttonPill: '9999px',
  buttonMorphed: '22px',
} as const;

export const TYPOGRAPHY = {
  screenTitle: 'text-[28px] sm:text-[32px] font-extrabold tracking-tight',
  sectionTitle: 'text-[20px] font-bold tracking-tight',
  heroPrompt: 'text-[22px] sm:text-[24px] font-bold leading-snug',
  cardTitle: 'text-[17px] font-bold leading-tight',
  cardSubtitle: 'text-[13px] font-medium opacity-80',
  bodyText: 'text-[15px] leading-relaxed',
  labelCaps: 'text-[11px] font-bold uppercase tracking-wider',
  tabularNumber: 'font-mono tabular-nums font-bold tracking-tight',
} as const;

export const SPRING_TRANSITION = {
  type: 'spring',
  damping: 26,
  stiffness: 320,
} as const;

export const GENTLE_SPRING = {
  type: 'spring',
  damping: 30,
  stiffness: 240,
} as const;
