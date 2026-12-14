export const SITE_CONFIG = {
  name: 'YallaCalc',
  shortName: 'YallaCalc',
  domain: 'yallacalc.com',
  url: import.meta.env.SITE || 'https://yallacalc.com',
  email: 'contact@yallacalc.com',
  githubRepo: 'mandooz/yallacalc',
  indexNowKey: 'c8e4b2a9d1f640369a5c8e2f1b4d8842',
  cloudflareAnalyticsToken: '',
  defaultOgImage: '/images/og-cover.png',
} as const;

export type CategorySlug = 'finance' | 'fx-salary' | 'creator' | 'health' | 'ai-business';

export type IconName =
  | 'trending'
  | 'bank'
  | 'globe'
  | 'wallet'
  | 'play'
  | 'heart'
  | 'cpu'
  | 'percent'
  | 'briefcase'
  | 'shield'
  | 'book'
  | 'chart';

export const CALCULATOR_CATEGORIES: ReadonlyArray<{
  slug: CategorySlug;
  icon: IconName;
}> = [
  { slug: 'finance', icon: 'trending' },
  { slug: 'fx-salary', icon: 'globe' },
  { slug: 'creator', icon: 'play' },
  { slug: 'health', icon: 'heart' },
  { slug: 'ai-business', icon: 'cpu' },
];

export const FEATURED_CURRENCIES = [
  'USD',
  'EGP',
  'SAR',
  'AED',
  'KWD',
  'QAR',
  'EUR',
  'GBP',
  'BRL',
  'INR',
  'JPY',
  'TRY',
  'CAD',
  'CHF',
  'AUD',
  'JOD',
  'OMR',
  'BHD',
] as const;
