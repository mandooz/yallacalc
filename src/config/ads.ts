/**
 * Centralized Ad Network Configuration (Google AdSense, Adsterra, Monetag, PropPushMe).
 * Toggle `enabled: true` and enter your Publisher / Zone IDs when activating monetization.
 * All in-page slots enforce explicit min-height wrappers to prevent Cumulative Layout Shift (CLS).
 */
export const ADS_CONFIG = {
  googleAdsense: {
    enabled: false,
    publisherId: '', // e.g. "ca-pub-0000000000000000"
    autoAds: true,
  },

  globalScripts: {
    adsterraSocialBar: {
      enabled: false,
      scriptSrc: '', // e.g. "//pl12345678.highperformanceformat.com/..."
    },
    monetagTag: {
      enabled: false,
      scriptSrc: '', // e.g. "https://alwingulla.com/88/tag.min.js"
      zoneId: '',
    },
    propPushMe: {
      enabled: false,
      scriptSrc: '',
    },
  },

  slots: {
    headerLeaderboard: {
      enabled: false,
      label: 'Sponsored',
      minHeight: '90px',
      html: '',
    },
    inCalculatorTop: {
      enabled: false,
      label: 'Sponsored',
      minHeight: '90px',
      html: '',
    },
    inArticleNative: {
      enabled: false,
      label: 'Recommended',
      minHeight: '250px',
      html: '',
    },
    sidebarSquare: {
      enabled: false,
      label: 'Advertisement',
      minHeight: '250px',
      html: '',
    },
    footerBanner: {
      enabled: false,
      label: 'Sponsored',
      minHeight: '90px',
      html: '',
    },
  },
} as const;

export type AdSlotKey = keyof typeof ADS_CONFIG.slots;
