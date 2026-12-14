import fs from 'node:fs';
import path from 'node:path';
import type { GuideEntry, TrendEntry } from '@/types/content';

const TRENDS_DIR = path.resolve(process.cwd(), 'src/data/trends');
const GUIDES_DIR = path.resolve(process.cwd(), 'src/data/guides');

function readJsonCollection<T>(dirPath: string): T[] {
  if (!fs.existsSync(dirPath)) return [];
  const files = fs.readdirSync(dirPath).filter((f) => f.endsWith('.json'));
  return files.map((file) => {
    const raw = fs.readFileSync(path.join(dirPath, file), 'utf8');
    return JSON.parse(raw) as T;
  });
}

let cachedTrends: TrendEntry[] | null = null;
let cachedGuides: GuideEntry[] | null = null;

export function getAllTrends(): TrendEntry[] {
  if (!cachedTrends) {
    cachedTrends = readJsonCollection<TrendEntry>(TRENDS_DIR).sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  }
  return cachedTrends;
}

export function getTrendBySlug(slug: string): TrendEntry | undefined {
  return getAllTrends().find((t) => t.slug === slug);
}

export function getAllGuides(): GuideEntry[] {
  if (!cachedGuides) {
    cachedGuides = readJsonCollection<GuideEntry>(GUIDES_DIR).sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  }
  return cachedGuides;
}

export function getGuideBySlug(slug: string): GuideEntry | undefined {
  return getAllGuides().find((g) => g.slug === slug);
}
