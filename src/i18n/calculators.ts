import { CALCULATORS_PART_1 } from './calculators-part1';
import { CALCULATORS_PART_2 } from './calculators-part2';
import type { CalculatorMeta } from '@/types/content';

export const CALCULATORS: CalculatorMeta[] = [
  ...CALCULATORS_PART_1,
  ...CALCULATORS_PART_2,
];

export function getCalculatorBySlug(slug: string): CalculatorMeta | undefined {
  return CALCULATORS.find((c) => c.slug === slug);
}

export function getRelatedCalculators(slug: string, limit = 3): CalculatorMeta[] {
  const current = getCalculatorBySlug(slug);
  if (!current) return CALCULATORS.slice(0, limit);
  const sameCategory = CALCULATORS.filter(
    (c) => c.slug !== slug && c.category === current.category
  );
  const others = CALCULATORS.filter(
    (c) => c.slug !== slug && c.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
