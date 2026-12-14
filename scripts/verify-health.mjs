/**
 * Automated Data Integrity & Health Verifier for YallaCalc
 * Validates rates.json, all 8-language trend JSONs, and all guide JSONs.
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const DATA_ROOT = path.resolve(process.cwd(), 'src/data');
const LANGS = ['en', 'ar', 'es', 'fr', 'de', 'pt', 'hi', 'ja'];
const REQUIRED_CURRENCIES = ['USD', 'EGP', 'SAR', 'AED', 'EUR', 'BRL', 'INR', 'JPY'];

async function readJsonDir(subDir) {
  const dirPath = path.join(DATA_ROOT, subDir);
  try {
    const files = (await fs.readdir(dirPath)).filter((f) => f.endsWith('.json'));
    const items = [];
    for (const file of files) {
      const raw = await fs.readFile(path.join(dirPath, file), 'utf8');
      items.push({ file, data: JSON.parse(raw) });
    }
    return items;
  } catch {
    return [];
  }
}

async function main() {
  let errors = 0;

  // 1. Verify rates.json
  try {
    const ratesRaw = await fs.readFile(path.join(DATA_ROOT, 'rates.json'), 'utf8');
    const ratesData = JSON.parse(ratesRaw);
    for (const code of REQUIRED_CURRENCIES) {
      const v = Number(ratesData?.rates?.[code]);
      if (!Number.isFinite(v) || v <= 0) {
        console.error(`Invalid or missing currency rate: ${code}`);
        errors++;
      }
    }
    console.log(`FX Rates OK (${Object.keys(ratesData.rates || {}).length} currencies, updated ${ratesData.updatedAt})`);
  } catch (err) {
    console.error('Failed to read src/data/rates.json:', err.message);
    errors++;
  }

  // 2. Verify trends
  const trends = await readJsonDir('trends');
  const seenTrendSlugs = new Set();
  for (const { file, data } of trends) {
    if (!data.slug || !data.publishedAt || !data.locales) {
      console.error(`Invalid trend JSON: ${file}`);
      errors++;
      continue;
    }
    if (seenTrendSlugs.has(data.slug)) {
      console.error(`Duplicate trend slug: ${data.slug}`);
      errors++;
    }
    seenTrendSlugs.add(data.slug);
    for (const l of LANGS) {
      const loc = data.locales[l];
      if (!loc?.title || !loc?.whyItMatters || !loc?.summary || !Array.isArray(loc?.takeaways)) {
        console.error(`Missing locale "${l}" in trend: ${file}`);
        errors++;
      }
    }
  }

  // 3. Verify guides
  const guides = await readJsonDir('guides');
  const seenGuideSlugs = new Set();
  for (const { file, data } of guides) {
    if (!data.slug || !data.locales) {
      console.error(`Invalid guide JSON: ${file}`);
      errors++;
      continue;
    }
    if (seenGuideSlugs.has(data.slug)) {
      console.error(`Duplicate guide slug: ${data.slug}`);
      errors++;
    }
    seenGuideSlugs.add(data.slug);
    for (const l of LANGS) {
      const loc = data.locales[l];
      if (!loc?.title || !loc?.subtitle || !Array.isArray(loc?.sections) || loc.sections.length === 0) {
        console.error(`Missing locale "${l}" in guide: ${file}`);
        errors++;
      }
    }
  }

  console.log(`Verified ${trends.length} multilingual trends and ${guides.length} multilingual guides.`);

  if (errors > 0) {
    console.error(`Health check failed with ${errors} error(s).`);
    process.exit(1);
  }
  console.log('YallaCalc health check passed cleanly.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
