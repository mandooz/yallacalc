import { FEATURED_CURRENCIES } from '@/config/site';
import type { LangCode } from '@/config/languages';

export interface CalcFieldSpec {
  name: string;
  labelKey: string;
  type: 'number' | 'select' | 'currency';
  step?: string;
  min?: number;
  max?: number;
  fullWidth?: boolean;
  options?: Array<{ value: string; labelKey: string }>;
  defaultValue: string | number;
}

export interface CalcPresetSpec {
  labelKey: string;
  values: Record<string, string | number>;
}

export interface CalcSchema {
  fields: CalcFieldSpec[];
  presets: CalcPresetSpec[];
}

export const CURRENCY_OPTIONS = [...FEATURED_CURRENCIES];

export function getCalcSchema(slug: string, lang: LangCode): CalcSchema {
  const defaultCur =
    lang === 'ar'
      ? 'EGP'
      : lang === 'pt'
        ? 'BRL'
        : lang === 'hi'
          ? 'INR'
          : lang === 'ja'
            ? 'JPY'
            : lang === 'de' || lang === 'fr' || lang === 'es'
              ? 'EUR'
              : 'USD';

  switch (slug) {
    case 'compound-interest':
      return {
        presets: [
          { labelKey: 'egp_cd', values: { currency: 'EGP', principal: 100000, monthlyAdd: 5000, annualRate: 22, durationYears: 5, compounding: 12, inflation: 18 } },
          { labelKey: 'sar_invest', values: { currency: 'SAR', principal: 50000, monthlyAdd: 2500, annualRate: 8, durationYears: 10, compounding: 12, inflation: 2.5 } },
          { labelKey: 'usd_sp', values: { currency: 'USD', principal: 10000, monthlyAdd: 500, annualRate: 9, durationYears: 15, compounding: 12, inflation: 3 } },
        ],
        fields: [
          { name: 'currency', labelKey: 'currency', type: 'currency', defaultValue: defaultCur },
          { name: 'principal', labelKey: 'principal', type: 'number', min: 0, step: '100', defaultValue: lang === 'ar' ? 100000 : 10000 },
          { name: 'monthlyAdd', labelKey: 'monthlyAdd', type: 'number', min: 0, step: '50', defaultValue: lang === 'ar' ? 3000 : 500 },
          { name: 'annualRate', labelKey: 'annualRate', type: 'number', min: 0, max: 100, step: '0.1', defaultValue: lang === 'ar' ? 18 : 9 },
          { name: 'durationYears', labelKey: 'durationYears', type: 'number', min: 1, max: 60, step: '1', defaultValue: 10 },
          {
            name: 'compounding',
            labelKey: 'compounding',
            type: 'select',
            defaultValue: '12',
            options: [
              { value: '12', labelKey: 'freq_12' },
              { value: '4', labelKey: 'freq_4' },
              { value: '365', labelKey: 'freq_365' },
              { value: '1', labelKey: 'freq_1' },
            ],
          },
          { name: 'inflation', labelKey: 'inflation', type: 'number', min: 0, max: 60, step: '0.1', defaultValue: lang === 'ar' ? 12 : 3 },
        ],
      };

    case 'loan-mortgage':
      return {
        presets: [
          { labelKey: 'egypt_mort', values: { currency: 'EGP', loanPrice: 3000000, downPayment: 20, annualRate: 18, loanTermMonths: 120, extraPaymentPct: 10 } },
          { labelKey: 'ksa_home', values: { currency: 'SAR', loanPrice: 1200000, downPayment: 10, annualRate: 4.5, loanTermMonths: 240, extraPaymentPct: 10 } },
          { labelKey: 'uae_home', values: { currency: 'AED', loanPrice: 1800000, downPayment: 20, annualRate: 4.2, loanTermMonths: 240, extraPaymentPct: 10 } },
          { labelKey: 'us_30', values: { currency: 'USD', loanPrice: 400000, downPayment: 20, annualRate: 6.5, loanTermMonths: 360, extraPaymentPct: 10 } },
        ],
        fields: [
          { name: 'currency', labelKey: 'currency', type: 'currency', defaultValue: defaultCur },
          { name: 'loanPrice', labelKey: 'loanPrice', type: 'number', min: 100, step: '1000', defaultValue: lang === 'ar' ? 2500000 : 250000 },
          { name: 'downPayment', labelKey: 'downPayment', type: 'number', min: 0, max: 90, step: '1', defaultValue: 20 },
          { name: 'annualRate', labelKey: 'annualRate', type: 'number', min: 0, max: 60, step: '0.1', defaultValue: lang === 'ar' ? 12 : 6.5 },
          { name: 'loanTermMonths', labelKey: 'loanTermMonths', type: 'number', min: 1, max: 480, step: '6', defaultValue: 180 },
          { name: 'extraPaymentPct', labelKey: 'extraPaymentPct', type: 'number', min: 0, max: 100, step: '5', defaultValue: 10 },
        ],
      };

    case 'currency-converter':
      return {
        presets: [
          { labelKey: 'usd_egp', values: { amount: 1000, fromCurrency: 'USD', toCurrency: 'EGP', bankSpreadPct: 2.0 } },
          { labelKey: 'sar_egp', values: { amount: 5000, fromCurrency: 'SAR', toCurrency: 'EGP', bankSpreadPct: 1.5 } },
          { labelKey: 'aed_egp', values: { amount: 5000, fromCurrency: 'AED', toCurrency: 'EGP', bankSpreadPct: 1.5 } },
          { labelKey: 'usd_eur', values: { amount: 1000, fromCurrency: 'USD', toCurrency: 'EUR', bankSpreadPct: 1.5 } },
          { labelKey: 'usd_inr', values: { amount: 1000, fromCurrency: 'USD', toCurrency: 'INR', bankSpreadPct: 1.5 } },
          { labelKey: 'usd_jpy', values: { amount: 1000, fromCurrency: 'USD', toCurrency: 'JPY', bankSpreadPct: 1.5 } },
        ],
        fields: [
          { name: 'amount', labelKey: 'amount', type: 'number', min: 0, step: '10', defaultValue: 1000 },
          { name: 'fromCurrency', labelKey: 'fromCurrency', type: 'currency', defaultValue: 'USD' },
          { name: 'toCurrency', labelKey: 'toCurrency', type: 'currency', defaultValue: lang === 'en' ? 'EGP' : defaultCur === 'USD' ? 'EUR' : defaultCur },
          { name: 'bankSpreadPct', labelKey: 'bankSpreadPct', type: 'number', min: 0, max: 15, step: '0.1', defaultValue: 2.0 },
        ],
      };

    case 'salary-tax':
      return {
        presets: [
          { labelKey: 'sal_ksa', values: { currency: 'SAR', grossMonthlySalary: 18000, taxPct: 0, socialPct: 9.75, monthlyAllowance: 3000, weeklyHours: 40 } },
          { labelKey: 'sal_uae', values: { currency: 'AED', grossMonthlySalary: 22000, taxPct: 0, socialPct: 0, monthlyAllowance: 4000, weeklyHours: 40 } },
          { labelKey: 'sal_egypt', values: { currency: 'EGP', grossMonthlySalary: 35000, taxPct: 14, socialPct: 11, monthlyAllowance: 3000, weeklyHours: 40 } },
          { labelKey: 'sal_de', values: { currency: 'EUR', grossMonthlySalary: 5500, taxPct: 24, socialPct: 19, monthlyAllowance: 0, weeklyHours: 40 } },
          { labelKey: 'sal_us', values: { currency: 'USD', grossMonthlySalary: 7500, taxPct: 18, socialPct: 7.65, monthlyAllowance: 0, weeklyHours: 40 } },
          { labelKey: 'sal_in', values: { currency: 'INR', grossMonthlySalary: 150000, taxPct: 15, socialPct: 6, monthlyAllowance: 10000, weeklyHours: 40 } },
          { labelKey: 'sal_br', values: { currency: 'BRL', grossMonthlySalary: 12000, taxPct: 15, socialPct: 11, monthlyAllowance: 800, weeklyHours: 40 } },
          { labelKey: 'sal_jp', values: { currency: 'JPY', grossMonthlySalary: 550000, taxPct: 12, socialPct: 14.5, monthlyAllowance: 20000, weeklyHours: 40 } },
        ],
        fields: [
          { name: 'currency', labelKey: 'currency', type: 'currency', defaultValue: lang === 'ar' ? 'SAR' : defaultCur },
          { name: 'grossMonthlySalary', labelKey: 'grossMonthlySalary', type: 'number', min: 0, step: '100', defaultValue: lang === 'ar' ? 18000 : 6000 },
          { name: 'taxPct', labelKey: 'taxPct', type: 'number', min: 0, max: 60, step: '0.5', defaultValue: lang === 'ar' ? 0 : 18 },
          { name: 'socialPct', labelKey: 'socialPct', type: 'number', min: 0, max: 35, step: '0.25', defaultValue: lang === 'ar' ? 9.75 : 8 },
          { name: 'monthlyAllowance', labelKey: 'monthlyAllowance', type: 'number', min: 0, step: '100', defaultValue: lang === 'ar' ? 2500 : 0 },
          { name: 'weeklyHours', labelKey: 'weeklyHours', type: 'number', min: 1, max: 84, step: '1', defaultValue: 40 },
        ],
      };

    case 'roi-savings':
      return {
        presets: [
          { labelKey: 'egp_cd', values: { currency: 'EGP', depositAmount: 500000, grossYieldPct: 22, withholdingTaxPct: 0, durationMonths: 36, reinvestToggle: 'no' } },
          { labelKey: 'sar_invest', values: { currency: 'SAR', depositAmount: 250000, grossYieldPct: 5.5, withholdingTaxPct: 0, durationMonths: 24, reinvestToggle: 'yes' } },
          { labelKey: 'usd_sp', values: { currency: 'USD', depositAmount: 50000, grossYieldPct: 4.6, withholdingTaxPct: 0, durationMonths: 24, reinvestToggle: 'yes' } },
        ],
        fields: [
          { name: 'currency', labelKey: 'currency', type: 'currency', defaultValue: defaultCur },
          { name: 'depositAmount', labelKey: 'depositAmount', type: 'number', min: 0, step: '500', defaultValue: lang === 'ar' ? 300000 : 25000 },
          { name: 'grossYieldPct', labelKey: 'grossYieldPct', type: 'number', min: 0, max: 60, step: '0.1', defaultValue: lang === 'ar' ? 22 : 5 },
          { name: 'withholdingTaxPct', labelKey: 'withholdingTaxPct', type: 'number', min: 0, max: 50, step: '1', defaultValue: 0 },
          { name: 'durationMonths', labelKey: 'durationMonths', type: 'number', min: 1, max: 360, step: '1', defaultValue: 36 },
          {
            name: 'reinvestToggle',
            labelKey: 'reinvestToggle',
            type: 'select',
            defaultValue: 'no',
            options: [
              { value: 'no', labelKey: 'no' },
              { value: 'yes', labelKey: 'yes' },
            ],
          },
        ],
      };

    case 'youtube-revenue':
      return {
        presets: [],
        fields: [
          { name: 'currency', labelKey: 'currency', type: 'currency', defaultValue: defaultCur },
          { name: 'dailyViews', labelKey: 'dailyViews', type: 'number', min: 0, step: '500', defaultValue: 15000 },
          {
            name: 'nicheRpm',
            labelKey: 'nicheRpm',
            type: 'select',
            defaultValue: '11',
            options: [
              { value: '14.5', labelKey: 'niche_finance' },
              { value: '11', labelKey: 'niche_saas' },
              { value: '6.2', labelKey: 'niche_edu' },
              { value: '2.4', labelKey: 'niche_mena' },
              { value: '1.8', labelKey: 'niche_ent' },
            ],
          },
          { name: 'shortsSharePct', labelKey: 'shortsSharePct', type: 'number', min: 0, max: 100, step: '5', defaultValue: 20 },
          { name: 'monthlySponsors', labelKey: 'monthlySponsors', type: 'number', min: 0, max: 30, step: '1', defaultValue: 1 },
        ],
      };

    case 'tiktok-creator':
      return {
        presets: [],
        fields: [
          { name: 'currency', labelKey: 'currency', type: 'currency', defaultValue: defaultCur },
          { name: 'avgVideoViews', labelKey: 'avgVideoViews', type: 'number', min: 0, step: '1000', defaultValue: 40000 },
          { name: 'followersCount', labelKey: 'followersCount', type: 'number', min: 0, step: '1000', defaultValue: 90000 },
          { name: 'engagementPct', labelKey: 'engagementPct', type: 'number', min: 0.2, max: 30, step: '0.2', defaultValue: 5.5 },
          { name: 'postsPerMonth', labelKey: 'postsPerMonth', type: 'number', min: 0, max: 30, step: '1', defaultValue: 2 },
        ],
      };

    case 'freelance-rate':
      return {
        presets: [
          { labelKey: 'sal_us', values: { currency: 'USD', targetMonthlyNet: 5000, billableHoursWeek: 28, vacationWeeks: 3, expensesTaxPct: 22, projectHours: 40 } },
          { labelKey: 'sal_ksa', values: { currency: 'SAR', targetMonthlyNet: 18000, billableHoursWeek: 30, vacationWeeks: 4, expensesTaxPct: 10, projectHours: 40 } },
          { labelKey: 'sal_egypt', values: { currency: 'EGP', targetMonthlyNet: 60000, billableHoursWeek: 30, vacationWeeks: 3, expensesTaxPct: 15, projectHours: 40 } },
        ],
        fields: [
          { name: 'currency', labelKey: 'currency', type: 'currency', defaultValue: defaultCur },
          { name: 'targetMonthlyNet', labelKey: 'targetMonthlyNet', type: 'number', min: 100, step: '100', defaultValue: lang === 'ar' ? 50000 : 4000 },
          { name: 'billableHoursWeek', labelKey: 'billableHoursWeek', type: 'number', min: 5, max: 60, step: '1', defaultValue: 28 },
          { name: 'vacationWeeks', labelKey: 'vacationWeeks', type: 'number', min: 0, max: 20, step: '1', defaultValue: 3 },
          { name: 'expensesTaxPct', labelKey: 'expensesTaxPct', type: 'number', min: 0, max: 65, step: '1', defaultValue: 20 },
          { name: 'projectHours', labelKey: 'projectHours', type: 'number', min: 1, max: 1000, step: '5', defaultValue: 40 },
        ],
      };

    case 'bmi-body':
      return {
        presets: [],
        fields: [
          {
            name: 'unitSystem',
            labelKey: 'unitSystem',
            type: 'select',
            defaultValue: 'metric',
            options: [
              { value: 'metric', labelKey: 'metric' },
              { value: 'imperial', labelKey: 'imperial' },
            ],
          },
          { name: 'heightVal', labelKey: 'heightVal', type: 'number', min: 40, max: 250, step: '0.5', defaultValue: 175 },
          { name: 'weightVal', labelKey: 'weightVal', type: 'number', min: 20, max: 400, step: '0.5', defaultValue: 74 },
          { name: 'waistVal', labelKey: 'waistVal', type: 'number', min: 20, max: 200, step: '0.5', defaultValue: 82 },
        ],
      };

    case 'calories-tdee':
      return {
        presets: [],
        fields: [
          { name: 'ageVal', labelKey: 'ageVal', type: 'number', min: 14, max: 95, step: '1', defaultValue: 30 },
          {
            name: 'genderVal',
            labelKey: 'genderVal',
            type: 'select',
            defaultValue: 'male',
            options: [
              { value: 'male', labelKey: 'male' },
              { value: 'female', labelKey: 'female' },
            ],
          },
          { name: 'heightVal', labelKey: 'heightVal', type: 'number', min: 120, max: 230, step: '1', defaultValue: 175 },
          { name: 'weightVal', labelKey: 'weightVal', type: 'number', min: 35, max: 250, step: '0.5', defaultValue: 75 },
          {
            name: 'activityLevel',
            labelKey: 'activityLevel',
            type: 'select',
            defaultValue: '1.55',
            options: [
              { value: '1.2', labelKey: 'act_12' },
              { value: '1.375', labelKey: 'act_1375' },
              { value: '1.55', labelKey: 'act_155' },
              { value: '1.725', labelKey: 'act_1725' },
            ],
          },
          {
            name: 'fitnessGoal',
            labelKey: 'fitnessGoal',
            type: 'select',
            defaultValue: 'cut',
            options: [
              { value: 'cut', labelKey: 'goal_cut' },
              { value: 'keep', labelKey: 'goal_keep' },
              { value: 'bulk', labelKey: 'goal_bulk' },
            ],
          },
        ],
      };

    case 'ai-token-cost':
      return {
        presets: [],
        fields: [
          { name: 'currency', labelKey: 'currency', type: 'currency', defaultValue: defaultCur },
          { name: 'inputTokensReq', labelKey: 'inputTokensReq', type: 'number', min: 10, step: '100', defaultValue: 1800 },
          { name: 'outputTokensReq', labelKey: 'outputTokensReq', type: 'number', min: 10, step: '50', defaultValue: 450 },
          { name: 'dailyRequests', labelKey: 'dailyRequests', type: 'number', min: 1, step: '100', defaultValue: 5000 },
          { name: 'cacheHitPct', labelKey: 'cacheHitPct', type: 'number', min: 0, max: 95, step: '5', defaultValue: 40 },
        ],
      };

    default:
      // percentage-margin
      return {
        presets: [
          { labelKey: 'vat_eg', values: { currency: 'EGP', costPrice: 600, sellPrice: 1000, vatPct: 14, discountPct: 15, baseValue: 1000, newValue: 1250 } },
          { labelKey: 'vat_ksa', values: { currency: 'SAR', costPrice: 60, sellPrice: 100, vatPct: 15, discountPct: 15, baseValue: 100, newValue: 125 } },
          { labelKey: 'vat_uae', values: { currency: 'AED', costPrice: 60, sellPrice: 100, vatPct: 5, discountPct: 15, baseValue: 100, newValue: 125 } },
          { labelKey: 'vat_de', values: { currency: 'EUR', costPrice: 60, sellPrice: 100, vatPct: 19, discountPct: 15, baseValue: 100, newValue: 125 } },
          { labelKey: 'vat_in', values: { currency: 'INR', costPrice: 600, sellPrice: 1000, vatPct: 18, discountPct: 15, baseValue: 1000, newValue: 1250 } },
          { labelKey: 'vat_jp', values: { currency: 'JPY', costPrice: 6000, sellPrice: 10000, vatPct: 10, discountPct: 15, baseValue: 10000, newValue: 12500 } },
        ],
        fields: [
          { name: 'currency', labelKey: 'currency', type: 'currency', defaultValue: lang === 'ar' ? 'SAR' : defaultCur },
          { name: 'costPrice', labelKey: 'costPrice', type: 'number', min: 0, step: '10', defaultValue: 60 },
          { name: 'sellPrice', labelKey: 'sellPrice', type: 'number', min: 0.01, step: '10', defaultValue: 100 },
          { name: 'vatPct', labelKey: 'vatPct', type: 'number', min: 0, max: 50, step: '1', defaultValue: lang === 'ar' ? 15 : lang === 'hi' ? 18 : lang === 'ja' ? 10 : 19 },
          { name: 'discountPct', labelKey: 'discountPct', type: 'number', min: 0, max: 99, step: '1', defaultValue: 15 },
          { name: 'baseValue', labelKey: 'baseValue', type: 'number', step: '10', defaultValue: 100 },
          { name: 'newValue', labelKey: 'newValue', type: 'number', step: '10', defaultValue: 125 },
        ],
      };
  }
}
