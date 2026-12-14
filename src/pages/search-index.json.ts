import type { APIRoute } from 'astro';
import { LANGUAGES, getLocalizedPath } from '@/config/languages';
import { CALCULATORS } from '@/i18n/calculators';
import { getAllTrends, getAllGuides } from '@/lib/content';

export const GET: APIRoute = () => {
  const items: Array<{
    type: 'calculator' | 'trend' | 'guide';
    slug: string;
    category: string;
    titles: Record<string, string>;
    descriptions: Record<string, string>;
    keywords: string;
    urls: Record<string, string>;
  }> = [];

  for (const calc of CALCULATORS) {
    const urls: Record<string, string> = {};
    for (const lang of LANGUAGES) {
      urls[lang] = getLocalizedPath(lang, `/calc/${calc.slug}`);
    }
    items.push({
      type: 'calculator',
      slug: calc.slug,
      category: calc.category,
      titles: calc.title,
      descriptions: calc.description,
      keywords: Object.values(calc.keywords).join(' '),
      urls,
    });
  }

  for (const trend of getAllTrends()) {
    const titles: Record<string, string> = {};
    const descriptions: Record<string, string> = {};
    const urls: Record<string, string> = {};
    for (const lang of LANGUAGES) {
      titles[lang] = trend.locales[lang]?.title || trend.locales.en.title;
      descriptions[lang] = trend.locales[lang]?.whyItMatters || trend.locales.en.whyItMatters;
      urls[lang] = getLocalizedPath(lang, `/news/${trend.slug}`);
    }
    items.push({
      type: 'trend',
      slug: trend.slug,
      category: trend.category,
      titles,
      descriptions,
      keywords: `${trend.category} ${trend.slug}`,
      urls,
    });
  }

  for (const guide of getAllGuides()) {
    const titles: Record<string, string> = {};
    const descriptions: Record<string, string> = {};
    const urls: Record<string, string> = {};
    for (const lang of LANGUAGES) {
      titles[lang] = guide.locales[lang]?.title || guide.locales.en.title;
      descriptions[lang] = guide.locales[lang]?.subtitle || guide.locales.en.subtitle;
      urls[lang] = getLocalizedPath(lang, `/guides/${guide.slug}`);
    }
    items.push({
      type: 'guide',
      slug: guide.slug,
      category: 'guide',
      titles,
      descriptions,
      keywords: `${guide.slug} formula guide`,
      urls,
    });
  }

  return new Response(JSON.stringify(items), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
