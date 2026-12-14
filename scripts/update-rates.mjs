/**
 * Daily Exchange Rates Updater
 * Source: Official Free ExchangeRate-API Open Access (https://open.er-api.com/v6/latest/USD)
 * Updates src/data/rates.json with live spot rates and 24h percentage deltas.
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const RATES_PATH = path.resolve(process.cwd(), 'src/data/rates.json');
const API_URL = 'https://open.er-api.com/v6/latest/USD';

const TRACKED_CURRENCIES = [
  'USD',
  'EGP',
  'SAR',
  'AED',
  'KWD',
  'QAR',
  'BHD',
  'OMR',
  'JOD',
  'EUR',
  'GBP',
  'BRL',
  'INR',
  'JPY',
  'TRY',
  'CAD',
  'AUD',
  'CHF',
  'CNY',
  'MXN',
  'MAD',
  'SGD',
  'KRW',
];

async function readPreviousRates() {
  try {
    const raw = await fs.readFile(RATES_PATH, 'utf8');
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function main() {
  console.log(`Fetching live FX rates from ${API_URL}...`);
  const res = await fetch(API_URL, {
    headers: { 'User-Agent': 'YallaCalc-FX-Updater/1.0 (+https://yallacalc.com)' },
  });

  if (!res.ok) {
    throw new Error(`open.er-api.com HTTP ${res.status}`);
  }

  const payload = await res.json();
  if (payload?.result !== 'success' || !payload?.rates) {
    throw new Error('Unexpected response structure from open.er-api.com');
  }

  const prev = await readPreviousRates();
  const prevRates = prev?.rates || {};

  const rates = {};
  const deltas = {};

  for (const code of TRACKED_CURRENCIES) {
    const val = Number(payload.rates[code]);
    if (!Number.isFinite(val) || val <= 0) {
      throw new Error(`Missing or invalid rate for ${code}`);
    }
    rates[code] = Number(val.toFixed(6));

    const prevVal = Number(prevRates[code]);
    if (Number.isFinite(prevVal) && prevVal > 0) {
      const pct = ((val - prevVal) / prevVal) * 100;
      deltas[code] = Number(pct.toFixed(3));
    } else {
      deltas[code] = 0;
    }
  }

  const out = {
    base: 'USD',
    source: 'open.er-api.com',
    updatedAt: payload.time_last_update_utc
      ? new Date(payload.time_last_update_utc).toISOString()
      : new Date().toISOString(),
    nextUpdateAt: payload.time_next_update_utc
      ? new Date(payload.time_next_update_utc).toISOString()
      : new Date(Date.now() + 86400000).toISOString(),
    rates,
    deltas,
  };

  await fs.mkdir(path.dirname(RATES_PATH), { recursive: true });
  await fs.writeFile(RATES_PATH, JSON.stringify(out, null, 2) + '\n', 'utf8');
  console.log(
    `Saved ${Object.keys(rates).length} currencies. USD/EGP=${rates.EGP}, USD/SAR=${rates.SAR}, USD/AED=${rates.AED}, USD/EUR=${rates.EUR}`
  );
}

main().catch((err) => {
  console.error('FX rate update failed:', err);
  process.exit(1);
});
