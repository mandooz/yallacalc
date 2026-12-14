import ratesJson from '@/data/rates.json';
import type { RatesData } from '@/types/content';

export function getLiveRates(): RatesData {
  return ratesJson as RatesData;
}

export function convertRate(amount: number, from: string, to: string, rates: Record<string, number>): number {
  const f = rates[from] ?? 1;
  const t = rates[to] ?? 1;
  return (amount / f) * t;
}

export function formatFxDate(isoString: string, locale = 'en-US'): string {
  try {
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(isoString));
  } catch {
    return isoString.slice(0, 10);
  }
}
