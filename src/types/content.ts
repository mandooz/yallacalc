import type { LangCode } from '@/config/languages';
import type { CategorySlug, IconName } from '@/config/site';

export type LocalizedText = Record<LangCode, string>;

export interface FaqItem {
  q: string;
  a: string;
}

export interface CalculatorMeta {
  slug: string;
  category: CategorySlug;
  icon: IconName;
  badgeKey: string;
  rpmTier: 'high' | 'medium';
  title: LocalizedText;
  shortTitle: LocalizedText;
  description: LocalizedText;
  keywords: LocalizedText;
  faqs: Record<LangCode, FaqItem[]>;
}

export interface RatesData {
  base: 'USD';
  source: string;
  updatedAt: string;
  nextUpdateAt: string;
  rates: Record<string, number>;
  deltas: Record<string, number>;
}

export interface LocalizedTrendContent {
  title: string;
  whyItMatters: string;
  summary: string;
  takeaways: string[];
}

export interface TrendEntry {
  slug: string;
  category: string;
  publishedAt: string;
  sourceName: string;
  relatedCalcSlug: string;
  locales: Record<LangCode, LocalizedTrendContent>;
}

export interface GuideSection {
  heading: string;
  body: string;
}

export interface LocalizedGuideContent {
  title: string;
  subtitle: string;
  keyFormula: string;
  sections: GuideSection[];
}

export interface GuideEntry {
  slug: string;
  publishedAt: string;
  readTimeMin: number;
  relatedCalcSlug: string;
  locales: Record<LangCode, LocalizedGuideContent>;
}
