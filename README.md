# YallaCalc (`yallacalc.com`)

Global Smart Calculators Encyclopedia in **8 languages** (`en`, `ar`, `es`, `fr`, `de`, `pt`, `hi`, `ja`) with full `hreflang`, live daily exchange rates, instant contextual smart analysis, and daily AI economic trend briefs.

## Architecture (100% Free Static Edge)

- **Framework:** Astro 5 (`output: 'static'`, `trailingSlash: 'never'`)
- **Hosting:** Cloudflare Pages (`yallacalc.com`)
- **Live FX Feed:** Daily sync via `open.er-api.com` (`scripts/update-rates.mjs` -> `src/data/rates.json`)
- **Daily Economic Briefs:** GitHub Actions + `@google/genai` (`gemini-3.5-flash-lite`) generating 8-language briefs + IndexNow pings (`scripts/update-trends.mjs`)
- **SEO & Monetization:** Full 8-language `hreflang` + `x-default`, `WebApplication` & `FAQPage` JSON-LD, `@astrojs/sitemap`, RSS 2.0, PWA, ShareBar, and CLS-safe `src/config/ads.ts` ready for AdSense / Adsterra / Monetag.

## Commands

```bash
npm install
npm run update-rates    # Fetch live FX rates from open.er-api.com
npm run verify-health   # Validate FX rates, trends, and guides across all 8 languages
npm run build           # Run astro check && astro build
```
