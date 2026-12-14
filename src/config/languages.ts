export const LANGUAGES = ['en', 'ar', 'es', 'fr', 'de', 'pt', 'hi', 'ja'] as const;

export type LangCode = (typeof LANGUAGES)[number];

export interface LanguageMeta {
  code: LangCode;
  name: string;
  nativeName: string;
  regionNote: string;
  dir: 'ltr' | 'rtl';
  hreflang: string;
  ogLocale: string;
  intlLocale: string;
  defaultCurrency: string;
}

export const LANGUAGE_META: Record<LangCode, LanguageMeta> = {
  en: {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    regionNote: 'Global',
    dir: 'ltr',
    hreflang: 'en',
    ogLocale: 'en_US',
    intlLocale: 'en-US',
    defaultCurrency: 'USD',
  },
  ar: {
    code: 'ar',
    name: 'Arabic',
    nativeName: 'العربية',
    regionNote: 'مصر والسعودية والخليج',
    dir: 'rtl',
    hreflang: 'ar',
    ogLocale: 'ar_SA',
    intlLocale: 'ar-EG',
    defaultCurrency: 'EGP',
  },
  es: {
    code: 'es',
    name: 'Spanish',
    nativeName: 'Español',
    regionNote: 'Global / LatAm',
    dir: 'ltr',
    hreflang: 'es',
    ogLocale: 'es_ES',
    intlLocale: 'es-ES',
    defaultCurrency: 'EUR',
  },
  fr: {
    code: 'fr',
    name: 'French',
    nativeName: 'Français',
    regionNote: 'FR / MENA',
    dir: 'ltr',
    hreflang: 'fr',
    ogLocale: 'fr_FR',
    intlLocale: 'fr-FR',
    defaultCurrency: 'EUR',
  },
  de: {
    code: 'de',
    name: 'German',
    nativeName: 'Deutsch',
    regionNote: 'DACH',
    dir: 'ltr',
    hreflang: 'de',
    ogLocale: 'de_DE',
    intlLocale: 'de-DE',
    defaultCurrency: 'EUR',
  },
  pt: {
    code: 'pt',
    name: 'Portuguese',
    nativeName: 'Português',
    regionNote: 'Brasil / PT',
    dir: 'ltr',
    hreflang: 'pt',
    ogLocale: 'pt_BR',
    intlLocale: 'pt-BR',
    defaultCurrency: 'BRL',
  },
  hi: {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    regionNote: 'India',
    dir: 'ltr',
    hreflang: 'hi',
    ogLocale: 'hi_IN',
    intlLocale: 'hi-IN',
    defaultCurrency: 'INR',
  },
  ja: {
    code: 'ja',
    name: 'Japanese',
    nativeName: '日本語',
    regionNote: 'Japan',
    dir: 'ltr',
    hreflang: 'ja',
    ogLocale: 'ja_JP',
    intlLocale: 'ja-JP',
    defaultCurrency: 'JPY',
  },
};

export function isValidLang(value: string | undefined): value is LangCode {
  return Boolean(value && (LANGUAGES as readonly string[]).includes(value));
}

export function normalizeBasePath(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (clean === '/') return '/';
  return clean.replace(/\/+$/, '');
}

export function getLocalizedPath(lang: LangCode, basePath: string): string {
  const clean = normalizeBasePath(basePath);
  if (lang === 'en') return clean;
  return clean === '/' ? `/${lang}` : `/${lang}${clean}`;
}

export function stripLangPrefix(pathname: string): { lang: LangCode; basePath: string } {
  const normalized = normalizeBasePath(pathname);
  const parts = normalized.split('/').filter(Boolean);
  if (parts.length > 0 && isValidLang(parts[0]) && parts[0] !== 'en') {
    const rest = parts.slice(1).join('/');
    return {
      lang: parts[0],
      basePath: rest ? `/${rest}` : '/',
    };
  }
  return { lang: 'en', basePath: normalized };
}
