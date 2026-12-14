/**
 * Daily Economic, FX & Personal Finance Trends Generator
 * Sources: Live FX rates (src/data/rates.json) + Public Business RSS (BBC Business)
 * AI Engine: Google Gemini (@google/genai) with structured 8-language JSON schema output
 * Indexing: Instant IndexNow ping across all 8 language editions
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { GoogleGenAI, Type } from '@google/genai';

const TRENDS_DIR = path.resolve(process.cwd(), 'src/data/trends');
const RATES_PATH = path.resolve(process.cwd(), 'src/data/rates.json');
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const MAX_TRENDS_PER_RUN = Number(process.env.MAX_TRENDS_PER_RUN || 2);

const SITE_URL = 'https://yallacalc.com';
const INDEXNOW_KEY = 'c8e4b2a9d1f640369a5c8e2f1b4d8842';
const LANGS = ['en', 'ar', 'es', 'fr', 'de', 'pt', 'hi', 'ja'];
const VALID_CALC_SLUGS = [
  'compound-interest',
  'loan-mortgage',
  'currency-converter',
  'salary-tax',
  'roi-savings',
  'youtube-revenue',
  'tiktok-creator',
  'freelance-rate',
  'bmi-body',
  'calories-tdee',
  'ai-token-cost',
  'percentage-margin',
];

function slugify(input) {
  return String(input || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function decodeXml(str) {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

async function readRates() {
  const raw = await fs.readFile(RATES_PATH, 'utf8');
  return JSON.parse(raw);
}

async function getExistingFiles() {
  await fs.mkdir(TRENDS_DIR, { recursive: true });
  const files = await fs.readdir(TRENDS_DIR);
  return new Set(files.filter((f) => f.endsWith('.json')).map((f) => f.replace(/\.json$/, '')));
}

async function fetchPublicMacroHeadlines() {
  const feeds = [
    { name: 'BBC Business', url: 'https://feeds.bbci.co.uk/news/business/rss.xml' },
  ];
  const collected = [];
  for (const feed of feeds) {
    try {
      const res = await fetch(feed.url, { headers: { 'User-Agent': 'YallaCalc-TrendsBot/1.0' } });
      if (!res.ok) continue;
      const xml = await res.text();
      const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 5);
      for (const m of items) {
        const block = m[1];
        const title = decodeXml((block.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
        const desc = decodeXml((block.match(/<description>([\s\S]*?)<\/description>/) || [])[1] || '');
        if (title) {
          collected.push({ source: feed.name, title, desc: desc.slice(0, 350) });
        }
      }
    } catch (err) {
      console.warn(`RSS fetch warning (${feed.name}):`, err.message);
    }
  }
  return collected;
}

const localeItemSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    whyItMatters: { type: Type.STRING },
    summary: { type: Type.STRING },
    takeaways: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: ['title', 'whyItMatters', 'summary', 'takeaways'],
};

const trendResponseSchema = {
  type: Type.OBJECT,
  properties: {
    slugTopic: { type: Type.STRING },
    category: {
      type: Type.STRING,
      enum: ['FX & Markets', 'Personal Finance', 'Creator Economy', 'AI Economics'],
    },
    relatedCalcSlug: {
      type: Type.STRING,
      enum: VALID_CALC_SLUGS,
    },
    locales: {
      type: Type.OBJECT,
      properties: Object.fromEntries(LANGS.map((l) => [l, localeItemSchema])),
      required: LANGS,
    },
  },
  required: ['slugTopic', 'category', 'relatedCalcSlug', 'locales'],
};

async function generateBrief(ai, rates, headline, anglePrompt) {
  const fxContext = `Live USD Rates (${rates.updatedAt}): EGP=${rates.rates.EGP}, SAR=${rates.rates.SAR}, AED=${rates.rates.AED}, EUR=${rates.rates.EUR}, BRL=${rates.rates.BRL}, INR=${rates.rates.INR}, JPY=${rates.rates.JPY}, GBP=${rates.rates.GBP}.`;
  const newsContext = headline
    ? `Macro Headline (${headline.source}): ${headline.title} — ${headline.desc}`
    : 'Focus on actionable global FX, interest rates, savings yields, or digital creator/AI economics.';

  const prompt = `You are a senior financial and economic analyst for YallaCalc (yallacalc.com).
Create one concise, practical, verified daily economic & calculator intelligence brief.
${fxContext}
${newsContext}
Focus Angle: ${anglePrompt}

Strict Requirements:
- "slugTopic": concise 3-5 lowercase ASCII words separated by hyphens (e.g. "usd-egp-remittance-strategy")
- Provide natural, native-quality editorial localization in ALL 8 languages:
  - en (English)
  - ar (Modern Standard Arabic clearly relevant to Egypt, Saudi Arabia & Gulf readers, mentioning EGP/SAR/AED naturally where relevant)
  - es (Spanish)
  - fr (French)
  - de (German)
  - pt (Portuguese - Brazil/Global)
  - hi (Hindi)
  - ja (Japanese)
- Keep "title" under 95 chars, "whyItMatters" 1-2 crisp sentences, "summary" 2-3 crisp sentences, and "takeaways" exactly 3 short bullet strings per language.
- Do not fabricate fake statistics; anchor any FX numbers to the provided live USD rates.`;

  let response;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: trendResponseSchema,
          temperature: 0.25,
        },
      });
      break;
    } catch (err) {
      if (attempt === 3) throw err;
      await sleep(3000 * attempt);
    }
  }

  return JSON.parse(response.text);
}

async function submitIndexNow(urls) {
  if (!urls.length) return;
  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: 'yallacalc.com',
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
        urlList: urls,
      }),
    });
    console.log(`IndexNow ping status: ${res.status} (${urls.length} URLs)`);
  } catch (err) {
    console.warn('IndexNow warning:', err.message);
  }
}

async function main() {
  if (!GEMINI_API_KEY) {
    console.log('GEMINI_API_KEY missing. Skipping AI trend generation (dry-run).');
    return;
  }

  const rates = await readRates();
  const existing = await getExistingFiles();
  const headlines = await fetchPublicMacroHeadlines();
  const today = new Date().toISOString().slice(0, 10);

  const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
  const newUrls = [];
  let created = 0;

  const angles = [
    'Analyze today’s live FX movements across USD, EGP, SAR, AED, EUR, BRL, INR, and JPY and what they mean for cross-border salaries, remittances, and savings.',
    'Analyze practical personal finance, interest/savings yields, creator RPM, or AI token pricing shifts linked to current macro news.',
  ];

  for (let i = 0; i < Math.min(MAX_TRENDS_PER_RUN, angles.length); i++) {
    const headline = headlines[i] || null;
    try {
      const generated = await generateBrief(ai, rates, headline, angles[i]);
      const slugBase = slugify(generated.slugTopic) || `daily-brief-${i + 1}`;
      const slug = `${today}-${slugBase}`;
      if (existing.has(slug)) {
        console.log(`Skipping existing brief: ${slug}`);
        continue;
      }

      const entry = {
        slug,
        category: generated.category,
        publishedAt: new Date().toISOString(),
        sourceName: headline ? `${headline.source} + open.er-api.com` : 'YallaCalc FX & Macro Desk',
        relatedCalcSlug: VALID_CALC_SLUGS.includes(generated.relatedCalcSlug)
          ? generated.relatedCalcSlug
          : 'currency-converter',
        locales: generated.locales,
      };

      await fs.writeFile(
        path.join(TRENDS_DIR, `${slug}.json`),
        JSON.stringify(entry, null, 2) + '\n',
        'utf8'
      );
      existing.add(slug);
      created++;

      for (const lang of LANGS) {
        const prefix = lang === 'en' ? '' : `/${lang}`;
        newUrls.push(`${SITE_URL}${prefix}/news/${slug}`);
      }
      await sleep(2500);
    } catch (err) {
      console.error(`Trend generation error (#${i + 1}):`, err.message);
    }
  }

  console.log(`Done! Created ${created} multilingual daily trend briefs.`);
  if (newUrls.length > 0) {
    for (const lang of LANGS) {
      const prefix = lang === 'en' ? '' : `/${lang}`;
      newUrls.push(`${SITE_URL}${prefix}/news`);
      newUrls.push(`${SITE_URL}${prefix}/calc/currency-converter`);
    }
    await submitIndexNow(newUrls);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
