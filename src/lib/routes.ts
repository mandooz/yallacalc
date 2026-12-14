import { LANGUAGES, type LangCode } from '@/config/languages';

export function getLangStaticPaths(): Array<{
  params: { lang: string | undefined };
  props: { lang: LangCode };
}> {
  return LANGUAGES.map((lang) => ({
    params: { lang: lang === 'en' ? undefined : lang },
    props: { lang },
  }));
}
