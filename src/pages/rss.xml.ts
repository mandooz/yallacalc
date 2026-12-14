import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '@/config/site';
import { CALCULATORS } from '@/i18n/calculators';
import { getAllTrends, getAllGuides } from '@/lib/content';
import { getLiveRates } from '@/lib/rates';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = () => {
  const rates = getLiveRates();
  const trendItems = getAllTrends().map((t) => ({
    title: `[${t.category}] ${t.locales.en.title}`,
    link: `${SITE_CONFIG.url}/news/${t.slug}`,
    date: new Date(t.publishedAt),
    desc: t.locales.en.whyItMatters,
  }));

  const guideItems = getAllGuides().map((g) => ({
    title: g.locales.en.title,
    link: `${SITE_CONFIG.url}/guides/${g.slug}`,
    date: new Date(g.publishedAt),
    desc: g.locales.en.subtitle,
  }));

  const calcItems = CALCULATORS.map((c) => ({
    title: c.title.en,
    link: `${SITE_CONFIG.url}/calc/${c.slug}`,
    date: new Date(rates.updatedAt),
    desc: c.description.en,
  }));

  const itemsXml = [...trendItems, ...guideItems, ...calcItems]
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, 50)
    .map(
      (item) => `
    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${item.link}</link>
      <guid isPermaLink="true">${item.link}</guid>
      <pubDate>${item.date.toUTCString()}</pubDate>
      <description>${escapeXml(item.desc)}</description>
    </item>`
    )
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_CONFIG.name)}</title>
    <link>${SITE_CONFIG.url}</link>
    <description>Global Smart Calculators and Daily Economic &amp; FX Trends in 8 Languages.</description>
    <language>en-us</language>
    <atom:link href="${SITE_CONFIG.url}/rss.xml" rel="self" type="application/rss+xml" />
    ${itemsXml}
  </channel>
</rss>`;

  return new Response(xml.trim(), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
