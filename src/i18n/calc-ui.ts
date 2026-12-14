import type { LangCode } from '@/config/languages';

export interface CalcRuntimeStrings {
  common: {
    currency: string;
    amount: string;
    years: string;
    months: string;
    ratePct: string;
    monthly: string;
    annual: string;
    total: string;
    net: string;
    gross: string;
    usdEquivalent: string;
    localEquivalent: string;
    actionCopyPrefix: string;
  };
  fields: Record<string, string>;
  options: Record<string, string>;
  presets: Record<string, string>;
  kpis: Record<string, string>;
  insights: {
    compound: {
      headline: string;
      doubleLine: string;
      interestShareLine: string;
      inflationLine: string;
    };
    loan: {
      headline: string;
      burdenLow: string;
      burdenMid: string;
      burdenHigh: string;
      extraSaveLine: string;
    };
    currency: {
      headline: string;
      rateLine: string;
      spreadLine: string;
      deltaPos: string;
      deltaNeg: string;
      deltaFlat: string;
    };
    salary: {
      headline: string;
      budgetLine: string;
      taxFreeLine: string;
      taxedLine: string;
      usdLine: string;
    };
    roi: {
      headline: string;
      monthlyLine: string;
      taxDragLine: string;
      realBeat: string;
      realLag: string;
    };
    youtube: {
      headline: string;
      rpmHigh: string;
      rpmMid: string;
      rpmEntry: string;
      sponsorLine: string;
    };
    tiktok: {
      headline: string;
      engageStrong: string;
      engageAvg: string;
      dealLine: string;
    };
    freelance: {
      headline: string;
      utilLine: string;
      projectLine: string;
    };
    bmi: {
      under: string;
      normal: string;
      over: string;
      obese: string;
      rangeLine: string;
      waistGood: string;
      waistWatch: string;
      disclaimer: string;
    };
    calories: {
      headline: string;
      deficitLine: string;
      surplusLine: string;
      maintainLine: string;
      proteinLine: string;
    };
    ai: {
      headline: string;
      cheapestLine: string;
      cacheLine: string;
      selfHostLine: string;
    };
    margin: {
      headline: string;
      gapLine: string;
      vatLine: string;
      discountLine: string;
    };
  };
}

export const CALC_RUNTIME_STRINGS: Record<LangCode, CalcRuntimeStrings> = {
  en: {
    common: {
      currency: 'Currency',
      amount: 'Amount',
      years: 'Years',
      months: 'Months',
      ratePct: 'Rate (%)',
      monthly: 'Monthly',
      annual: 'Annual',
      total: 'Total',
      net: 'Net',
      gross: 'Gross',
      usdEquivalent: 'USD Equivalent',
      localEquivalent: 'Selected Currency',
      actionCopyPrefix: 'YallaCalc Summary',
    },
    fields: {
      principal: 'Initial Principal',
      monthlyAdd: 'Monthly Contribution',
      annualRate: 'Annual Return / Interest (%)',
      durationYears: 'Duration (Years)',
      compounding: 'Compounding Frequency',
      inflation: 'Annual Inflation (%)',
      loanPrice: 'Total Asset / Loan Value',
      downPayment: 'Down Payment (%)',
      loanTermMonths: 'Term (Months)',
      extraPaymentPct: 'Extra Monthly Payment (%)',
      fromCurrency: 'From Currency',
      toCurrency: 'To Currency',
      bankSpreadPct: 'Bank / Card FX Spread (%)',
      grossMonthlySalary: 'Monthly Gross Salary',
      taxPct: 'Income Tax (%)',
      socialPct: 'Social Insurance / GOSI (%)',
      monthlyAllowance: 'Tax-Free Allowance',
      weeklyHours: 'Working Hours / Week',
      depositAmount: 'Deposit / Capital',
      grossYieldPct: 'Annual Yield (%)',
      withholdingTaxPct: 'Tax on Yield (%)',
      durationMonths: 'Duration (Months)',
      reinvestToggle: 'Reinvest Payouts',
      dailyViews: 'Daily Views',
      nicheRpm: 'Niche / Audience Tier',
      shortsSharePct: 'Shorts Share (%)',
      monthlySponsors: 'Sponsored Videos / Month',
      avgVideoViews: 'Avg Views per Post',
      followersCount: 'Followers Count',
      engagementPct: 'Engagement Rate (%)',
      postsPerMonth: 'Sponsored Posts / Month',
      targetMonthlyNet: 'Target Monthly Net Income',
      billableHoursWeek: 'Billable Hours / Week',
      vacationWeeks: 'Vacation Weeks / Year',
      expensesTaxPct: 'Taxes, Software & Overhead (%)',
      projectHours: 'Sample Project Hours',
      unitSystem: 'Units',
      heightVal: 'Height (cm or in)',
      weightVal: 'Weight (kg or lb)',
      waistVal: 'Waist (cm or in)',
      ageVal: 'Age (Years)',
      genderVal: 'Sex',
      activityLevel: 'Activity Level',
      fitnessGoal: 'Goal',
      inputTokensReq: 'Input Tokens / Request',
      outputTokensReq: 'Output Tokens / Request',
      dailyRequests: 'Daily Requests',
      cacheHitPct: 'Prompt Caching Hit (%)',
      costPrice: 'Unit Cost',
      sellPrice: 'Selling Price (Pre-Tax)',
      vatPct: 'VAT / GST Rate (%)',
      discountPct: 'Discount (%)',
      baseValue: 'Original Value',
      newValue: 'New Value',
    },
    options: {
      freq_12: 'Monthly (12x/yr)',
      freq_4: 'Quarterly (4x/yr)',
      freq_365: 'Daily (365x/yr)',
      freq_1: 'Annually (1x/yr)',
      yes: 'Yes (Compound)',
      no: 'No (Monthly Payout)',
      niche_finance: 'Finance & Investing ($14.50 RPM)',
      niche_saas: 'AI, Tech & B2B ($11.00 RPM)',
      niche_edu: 'Education & Tutorials ($6.20 RPM)',
      niche_mena: 'Arabic / MENA General ($2.40 RPM)',
      niche_ent: 'Vlogs & Gaming ($1.80 RPM)',
      metric: 'Metric (cm / kg)',
      imperial: 'Imperial (in / lb)',
      male: 'Male',
      female: 'Female',
      act_12: 'Sedentary (Desk Job)',
      act_1375: 'Light Exercise (1–2 days/wk)',
      act_155: 'Moderate (3–5 days/wk)',
      act_1725: 'Active (6–7 days/wk)',
      goal_cut: 'Fat Loss (-450 kcal)',
      goal_keep: 'Maintenance (0 kcal)',
      goal_bulk: 'Lean Gain (+300 kcal)',
    },
    presets: {
      egp_cd: 'Egypt CDs (22%)',
      usd_sp: 'US Index (9%)',
      sar_invest: 'Saudi Growth (8%)',
      egypt_mort: 'Egypt Mortgage',
      ksa_home: 'KSA Home Finance',
      uae_home: 'UAE Mortgage',
      us_30: 'US 30-Yr Fixed',
      usd_egp: 'USD -> EGP',
      sar_egp: 'SAR -> EGP',
      aed_egp: 'AED -> EGP',
      usd_eur: 'USD -> EUR',
      usd_inr: 'USD -> INR',
      usd_jpy: 'USD -> JPY',
      sal_egypt: 'Egypt (EGP)',
      sal_ksa: 'Saudi (SAR · 0% Tax)',
      sal_uae: 'UAE (AED · 0% Tax)',
      sal_de: 'Germany (EUR)',
      sal_us: 'USA (USD)',
      sal_in: 'India (INR)',
      sal_br: 'Brazil (BRL)',
      sal_jp: 'Japan (JPY)',
      vat_eg: 'Egypt 14% VAT',
      vat_ksa: 'Saudi 15% VAT',
      vat_uae: 'UAE 5% VAT',
      vat_de: 'Germany 19%',
      vat_in: 'India 18% GST',
      vat_jp: 'Japan 10% Tax',
    },
    kpis: {
      futureBalance: 'Projected Future Value',
      totalContributed: 'Total Principal Paid',
      totalInterest: 'Compound Interest Earned',
      realPower: 'Inflation-Adjusted Value',
      monthlyEmi: 'Monthly Payment (EMI)',
      totalPayable: 'Total Repaid',
      interestCost: 'Total Interest Paid',
      interestRatio: 'Interest / Principal',
      convertedNet: 'Net Received Amount',
      interbankExact: 'Mid-Market Exact',
      spreadFee: 'Bank Spread Cost',
      inverseRate: 'Inverse Rate',
      netMonthly: 'Net Monthly Pay',
      netAnnual: 'Net Annual Pay',
      hourlyRate: 'Effective Hourly Rate',
      budgetSplit: '50 / 30 / 20 Budget',
      monthlyPassive: 'Monthly Net Payout',
      netTotalReturn: 'Net Profit After Tax',
      effectiveYield: 'Net Annual Yield',
      finalCapital: 'Ending Balance',
      ytMonthly: 'Estimated Monthly Total',
      ytAdsense: 'AdSense Monthly',
      ytSponsors: 'Sponsorship Potential',
      ytAnnual: 'Annual Projection',
      tkMonthly: 'Monthly Creator Rewards',
      tkPerPost: 'Fair Price / Sponsored Post',
      tkCpm: 'Effective Brand CPM',
      tkAnnual: 'Annual Potential',
      frHourly: 'Sustainable Hourly Rate',
      frDaily: 'Day Rate (8h)',
      frProject: 'Project Quote (+20% Buffer)',
      frAnnualGross: 'Annual Gross Revenue',
      bmiScore: 'Body Mass Index (BMI)',
      bmiStatus: 'WHO Classification',
      idealWeight: 'Healthy Weight Range',
      whtr: 'Waist-to-Height Ratio',
      bmr: 'Basal Metabolic Rate (BMR)',
      tdee: 'Maintenance (TDEE)',
      targetCals: 'Target Daily Calories',
      macros: 'Daily Macros (P / C / F)',
      aiFlashLite: 'Gemini 3.5 Flash-Lite / mo',
      aiFlash: 'Gemini 2.5 Flash / mo',
      aiGpt4o: 'GPT-4o / Claude Sonnet / mo',
      aiSelfHost: 'Self-Hosted (Ollama/vLLM)',
      profitMargin: 'Net Profit Margin (%)',
      markupPct: 'Cost Markup (%)',
      grossWithVat: 'Price Incl. VAT',
      pctChange: 'Percentage Change',
    },
    insights: {
      compound: {
        headline: 'Effective APY is {apy}% — your money doubles every {dbl} years (Rule of 72).',
        doubleLine: 'Compound interest generates {share}% of your final wealth ({interest}).',
        interestShareLine: 'Tip: Increasing monthly deposits by 15% adds roughly {boost} to your final balance.',
        inflationLine: 'After {inf}% inflation, real purchasing power equals {real} in today’s money.',
      },
      loan: {
        headline: 'Interest represents {ratio}% of your borrowed amount ({interest}).',
        burdenLow: 'Healthy financing structure: interest stays compact relative to principal.',
        burdenMid: 'Moderate interest load: shortening duration or increasing down payment saves heavily.',
        burdenHigh: 'High total interest cost: consider a shorter tenure or regular prepayments.',
        extraSaveLine: 'Paying +{extraPct}% monthly cuts interest by ~{saved} and saves ~{monthsSaved} months.',
      },
      currency: {
        headline: 'Mid-market rate: 1 {from} = {rate} {to} (Inverse: 1 {to} = {inv} {from}).',
        rateLine: 'After a {spread}% bank/card spread, you lose {loss} {to} compared to interbank.',
        spreadLine: 'Tip: Using zero-markup FX accounts or transparent remittance rails protects this spread.',
        deltaPos: '24h FX shift: {to} moved +{delta}% vs USD.',
        deltaNeg: '24h FX shift: {to} moved {delta}% vs USD.',
        deltaFlat: '24h FX shift: Stable vs USD today.',
      },
      salary: {
        headline: 'Your effective net hourly rate is {hourly} ({localMonthly} / month).',
        budgetLine: '50/30/20 Guide: {needs} essentials · {wants} lifestyle · {save} monthly savings.',
        taxFreeLine: 'Zero-income-tax regime keeps {keepPct}% of gross pay in your pocket.',
        taxedLine: 'Total effective deductions equal {dedPct}% of gross compensation.',
        usdLine: 'Global purchasing benchmark: {usdMo}/month ({eurMo}/month).',
      },
      roi: {
        headline: 'Generates {monthly} net passive income per month ({netYield}% net APY).',
        monthlyLine: 'Over {months} months, net after-tax profit totals {profit}.',
        taxDragLine: 'Withholding tax reduces gross interest by {taxLoss}.',
        realBeat: 'Yield beats {inf}% inflation benchmark — preserving real purchasing power.',
        realLag: 'Notice: Net yield trails high inflation; consider diversifying part of capital into growth assets.',
      },
      youtube: {
        headline: 'Blended RPM is ${rpm}/1k views — projected {monthly} total monthly creator revenue.',
        rpmHigh: 'High-RPM niche advantage: finance/tech advertisers drive premium payouts.',
        rpmMid: 'Solid mid-tier monetization: pairing AdSense with 1–2 monthly integrations unlocks major upside.',
        rpmEntry: 'Volume-driven niche: boost earnings faster via affiliate links, digital products, and sponsors.',
        sponsorLine: 'Estimated fair sponsorship value per integration: {sponsorSingle} (local: {localMo}/mo total).',
      },
      tiktok: {
        headline: 'Engagement rate {eng}% drives an estimated {perPost} per sponsored deliverable.',
        engageStrong: 'Strong engagement tier: brands pay a premium for active comment/save velocity.',
        engageAvg: 'Healthy creator baseline: pitching 2–4 bundled videos lifts deal value.',
        dealLine: 'Combined monthly potential: {monthly} ({localMo} in {cur}).',
      },
      freelance: {
        headline: 'Charge at least {hourly}/hr ({daily}/day) to achieve {target}/mo net cleanly.',
        utilLine: 'Factoring {vac} vacation weeks and {tax}% overhead, billable utilization is {util}% of your week.',
        projectLine: 'Recommended fixed quote for {hrs}h project (incl. 20% buffer): {proj} (~{usdProj}).',
      },
      bmi: {
        under: 'Underweight range — focus on nutrient-dense calories and resistance strength.',
        normal: 'Healthy WHO range — your weight aligns well with your height.',
        over: 'Overweight range — a modest 350 kcal daily deficit + walking moves smoothly toward optimal health.',
        obese: 'Elevated BMI range — sustainable nutrition habits and medical guidance are recommended.',
        rangeLine: 'Healthy weight band for your height: {minW} – {maxW}.',
        waistGood: 'Waist-to-Height Ratio ({whtr}) is under 0.50 — strong metabolic health indicator.',
        waistWatch: 'Waist-to-Height Ratio ({whtr}) is above 0.50 — reducing abdominal fat improves longevity.',
        disclaimer: 'Informational screening metric only; consult a physician for medical diagnosis.',
      },
      calories: {
        headline: 'Basal metabolism burns {bmr} kcal/day; maintenance TDEE is {tdee} kcal/day.',
        deficitLine: 'Fat-loss target ({target} kcal/day) projects roughly -0.4 to -0.5 kg/week sustainably.',
        surplusLine: 'Lean-gain target ({target} kcal/day) supports steady muscle synthesis with minimal fat gain.',
        maintainLine: 'Maintenance target ({target} kcal/day) keeps body weight stable at current activity.',
        proteinLine: 'Daily macros: {p}g protein · {c}g carbs · {f}g healthy fats.',
      },
      ai: {
        headline: 'Running {reqs} req/day on Gemini 3.5 Flash-Lite costs {lite}/mo vs {gpt}/mo on flagship models.',
        cheapestLine: 'Model routing saves up to {savePct}% ({saved}/mo) with zero infrastructure overhead.',
        cacheLine: 'At {cache}% prompt cache hit, cached inputs save ~{cacheSave}/mo.',
        selfHostLine: 'Local currency cost: {localLite}/mo ({cur}). Self-hosting Ollama eliminates API token fees.',
      },
      margin: {
        headline: 'Gross profit is {profit} ({margin}% Profit Margin vs {markup}% Cost Markup).',
        gapLine: 'Keep margin and markup distinct: {markup}% markup equals {margin}% margin on sales.',
        vatLine: 'VAT/Tax added ({vat}%): Net {net} -> Gross {gross} (extracted base from gross: {extracted}).',
        discountLine: '{disc}% discount saves {discAmt}; {base} -> {newVal} is a {chg}% change.',
      },
    },
  },
  ar: {
    common: {
      currency: 'العملة',
      amount: 'المبلغ',
      years: 'سنوات',
      months: 'شهور',
      ratePct: 'النسبة (%)',
      monthly: 'شهرياً',
      annual: 'سنوياً',
      total: 'الإجمالي',
      net: 'الصافي',
      gross: 'الإجمالي',
      usdEquivalent: 'المعادل بالدولار',
      localEquivalent: 'بالعملة المختارة',
      actionCopyPrefix: 'ملخص YallaCalc',
    },
    fields: {
      principal: 'رأس المال الابتدائي',
      monthlyAdd: 'الإيداع الشهري الإضافي',
      annualRate: 'العائد / الفائدة السنوية (%)',
      durationYears: 'المدة (بالسنوات)',
      compounding: 'دورية إضافة العائد',
      inflation: 'معدل التضخم السنوي (%)',
      loanPrice: 'إجمالي قيمة الأصل / القرض',
      downPayment: 'نسبة المقدم (%)',
      loanTermMonths: 'مدة السداد (بالشهور)',
      extraPaymentPct: 'سداد مبكر إضافي شهرياً (%)',
      fromCurrency: 'من عملة',
      toCurrency: 'إلى عملة',
      bankSpreadPct: 'عمولة/هامش البنك أو البطاقة (%)',
      grossMonthlySalary: 'الراتب الشهري الإجمالي',
      taxPct: 'ضريبة الدخل (%)',
      socialPct: 'التأمينات الاجتماعية / GOSI (%)',
      monthlyAllowance: 'بدلات معفاة شهرياً',
      weeklyHours: 'ساعات العمل أسبوعياً',
      depositAmount: 'مبلغ الشهادة / الإيداع',
      grossYieldPct: 'العائد السنوي الاسمي (%)',
      withholdingTaxPct: 'ضريبة الأرباح / الفائدة (%)',
      durationMonths: 'مدة الاستثمار (بالشهور)',
      reinvestToggle: 'إعادة استثمار العائد',
      dailyViews: 'المشاهدات اليومية',
      nicheRpm: 'تخصص القناة وسعر الألف مشاهدة',
      shortsSharePct: 'نسبة مشاهدات Shorts (%)',
      monthlySponsors: 'عدد الرعايات المباشرة شهرياً',
      avgVideoViews: 'متوسط مشاهدات الفيديو',
      followersCount: 'عدد المتابعين',
      engagementPct: 'نسبة التفاعل (%)',
      postsPerMonth: 'إعلانات ممولة شهرياً',
      targetMonthlyNet: 'صافي الدخل الشهري المستهدف',
      billableHoursWeek: 'ساعات العمل المدفوعة أسبوعياً',
      vacationWeeks: 'أسابيع الإجازة السنوية',
      expensesTaxPct: 'الضرائب والاشتراكات والمصروفات (%)',
      projectHours: 'ساعات مشروع نموذجي',
      unitSystem: 'وحدات القياس',
      heightVal: 'الطول (سم أو بوصة)',
      weightVal: 'الوزن (كجم أو رطل)',
      waistVal: 'محيط الخصر (سم أو بوصة)',
      ageVal: 'العمر (سنة)',
      genderVal: 'الجنس',
      activityLevel: 'مستوى النشاط البدني',
      fitnessGoal: 'الهدف الغذائي',
      inputTokensReq: 'مدخلات الطلب (Input Tokens)',
      outputTokensReq: 'مخرجات الطلب (Output Tokens)',
      dailyRequests: 'عدد الطلبات يومياً',
      cacheHitPct: 'نسبة Prompt Caching (%)',
      costPrice: 'سعر التكلفة',
      sellPrice: 'سعر البيع (قبل الضريبة)',
      vatPct: 'ضريبة القيمة المضافة (%)',
      discountPct: 'نسبة الخصم (%)',
      baseValue: 'القيمة الأصلية',
      newValue: 'القيمة الجديدة',
    },
    options: {
      freq_12: 'شهري (12 مرة/سنة)',
      freq_4: 'ربع سنوي (4 مرات/سنة)',
      freq_365: 'يومي (365 مرة/سنة)',
      freq_1: 'سنوي (مرة/سنة)',
      yes: 'نعم (تراكمي مركب)',
      no: 'لا (صرف شهري)',
      niche_finance: 'المال والاستثمار والأعمال ($14.50 RPM)',
      niche_saas: 'الذكاء الاصطناعي والتقنية ($11.00 RPM)',
      niche_edu: 'التعليم والشروحات ($6.20 RPM)',
      niche_mena: 'المحتوى العربي العام ($2.40 RPM)',
      niche_ent: 'الفلوجات والألعاب ($1.80 RPM)',
      metric: 'متري (سم / كجم)',
      imperial: 'إمبراطوري (بوصة / رطل)',
      male: 'ذكر',
      female: 'أنثى',
      act_12: 'خامل (عمل مكتبي)',
      act_1375: 'نشاط خفيف (1-2 يوم/أسبوع)',
      act_155: 'نشاط متوسط (3-5 أيام/أسبوع)',
      act_1725: 'نشاط عالٍ (6-7 أيام/أسبوع)',
      goal_cut: 'تنشيف وحرق دهون (-450 سعرة)',
      goal_keep: 'تثبيت الوزن (0 سعرة)',
      goal_bulk: 'زيادة عضل صافي (+300 سعرة)',
    },
    presets: {
      egp_cd: 'شهادات مصر (22%)',
      usd_sp: 'مؤشر أمريكي (9%)',
      sar_invest: 'نمو سعودي (8%)',
      egypt_mort: 'تمويل عقاري مصر',
      ksa_home: 'تمويل سكني السعودية',
      uae_home: 'تمويل عقاري الإمارات',
      us_30: 'عقاري أمريكا 30 سنة',
      usd_egp: 'دولار -> جنيه مصري',
      sar_egp: 'ريال سعودي -> جنيه',
      aed_egp: 'درهم إماراتي -> جنيه',
      usd_eur: 'دولار -> يورو',
      usd_inr: 'دولار -> روبية',
      usd_jpy: 'دولار -> ين',
      sal_egypt: 'مصر (جنيه)',
      sal_ksa: 'السعودية (0% ضريبة دخل)',
      sal_uae: 'الإمارات (0% ضريبة دخل)',
      sal_de: 'ألمانيا (يورو)',
      sal_us: 'أمريكا (دولار)',
      sal_in: 'الهند (روبية)',
      sal_br: 'البرازيل (ريال)',
      sal_jp: 'اليابان (ين)',
      vat_eg: 'ضريبة مصر 14%',
      vat_ksa: 'ضريبة السعودية 15%',
      vat_uae: 'ضريبة الإمارات 5%',
      vat_de: 'ضريبة ألمانيا 19%',
      vat_in: 'ضريبة الهند 18%',
      vat_jp: 'ضريبة اليابان 10%',
    },
    kpis: {
      futureBalance: 'القيمة المستقبلية الإجمالية',
      totalContributed: 'إجمالي رأس المال المدفوع',
      totalInterest: 'صافي الأرباح المركبة',
      realPower: 'القوة الشرائية بعد التضخم',
      monthlyEmi: 'القسط الشهري المطلوب',
      totalPayable: 'إجمالي المبلغ المسدد',
      interestCost: 'إجمالي الفوائد المدفوعة',
      interestRatio: 'نسبة الفائدة للأصل',
      convertedNet: 'الصافي المستلم فعلياً',
      interbankExact: 'السعر الوسطي الحقيقي',
      spreadFee: 'خسارة هامش البنك',
      inverseRate: 'السعر العكسي',
      netMonthly: 'صافي الراتب الشهري',
      netAnnual: 'صافي الدخل السنوي',
      hourlyRate: 'قيمة ساعة العمل الفعلية',
      budgetSplit: 'توزيع 50 / 30 / 20',
      monthlyPassive: 'الدخل الشهري الصافي',
      netTotalReturn: 'صافي الربح بعد الضريبة',
      effectiveYield: 'العائد السنوي الصافي',
      finalCapital: 'الرصيد النهائي',
      ytMonthly: 'إجمالي الدخل الشهري المتوقع',
      ytAdsense: 'عائد إعلانات AdSense',
      ytSponsors: 'قيمة الرعايات المباشرة',
      ytAnnual: 'التوقع السنوي',
      tkMonthly: 'عائد المشاهدات الشهري',
      tkPerPost: 'السعر العادل للإعلان الواحد',
      tkCpm: 'قيمة الألف مشاهدة الإعلانية',
      tkAnnual: 'الدخل السنوي المتوقع',
      frHourly: 'سعر الساعة المستدام',
      frDaily: 'سعر اليوم (8 ساعات)',
      frProject: 'تسعير المشروع (+20% أمان)',
      frAnnualGross: 'العائد السنوي الإجمالي',
      bmiScore: 'مؤشر كتلة الجسم (BMI)',
      bmiStatus: 'تصنيف منظمة الصحة',
      idealWeight: 'نطاق الوزن الصحي',
      whtr: 'نسبة الخصر إلى الطول',
      bmr: 'معدل الأيض الأساسي (BMR)',
      tdee: 'احتياج الثبات (TDEE)',
      targetCals: 'السعرات اليومية المستهدفة',
      macros: 'الماكروز (بروتين / كارب / دهون)',
      aiFlashLite: 'Gemini 3.5 Flash-Lite / شهر',
      aiFlash: 'Gemini 2.5 Flash / شهر',
      aiGpt4o: 'GPT-4o / Claude Sonnet / شهر',
      aiSelfHost: 'تشغيل محلي مجاني (Ollama)',
      profitMargin: 'هامش الربح الصافي (%)',
      markupPct: 'نسبة الإضافة على التكلفة (%)',
      grossWithVat: 'السعر شامل الضريبة',
      pctChange: 'نسبة التغير المئوية',
    },
    insights: {
      compound: {
        headline: 'العائد السنوي الفعلي {apy}% — يتضاعف رأس مالك كل {dbl} سنة حسب قاعدة 72.',
        doubleLine: 'تشكل الفائدة المركبة {share}% من ثروتك النهائية ({interest}).',
        interestShareLine: 'نصيحة عملية: زيادة الادخار الشهري بنسبة 15% تضيف نحو {boost} إلى رصيدك النهائي.',
        inflationLine: 'بعد خصم تضخم {inf}% سنوياً، تعادل القوة الشرائية الحقيقية {real} بقيمة اليوم.',
      },
      loan: {
        headline: 'تكلفك الفوائد {ratio}% من أصل المبلغ المقترض ({interest}).',
        burdenLow: 'هيكل تمويل متوازن: تكلفة الفائدة منخفضة نسبياً مقارنة بأصل التمويل.',
        burdenMid: 'تكلفة فائدة متوسطة: تقصير المدة أو زيادة المقدم يوفران مبالغ ضخمة.',
        burdenHigh: 'عبء الفائدة مرتفع جداً: يُنصح بتقليص سنوات التمويل أو السداد المبكر الدوري.',
        extraSaveLine: 'إضافة +{extraPct}% للقسط الشهري توفر نحو {saved} وتقلص المدة بـ {monthsSaved} شهراً.',
      },
      currency: {
        headline: 'السعر الرسمي الوسطي: 1 {from} = {rate} {to} (والعكس: 1 {to} = {inv} {from}).',
        rateLine: 'مع عمولة بنك أو بطاقة {spread}%، تخسر {loss} {to} مقارنة بالسعر الوسطي.',
        spreadLine: 'تنبيه: اختيار قنوات تحويل منخفضة الهامش يوفر هذا الفارق لصالحك فوراً.',
        deltaPos: 'تغير آخر 24 ساعة: تحرك {to} بنسبة +{delta}% أمام الدولار.',
        deltaNeg: 'تغير آخر 24 ساعة: تحرك {to} بنسبة {delta}% أمام الدولار.',
        deltaFlat: 'تغير آخر 24 ساعة: استقرار كامل أمام الدولار اليوم.',
      },
      salary: {
        headline: 'قيمة ساعة عملك الصافية {hourly} (بصافي شهري {localMonthly}).',
        budgetLine: 'توزيع 50/30/20: {needs} للأساسيات · {wants} للمرونة · {save} للادخار والاستثمار.',
        taxFreeLine: 'نظام الإعفاء الضريبي يبقي لك {keepPct}% من إجمالي راتبك.',
        taxedLine: 'إجمالي الاستقطاعات والضرائب يعادل {dedPct}% من إجمالي الراتب.',
        usdLine: 'المعادل العالمي للراتب: {usdMo} دولار شهرياً ({eurMo} يورو شهرياً).',
      },
      roi: {
        headline: 'تحصل على دخل شهري صافٍ قدره {monthly} (بعائد سنوي صافٍ {netYield}%).',
        monthlyLine: 'خلال {months} شهراً، يبلغ إجمالي صافي الأرباح بعد الضرائب {profit}.',
        taxDragLine: 'الضريبة المستقطعة تخصم {taxLoss} من إجمالي العائد الاسمي.',
        realBeat: 'العائد الصافي يتجاوز معيار التضخم ({inf}%) ويحافظ على قوة مدخراتك الشرائية.',
        realLag: 'ملاحظة: العائد الصافي أقل من التضخم المرتفع؛ يُنصح بتنويع جزء في أصول نمو.',
      },
      youtube: {
        headline: 'متوسط الـ RPM الصافي ${rpm} لكل ألف مشاهدة — الإيراد الشهري المتوقع {monthly}.',
        rpmHigh: 'أفضلية تخصص عالي العائد: معلنو المال والتقنية يمنحون أعلى سعر نقرة في AdSense.',
        rpmMid: 'أداء متوسط جيد: إضافة رعاية واحدة أو اثنتين شهرياً تضاعف الدخل فوراً.',
        rpmEntry: 'محتوى يعتمد على الانتشار: عزز العائد عبر التسويق بالعمولة والمنتجات الرقمية.',
        sponsorLine: 'القيمة التقديرية للرعاية الواحدة: {sponsorSingle} (الإجمالي بالعملة المحلية: {localMo}/شهر).',
      },
      tiktok: {
        headline: 'معدل التفاعل {eng}% يدعم تسعير الإعلان الممول بنحو {perPost} للمنشور.',
        engageStrong: 'تفاعل قوي جداً: العلامات التجارية تدفع سعراً أعلى للحسابات عالية الحفظ والتعليقات.',
        engageAvg: 'تفاعل متوازن: تقديم باقة من 2-4 فيديوهات يرفع قيمة العقد الإجمالية.',
        dealLine: 'الإمكانية الشهرية الإجمالية: {monthly} (نحو {localMo} بعملة {cur}).',
      },
      freelance: {
        headline: 'حدك الأدنى الآمن هو {hourly}/ساعة ({daily}/يوم) لتحقيق صافي {target} شهرياً.',
        utilLine: 'بعد احتساب {vac} أسابيع إجازة و{tax}% ضرائب ومصروفات، نسبة الساعات المدفوعة {util}%.',
        projectLine: 'عرض السعر المقترح لمشروع {hrs} ساعة (مع هامش أمان 20%): {proj} (~{usdProj}).',
      },
      bmi: {
        under: 'نطاق نقص الوزن — ركز على تغذية غنية بالسعرات الصحية وتمارين المقاومة.',
        normal: 'وزن صحي مثالي حسب معايير منظمة الصحة العالمية — حافظ على توازنك الحالي.',
        over: 'زيادة وزن طفيفة — عجز يومي معتدل 350 سعرة مع المشي يحسن المؤشر بأمان.',
        obese: 'ارتفاع في مؤشر كتلة الجسم — يُنصح بخطة تغذية متدرجة واستشارة مختص.',
        rangeLine: 'نطاق الوزن الصحي المناسب لطولك: {minW} – {maxW}.',
        waistGood: 'نسبة الخصر للطول ({whtr}) أقل من 0.50 — مؤشر ممتاز لصحة القلب والأيض.',
        waistWatch: 'نسبة الخصر للطول ({whtr}) أعلى من 0.50 — تقليل دهون البطن يعزز الصحة العامة.',
        disclaimer: 'مؤشر استرشادي عام ولا يُغني عن التقييم الطبي المباشر.',
      },
      calories: {
        headline: 'معدل الأيض الأساسي {bmr} سعرة/يوم، واحتياج الثبات اليومي {tdee} سعرة.',
        deficitLine: 'هدف التخسيس ({target} سعرة/يوم) يحقق نزولاً صحياً بنحو 0.4–0.5 كجم أسبوعياً.',
        surplusLine: 'هدف البناء العضلي ({target} سعرة/يوم) يدعم زيادة الكتلة بأقل دهون ممكنة.',
        maintainLine: 'هدف التثبيت ({target} سعرة/يوم) يحافظ على وزنك الحالي بثبات.',
        proteinLine: 'توزيع الماكروز اليومي: {p} جم بروتين · {c} جم كاربوهيدرات · {f} جم دهون صحية.',
      },
      ai: {
        headline: 'تشغيل {reqs} طلب/يوم على Gemini 3.5 Flash-Lite يكلف {lite}/شهر مقابل {gpt}/شهر للنماذج الرائدة.',
        cheapestLine: 'التوجيه الذكي للنماذج يوفر حتى {savePct}% ({saved}/شهر) دون أي تعقيد.',
        cacheLine: 'تفعيل Prompt Caching بنسبة {cache}% يخفض الفاتورة بنحو {cacheSave}/شهر.',
        selfHostLine: 'التكلفة بعملتك المحلية: {localLite}/شهر ({cur}). التشغيل المحلي عبر Ollama يلغي رسوم الـ API.',
      },
      margin: {
        headline: 'الربح الإجمالي {profit} (هامش الربح {margin}% مقابل نسبة الإضافة {markup}%).',
        gapLine: 'تنبيه تسعيري: إضافة {markup}% فوق التكلفة تعني هامش ربح فعلي {margin}% فقط من البيع.',
        vatLine: 'حساب الضريبة ({vat}%): الصافي {net} -> الشامل {gross} (الأصل المستخرج من الشامل: {extracted}).',
        discountLine: 'خصم {disc}% يوفر {discAmt}؛ والانتقال من {base} إلى {newVal} يمثل تغيراً بنسبة {chg}%.',
      },
    },
  },
  es: {
    common: { currency: 'Divisa', amount: 'Monto', years: 'Años', months: 'Meses', ratePct: 'Tasa (%)', monthly: 'Mensual', annual: 'Anual', total: 'Total', net: 'Neto', gross: 'Bruto', usdEquivalent: 'Equivalente USD', localEquivalent: 'Moneda Elegida', actionCopyPrefix: 'Resumen YallaCalc' },
    fields: { principal: 'Capital Inicial', monthlyAdd: 'Aporte Mensual', annualRate: 'Tasa Anual (%)', durationYears: 'Plazo (Años)', compounding: 'Frecuencia', inflation: 'Inflación Anual (%)', loanPrice: 'Valor Total', downPayment: 'Enganche (%)', loanTermMonths: 'Plazo (Meses)', extraPaymentPct: 'Pago Extra Mensual (%)', fromCurrency: 'De Divisa', toCurrency: 'A Divisa', bankSpreadPct: 'Spread Bancario (%)', grossMonthlySalary: 'Salario Bruto Mensual', taxPct: 'Impuesto Renta (%)', socialPct: 'Seguridad Social (%)', monthlyAllowance: 'Bonos Exentos', weeklyHours: 'Horas / Semana', depositAmount: 'Capital Invertido', grossYieldPct: 'Rendimiento Anual (%)', withholdingTaxPct: 'Retención Fiscal (%)', durationMonths: 'Plazo (Meses)', reinvestToggle: 'Reinvertir Intereses', dailyViews: 'Vistas Diarias', nicheRpm: 'Nicho RPM', shortsSharePct: 'Porcentaje Shorts (%)', monthlySponsors: 'Patrocinios / Mes', avgVideoViews: 'Vistas Promedio', followersCount: 'Seguidores', engagementPct: 'Interacción (%)', postsPerMonth: 'Menciones / Mes', targetMonthlyNet: 'Meta Neta Mensual', billableHoursWeek: 'Horas Facturables / Sem', vacationWeeks: 'Semanas Vacaciones', expensesTaxPct: 'Impuestos y Gastos (%)', projectHours: 'Horas del Proyecto', unitSystem: 'Unidades', heightVal: 'Altura', weightVal: 'Peso', waistVal: 'Cintura', ageVal: 'Edad', genderVal: 'Sexo', activityLevel: 'Actividad', fitnessGoal: 'Objetivo', inputTokensReq: 'Tokens Entrada / Pet.', outputTokensReq: 'Tokens Salida / Pet.', dailyRequests: 'Peticiones / Día', cacheHitPct: 'Aciertos Caché (%)', costPrice: 'Costo', sellPrice: 'Precio Venta (Sin IVA)', vatPct: 'IVA (%)', discountPct: 'Descuento (%)', baseValue: 'Valor Base', newValue: 'Valor Nuevo' },
    options: { freq_12: 'Mensual (12x)', freq_4: 'Trimestral (4x)', freq_365: 'Diario (365x)', freq_1: 'Anual (1x)', yes: 'Sí (Compuesto)', no: 'No (Pago Mensual)', niche_finance: 'Finanzas ($14.50 RPM)', niche_saas: 'IA y Tech ($11.00 RPM)', niche_edu: 'Educación ($6.20 RPM)', niche_mena: 'General ($2.40 RPM)', niche_ent: 'Vlogs/Gaming ($1.80 RPM)', metric: 'Métrico (cm/kg)', imperial: 'Imperial (in/lb)', male: 'Hombre', female: 'Mujer', act_12: 'Sedentario', act_1375: 'Ligero (1-2d)', act_155: 'Moderado (3-5d)', act_1725: 'Activo (6-7d)', goal_cut: 'Definición (-450 kcal)', goal_keep: 'Mantenimiento', goal_bulk: 'Volumen (+300 kcal)' },
    presets: { egp_cd: 'Egipto CD (22%)', usd_sp: 'Índice EE.UU. (9%)', sar_invest: 'Arabia Saudí (8%)', egypt_mort: 'Hipoteca Egipto', ksa_home: 'Hipoteca Saudí', uae_home: 'Hipoteca EAU', us_30: 'EE.UU. 30 años', usd_egp: 'USD -> EGP', sar_egp: 'SAR -> EGP', aed_egp: 'AED -> EGP', usd_eur: 'USD -> EUR', usd_inr: 'USD -> INR', usd_jpy: 'USD -> JPY', sal_egypt: 'Egipto', sal_ksa: 'Arabia Saudí (0%)', sal_uae: 'EAU (0%)', sal_de: 'Alemania', sal_us: 'EE.UU.', sal_in: 'India', sal_br: 'Brasil', sal_jp: 'Japón', vat_eg: 'Egipto 14%', vat_ksa: 'Saudí 15%', vat_uae: 'EAU 5%', vat_de: 'Alemania 19%', vat_in: 'India 18%', vat_jp: 'Japón 10%' },
    kpis: { futureBalance: 'Saldo Futuro Estimado', totalContributed: 'Capital Aportado', totalInterest: 'Interés Ganado', realPower: 'Valor Real (Inflación)', monthlyEmi: 'Cuota Mensual', totalPayable: 'Total a Pagar', interestCost: 'Intereses Totales', interestRatio: 'Interés / Principal', convertedNet: 'Monto Neto Recibido', interbankExact: 'Tipo Interbancario', spreadFee: 'Costo del Spread', inverseRate: 'Tasa Inversa', netMonthly: 'Salario Neto Mensual', netAnnual: 'Neto Anual', hourlyRate: 'Tarifa por Hora Neta', budgetSplit: 'Regla 50 / 30 / 20', monthlyPassive: 'Ingreso Mensual Neto', netTotalReturn: 'Ganancia Neta', effectiveYield: 'Rendimiento Neto', finalCapital: 'Saldo Final', ytMonthly: 'Total Mensual Estimado', ytAdsense: 'AdSense Mensual', ytSponsors: 'Potencial Patrocinios', ytAnnual: 'Proyección Anual', tkMonthly: 'Creator Rewards / Mes', tkPerPost: 'Tarifa por Publicación', tkCpm: 'CPM de Marca', tkAnnual: 'Potencial Anual', frHourly: 'Tarifa Hora Sostenible', frDaily: 'Tarifa Diaria (8h)', frProject: 'Presupuesto (+20%)', frAnnualGross: 'Facturación Anual', bmiScore: 'Índice IMC', bmiStatus: 'Categoría OMS', idealWeight: 'Peso Saludable', whtr: 'Cintura / Altura', bmr: 'Metabolismo Basal', tdee: 'Gasto Total (TDEE)', targetCals: 'Calorías Objetivo', macros: 'Macros (P / C / G)', aiFlashLite: 'Gemini 3.5 Flash-Lite', aiFlash: 'Gemini 2.5 Flash', aiGpt4o: 'GPT-4o / Sonnet', aiSelfHost: 'Local (Ollama)', profitMargin: 'Margen Neto (%)', markupPct: 'Recargo / Markup (%)', grossWithVat: 'Precio con IVA', pctChange: 'Variación %' },
    insights: {
      compound: { headline: 'TAE efectiva de {apy}% — tu capital se duplica cada {dbl} años (Regla del 72).', doubleLine: 'El interés compuesto aporta el {share}% del saldo final ({interest}).', interestShareLine: 'Subir tu aporte mensual un 15% suma aprox. {boost} al resultado final.', inflationLine: 'Descontando {inf}% de inflación, equivale a {real} de hoy.' },
      loan: { headline: 'Los intereses representan el {ratio}% del préstamo ({interest}).', burdenLow: 'Estructura saludable frente al capital prestado.', burdenMid: 'Carga moderada; reducir plazo ahorra bastante.', burdenHigh: 'Costo financiero elevado; considera amortizar capital.', extraSaveLine: 'Pagar +{extraPct}% al mes ahorra ~{saved} y recorta {monthsSaved} meses.' },
      currency: { headline: 'Tasa media: 1 {from} = {rate} {to} (Inversa: 1 {to} = {inv} {from}).', rateLine: 'Con un spread del {spread}%, pierdes {loss} {to} frente al interbancario.', spreadLine: 'Usar transferencias sin margen oculto protege ese monto.', deltaPos: 'Cambio 24h: {to} +{delta}% vs USD.', deltaNeg: 'Cambio 24h: {to} {delta}% vs USD.', deltaFlat: 'Cambio 24h: Estable frente al USD.' },
      salary: { headline: 'Tu tarifa horaria neta es {hourly} ({localMonthly}/mes).', budgetLine: 'Presupuesto 50/30/20: {needs} esenciales · {wants} ocio · {save} ahorro.', taxFreeLine: 'Régimen sin impuesto sobre la renta retiene el {keepPct}% del bruto.', taxedLine: 'Las deducciones totales representan el {dedPct}% del bruto.', usdLine: 'Equivalencia global: {usdMo}/mes ({eurMo}/mes).' },
      roi: { headline: 'Genera {monthly} netos al mes ({netYield}% rendimiento anual neto).', monthlyLine: 'En {months} meses el beneficio neto suma {profit}.', taxDragLine: 'La retención fiscal descuenta {taxLoss}.', realBeat: 'Supera la inflación de referencia ({inf}%).', realLag: 'El rendimiento neto queda por debajo de la inflación alta.' },
      youtube: { headline: 'RPM combinado ${rpm}/1k vistas — total estimado {monthly}/mes.', rpmHigh: 'Nicho de alto RPM con fuerte puja publicitaria.', rpmMid: 'Monetización sólida; sumar 1-2 patrocinios duplica el ingreso.', rpmEntry: 'Nicho de alto volumen; diversifica con afiliados y marcas.', sponsorLine: 'Valor por integración: {sponsorSingle} ({localMo}/mes local).' },
      tiktok: { headline: 'Con {eng}% de interacción, cada mención vale ~{perPost}.', engageStrong: 'Alta interacción: excelente poder de negociación con marcas.', engageAvg: 'Base estable: ofrece paquetes de varios videos.', dealLine: 'Potencial mensual: {monthly} ({localMo} {cur}).' },
      freelance: { headline: 'Cobra mínimo {hourly}/h ({daily}/día) para lograr {target}/mes netos.', utilLine: 'Con {vac} sem. libres y {tax}% en gastos, tu ocupación facturable es {util}%.', projectLine: 'Cotización para {hrs}h (+20% margen): {proj} (~{usdProj}).' },
      bmi: { under: 'Bajo peso — prioriza densidad nutricional y fuerza.', normal: 'Rango saludable según la OMS.', over: 'Sobrepeso ligero — déficit suave de 350 kcal ayuda.', obese: 'IMC elevado — consulta orientación médica.', rangeLine: 'Rango saludable para tu estatura: {minW} – {maxW}.', waistGood: 'Relación cintura/altura ({whtr}) menor a 0.50 — indicador favorable.', waistWatch: 'Relación cintura/altura ({whtr}) superior a 0.50 — vigila grasa abdominal.', disclaimer: 'Solo referencia informativa.' },
      calories: { headline: 'Metabolismo basal {bmr} kcal/día; mantenimiento {tdee} kcal/día.', deficitLine: 'Meta de definición ({target} kcal) proyecta -0.45 kg/semana.', surplusLine: 'Meta de ganancia ({target} kcal) favorece masa muscular limpia.', maintainLine: 'Meta de equilibrio ({target} kcal) mantiene el peso.', proteinLine: 'Macros: {p}g proteína · {c}g carbos · {f}g grasas.' },
      ai: { headline: '{reqs} pet./día en Gemini Flash-Lite cuestan {lite}/mes vs {gpt}/mes.', cheapestLine: 'Enrutamiento inteligente ahorra hasta {savePct}% ({saved}/mes).', cacheLine: 'Con {cache}% de caché, ahorras ~{cacheSave}/mes.', selfHostLine: 'En moneda local: {localLite}/mes ({cur}). Ollama elimina cuotas API.' },
      margin: { headline: 'Ganancia bruta {profit} ({margin}% margen vs {markup}% recargo).', gapLine: 'Un recargo de {markup}% equivale a {margin}% de margen sobre venta.', vatLine: 'IVA ({vat}%): Neto {net} -> Bruto {gross} (base extraída: {extracted}).', discountLine: '{disc}% ahorro = {discAmt}; {base} -> {newVal} es {chg}%.' },
    },
  },
  fr: {
    common: { currency: 'Devise', amount: 'Montant', years: 'Années', months: 'Mois', ratePct: 'Taux (%)', monthly: 'Mensuel', annual: 'Annuel', total: 'Total', net: 'Net', gross: 'Brut', usdEquivalent: 'Équivalent USD', localEquivalent: 'Devise Choisie', actionCopyPrefix: 'Résumé YallaCalc' },
    fields: { principal: 'Capital Initial', monthlyAdd: 'Versement Mensuel', annualRate: 'Taux Annuel (%)', durationYears: 'Durée (Années)', compounding: 'Capitalisation', inflation: 'Inflation Annuelle (%)', loanPrice: 'Montant Total', downPayment: 'Apport (%)', loanTermMonths: 'Durée (Mois)', extraPaymentPct: 'Remboursement Extra (%)', fromCurrency: 'De Devise', toCurrency: 'Vers Devise', bankSpreadPct: 'Marge Bancaire (%)', grossMonthlySalary: 'Salaire Brut Mensuel', taxPct: 'Impôt Revenu (%)', socialPct: 'Cotisations (%)', monthlyAllowance: 'Primes Nettes', weeklyHours: 'Heures / Semaine', depositAmount: 'Capital Placé', grossYieldPct: 'Rendement Brut (%)', withholdingTaxPct: 'Fiscalité (%)', durationMonths: 'Durée (Mois)', reinvestToggle: 'Capitaliser', dailyViews: 'Vues Quotidiennes', nicheRpm: 'Niche RPM', shortsSharePct: 'Part Shorts (%)', monthlySponsors: 'Sponsorings / Mois', avgVideoViews: 'Vues Moyennes', followersCount: 'Abonnés', engagementPct: 'Engagement (%)', postsPerMonth: 'Posts Sponsorisés / Mois', targetMonthlyNet: 'Revenu Net Visé / Mois', billableHoursWeek: 'Heures Facturables / Sem', vacationWeeks: 'Semaines Congés', expensesTaxPct: 'Charges & Impôts (%)', projectHours: 'Heures Projet', unitSystem: 'Unités', heightVal: 'Taille', weightVal: 'Poids', waistVal: 'Tour de Taille', ageVal: 'Âge', genderVal: 'Sexe', activityLevel: 'Activité', fitnessGoal: 'Objectif', inputTokensReq: 'Tokens Entrée', outputTokensReq: 'Tokens Sortie', dailyRequests: 'Requêtes / Jour', cacheHitPct: 'Taux Cache (%)', costPrice: 'Coût d’Achat', sellPrice: 'Prix Vente HT', vatPct: 'TVA (%)', discountPct: 'Remise (%)', baseValue: 'Valeur Initiale', newValue: 'Nouvelle Valeur' },
    options: { freq_12: 'Mensuelle (12x)', freq_4: 'Trimestrielle (4x)', freq_365: 'Quotidienne (365x)', freq_1: 'Annuelle (1x)', yes: 'Oui (Composés)', no: 'Non (Revenu Mensuel)', niche_finance: 'Finance ($14.50 RPM)', niche_saas: 'IA & Tech ($11.00 RPM)', niche_edu: 'Éducation ($6.20 RPM)', niche_mena: 'Général ($2.40 RPM)', niche_ent: 'Vlogs/Gaming ($1.80 RPM)', metric: 'Métrique (cm/kg)', imperial: 'Impérial (in/lb)', male: 'Homme', female: 'Femme', act_12: 'Sédentaire', act_1375: 'Léger (1-2j)', act_155: 'Modéré (3-5j)', act_1725: 'Actif (6-7j)', goal_cut: 'Sèche (-450 kcal)', goal_keep: 'Maintien', goal_bulk: 'Prise de masse (+300)' },
    presets: { egp_cd: 'Égypte CD (22%)', usd_sp: 'Indice US (9%)', sar_invest: 'Arabie Saoudite (8%)', egypt_mort: 'Crédit Égypte', ksa_home: 'Crédit Arabie', uae_home: 'Crédit EAU', us_30: 'USA 30 ans', usd_egp: 'USD -> EGP', sar_egp: 'SAR -> EGP', aed_egp: 'AED -> EGP', usd_eur: 'USD -> EUR', usd_inr: 'USD -> INR', usd_jpy: 'USD -> JPY', sal_egypt: 'Égypte', sal_ksa: 'Arabie (0% IR)', sal_uae: 'EAU (0% IR)', sal_de: 'Allemagne', sal_us: 'USA', sal_in: 'Inde', sal_br: 'Brésil', sal_jp: 'Japon', vat_eg: 'Égypte 14%', vat_ksa: 'Arabie 15%', vat_uae: 'EAU 5%', vat_de: 'Allemagne 19%', vat_in: 'Inde 18%', vat_jp: 'Japon 10%' },
    kpis: { futureBalance: 'Capital Futur Estimé', totalContributed: 'Total Versé', totalInterest: 'Intérêts Générés', realPower: 'Pouvoir d’Achat Réel', monthlyEmi: 'Mensualité', totalPayable: 'Coût Total Crédit', interestCost: 'Total des Intérêts', interestRatio: 'Intérêts / Capital', convertedNet: 'Montant Net Reçu', interbankExact: 'Taux Interbancaire', spreadFee: 'Coût du Spread', inverseRate: 'Taux Inverse', netMonthly: 'Salaire Net Mensuel', netAnnual: 'Net Annuel', hourlyRate: 'Taux Horaire Net', budgetSplit: 'Budget 50 / 30 / 20', monthlyPassive: 'Revenu Mensuel Net', netTotalReturn: 'Gain Net d’Impôt', effectiveYield: 'Rendement Net', finalCapital: 'Solde Final', ytMonthly: 'Revenu Mensuel Total', ytAdsense: 'AdSense Mensuel', ytSponsors: 'Potentiel Sponsoring', ytAnnual: 'Projection Annuelle', tkMonthly: 'Creator Rewards / Mois', tkPerPost: 'Tarif par Post', tkCpm: 'CPM Marque', tkAnnual: 'Potentiel Annuel', frHourly: 'Taux Horaire Durable', frDaily: 'TJM (8h)', frProject: 'Devis (+20% Marge)', frAnnualGross: 'CA Annuel', bmiScore: 'Indice IMC', bmiStatus: 'Catégorie OMS', idealWeight: 'Poids Santé', whtr: 'Ratio Taille/Hauteur', bmr: 'Métabolisme Basal', tdee: 'Dépense TDEE', targetCals: 'Calories Cibles', macros: 'Macros (P / G / L)', aiFlashLite: 'Gemini 3.5 Flash-Lite', aiFlash: 'Gemini 2.5 Flash', aiGpt4o: 'GPT-4o / Sonnet', aiSelfHost: 'Local (Ollama)', profitMargin: 'Taux de Marque (%)', markupPct: 'Marge sur Coût (%)', grossWithVat: 'Prix TTC', pctChange: 'Variation %' },
    insights: {
      compound: { headline: 'Rendement effectif {apy}% — capital doublé tous les {dbl} ans.', doubleLine: 'Les intérêts représentent {share}% du total ({interest}).', interestShareLine: '+15 % de versement mensuel ajoute ~{boost}.', inflationLine: 'Après {inf}% d’inflation, valeur réelle : {real}.' },
      loan: { headline: 'Les intérêts pèsent {ratio}% du montant emprunté ({interest}).', burdenLow: 'Coût du crédit bien maîtrisé.', burdenMid: 'Charge modérée ; raccourcir la durée réduit fortement la facture.', burdenHigh: 'Coût élevé des intérêts ; privilégiez l’apport ou le remboursement anticipé.', extraSaveLine: '+{extraPct}% par mois économise ~{saved} et {monthsSaved} mois.' },
      currency: { headline: 'Taux moyen : 1 {from} = {rate} {to} (Inverse : 1 {to} = {inv} {from}).', rateLine: 'Avec {spread}% de marge bancaire, perte de {loss} {to}.', spreadLine: 'Privilégiez un taux interbancaire transparent.', deltaPos: '24h : {to} +{delta}% vs USD.', deltaNeg: '24h : {to} {delta}% vs USD.', deltaFlat: '24h : Stable vs USD.' },
      salary: { headline: 'Taux horaire net : {hourly} ({localMonthly}/mois).', budgetLine: '50/30/20 : {needs} essentiels · {wants} loisirs · {save} épargne.', taxFreeLine: 'Régime sans impôt : vous conservez {keepPct}% du brut.', taxedLine: 'Prélèvements totaux : {dedPct}% du brut.', usdLine: 'Équivalent mondial : {usdMo}/mois ({eurMo}/mois).' },
      roi: { headline: 'Revenu passif net de {monthly}/mois ({netYield}% net/an).', monthlyLine: 'Sur {months} mois : gain net de {profit}.', taxDragLine: 'Impôts prélevés : {taxLoss}.', realBeat: 'Rendement supérieur à l’inflation ({inf}%).', realLag: 'Rendement net inférieur à une inflation élevée.' },
      youtube: { headline: 'RPM combiné ${rpm}/1k vues — estimation {monthly}/mois.', rpmHigh: 'Niche à fort RPM très rémunératrice.', rpmMid: 'Monétisation solide avec sponsorings.', rpmEntry: 'Niche grand public : complétez avec affiliation.', sponsorLine: 'Tarif sponsoring estimé : {sponsorSingle} ({localMo}/mois).' },
      tiktok: { headline: '{eng}% d’engagement soutient ~{perPost} par post sponsorisé.', engageStrong: 'Engagement élevé très recherché par les marques.', engageAvg: 'Base saine : proposez des packs multi-vidéos.', dealLine: 'Potentiel mensuel : {monthly} ({localMo} {cur}).' },
      freelance: { headline: 'Facturez min. {hourly}/h (TJM {daily}) pour {target}/mois net.', utilLine: 'Avec {vac} sem. de congés et {tax}% de charges, taux facturable {util}%.', projectLine: 'Devis {hrs}h (+20%) : {proj} (~{usdProj}).' },
      bmi: { under: 'Insuffisance pondérale — privilégiez apports nutritifs.', normal: 'Zone de poids santé OMS.', over: 'Surpoids léger — déficit doux conseillé.', obese: 'IMC élevé — suivi professionnel recommandé.', rangeLine: 'Fourchette santé : {minW} – {maxW}.', waistGood: 'Ratio taille/hauteur ({whtr}) < 0,50 : très bon indicateur.', waistWatch: 'Ratio ({whtr}) > 0,50 : surveillez le tour de taille.', disclaimer: 'Indicateur informatif uniquement.' },
      calories: { headline: 'Métabolisme basal {bmr} kcal ; maintien {tdee} kcal/j.', deficitLine: 'Objectif perte ({target} kcal) ≈ -0,45 kg/sem.', surplusLine: 'Prise de muscle ({target} kcal).', maintainLine: 'Maintien ({target} kcal).', proteinLine: 'Macros : {p}g prot. · {c}g gluc. · {f}g lip.' },
      ai: { headline: '{reqs} req/j sur Gemini Flash-Lite : {lite}/mois vs {gpt}/mois.', cheapestLine: 'Routage intelligent : jusqu’à {savePct}% d’économie ({saved}/mois).', cacheLine: 'Cache à {cache}% économise ~{cacheSave}/mois.', selfHostLine: 'En devise locale : {localLite}/mois ({cur}).' },
      margin: { headline: 'Marge brute {profit} ({margin}% sur vente vs {markup}% sur coût).', gapLine: 'Un markup de {markup}% donne {margin}% de marge réelle.', vatLine: 'TVA {vat}% : HT {net} -> TTC {gross} (HT extrait : {extracted}).', discountLine: '-{disc}% = {discAmt} ; {base} -> {newVal} ({chg}%).' },
    },
  },
  de: {
    common: { currency: 'Währung', amount: 'Betrag', years: 'Jahre', months: 'Monate', ratePct: 'Zins (%)', monthly: 'Monatlich', annual: 'Jährlich', total: 'Gesamt', net: 'Netto', gross: 'Brutto', usdEquivalent: 'USD-Gegenwert', localEquivalent: 'Gewählte Währung', actionCopyPrefix: 'YallaCalc Ergebnis' },
    fields: { principal: 'Startkapital', monthlyAdd: 'Monatliche Sparrate', annualRate: 'Rendite p.a. (%)', durationYears: 'Laufzeit (Jahre)', compounding: 'Zinsintervall', inflation: 'Inflation p.a. (%)', loanPrice: 'Gesamtbetrag', downPayment: 'Anzahlung (%)', loanTermMonths: 'Laufzeit (Monate)', extraPaymentPct: 'Sondertilgung (%)', fromCurrency: 'Von Währung', toCurrency: 'In Währung', bankSpreadPct: 'Bank-Spread (%)', grossMonthlySalary: 'Bruttogehalt / Monat', taxPct: 'Steuersatz (%)', socialPct: 'Sozialabgaben (%)', monthlyAllowance: 'Steuerfreie Zulage', weeklyHours: 'Wochenstunden', depositAmount: 'Anlagebetrag', grossYieldPct: 'Zinssatz p.a. (%)', withholdingTaxPct: 'Abgeltungsteuer (%)', durationMonths: 'Dauer (Monate)', reinvestToggle: 'Wiederanlegen', dailyViews: 'Tägliche Aufrufe', nicheRpm: 'Nischen-RPM', shortsSharePct: 'Shorts-Anteil (%)', monthlySponsors: 'Sponsorings / Mon.', avgVideoViews: 'Ø Aufrufe / Video', followersCount: 'Follower', engagementPct: 'Engagement (%)', postsPerMonth: 'Brand Deals / Mon.', targetMonthlyNet: 'Ziel-Netto / Monat', billableHoursWeek: 'Fakturierbare Std./Wo.', vacationWeeks: 'Urlaubswochen', expensesTaxPct: 'Steuern & Fixkosten (%)', projectHours: 'Projektstunden', unitSystem: 'Einheiten', heightVal: 'Größe', weightVal: 'Gewicht', waistVal: 'Taillenumfang', ageVal: 'Alter', genderVal: 'Geschlecht', activityLevel: 'Aktivität', fitnessGoal: 'Ziel', inputTokensReq: 'Input-Token / Anfr.', outputTokensReq: 'Output-Token / Anfr.', dailyRequests: 'Anfragen / Tag', cacheHitPct: 'Cache-Treffer (%)', costPrice: 'Einkaufspreis', sellPrice: 'Verkaufspreis Netto', vatPct: 'MwSt. (%)', discountPct: 'Rabatt (%)', baseValue: 'Ausgangswert', newValue: 'Neuer Wert' },
    options: { freq_12: 'Monatlich (12x)', freq_4: 'Quartalsweise (4x)', freq_365: 'Täglich (365x)', freq_1: 'Jährlich (1x)', yes: 'Ja (Thesaurierend)', no: 'Nein (Ausschüttend)', niche_finance: 'Finanzen ($14.50 RPM)', niche_saas: 'KI & Tech ($11.00 RPM)', niche_edu: 'Bildung ($6.20 RPM)', niche_mena: 'Allgemein ($2.40 RPM)', niche_ent: 'Vlogs/Gaming ($1.80 RPM)', metric: 'Metrisch (cm/kg)', imperial: 'Imperial (in/lb)', male: 'Männlich', female: 'Weiblich', act_12: 'Sitzend', act_1375: 'Leicht (1-2x)', act_155: 'Moderat (3-5x)', act_1725: 'Aktiv (6-7x)', goal_cut: 'Abnehmen (-450 kcal)', goal_keep: 'Halten', goal_bulk: 'Aufbau (+300 kcal)' },
    presets: { egp_cd: 'Ägypten CD (22%)', usd_sp: 'US Index (9%)', sar_invest: 'Saudi Wachstum (8%)', egypt_mort: 'Ägypten Kredit', ksa_home: 'Saudi Baufinanz.', uae_home: 'VAE Hypothek', us_30: 'US 30 Jahre', usd_egp: 'USD -> EGP', sar_egp: 'SAR -> EGP', aed_egp: 'AED -> EGP', usd_eur: 'USD -> EUR', usd_inr: 'USD -> INR', usd_jpy: 'USD -> JPY', sal_egypt: 'Ägypten', sal_ksa: 'Saudi (0% ESt)', sal_uae: 'VAE (0% ESt)', sal_de: 'Deutschland', sal_us: 'USA', sal_in: 'Indien', sal_br: 'Brasilien', sal_jp: 'Japan', vat_eg: 'Ägypten 14%', vat_ksa: 'Saudi 15%', vat_uae: 'VAE 5%', vat_de: 'Deutschland 19%', vat_in: 'Indien 18%', vat_jp: 'Japan 10%' },
    kpis: { futureBalance: 'Endkapital', totalContributed: 'Eigene Einzahlungen', totalInterest: 'Zinsertrag', realPower: 'Reale Kaufkraft', monthlyEmi: 'Monatsrate', totalPayable: 'Gesamtrückzahlung', interestCost: 'Gesamtzinsen', interestRatio: 'Zinsanteil', convertedNet: 'Nettobetrag', interbankExact: 'Mittelkurs', spreadFee: 'Spread-Kosten', inverseRate: 'Umkehrkurs', netMonthly: 'Monatsnetto', netAnnual: 'Jahresnetto', hourlyRate: 'Netto-Stundenlohn', budgetSplit: '50 / 30 / 20 Regel', monthlyPassive: 'Monatlicher Ertrag', netTotalReturn: 'Nettogewinn', effectiveYield: 'Nettorendite p.a.', finalCapital: 'Endstand', ytMonthly: 'Monatseinnahmen', ytAdsense: 'AdSense / Monat', ytSponsors: 'Sponsoring-Potenzial', ytAnnual: 'Jahresprognose', tkMonthly: 'Creator Rewards', tkPerPost: 'Preis je Post', tkCpm: 'Marken-CPM', tkAnnual: 'Jahrespotenzial', frHourly: 'Stundensatz (Netto-Ziel)', frDaily: 'Tagessatz (8h)', frProject: 'Projektpreis (+20%)', frAnnualGross: 'Jahresumsatz', bmiScore: 'BMI-Wert', bmiStatus: 'WHO-Einstufung', idealWeight: 'Normalgewicht', whtr: 'Taille / Größe', bmr: 'Grundumsatz', tdee: 'Gesamtumsatz', targetCals: 'Ziel-Kalorien', macros: 'Makros (E / KH / F)', aiFlashLite: 'Gemini 3.5 Flash-Lite', aiFlash: 'Gemini 2.5 Flash', aiGpt4o: 'GPT-4o / Sonnet', aiSelfHost: 'Lokal (Ollama)', profitMargin: 'Handelsspanne (%)', markupPct: 'Aufschlag (%)', grossWithVat: 'Bruttopreis', pctChange: 'Änderung %' },
    insights: {
      compound: { headline: 'Effektivzins {apy}% — Verdopplung alle {dbl} Jahre (72er-Regel).', doubleLine: 'Zinseszins liefert {share}% des Endkapitals ({interest}).', interestShareLine: '+15 % Sparrate bringt rund {boost} zusätzlich.', inflationLine: 'Nach {inf}% Inflation entspricht dies {real} heutiger Kaufkraft.' },
      loan: { headline: 'Zinskosten betragen {ratio}% der Kreditsumme ({interest}).', burdenLow: 'Solide Zinsrelation zum Darlehen.', burdenMid: 'Moderate Zinslast; kürzere Laufzeit spart spürbar.', burdenHigh: 'Hohe Zinslast — Sondertilgung empfohlen.', extraSaveLine: '+{extraPct}% monatlich spart ~{saved} und {monthsSaved} Monate.' },
      currency: { headline: 'Mittelkurs: 1 {from} = {rate} {to} (1 {to} = {inv} {from}).', rateLine: 'Bei {spread}% Bank-Spread verlieren Sie {loss} {to}.', spreadLine: 'Transparente Multiwährungskonten sichern diesen Betrag.', deltaPos: '24h: {to} +{delta}% vs USD.', deltaNeg: '24h: {to} {delta}% vs USD.', deltaFlat: '24h: Stabil vs USD.' },
      salary: { headline: 'Effektiver Netto-Stundenlohn: {hourly} ({localMonthly}/Monat).', budgetLine: '50/30/20: {needs} Fixkosten · {wants} Freizeit · {save} Sparen.', taxFreeLine: 'Steuerfreies Regime belässt {keepPct}% vom Brutto.', taxedLine: 'Gesamtabzüge betragen {dedPct}% vom Brutto.', usdLine: 'Globaler Vergleich: {usdMo}/Monat ({eurMo}/Monat).' },
      roi: { headline: 'Erzeugt {monthly} netto/Monat ({netYield}% Nettorendite).', monthlyLine: 'In {months} Monaten ergibt sich ein Reingewinn von {profit}.', taxDragLine: 'Steuerabzug mindert den Ertrag um {taxLoss}.', realBeat: 'Übertrifft {inf}% Inflation.', realLag: 'Nettorendite liegt unter hoher Inflation.' },
      youtube: { headline: 'Misch-RPM ${rpm}/1k Aufrufe — Prognose {monthly}/Monat.', rpmHigh: 'Starkes Finanz-/Tech-RPM-Segment.', rpmMid: 'Solide Basis; Sponsorings verdoppeln oft die Einnahmen.', rpmEntry: 'Hohes Volumen nötig; Affiliates ergänzen sinnvoll.', sponsorLine: 'Sponsoring-Richtwert: {sponsorSingle} ({localMo}/Monat).' },
      tiktok: { headline: '{eng}% Engagement stützt ca. {perPost} pro gesponsertem Video.', engageStrong: 'Sehr starkes Engagement für Markenbudgets.', engageAvg: 'Solide Basis für Paketdeals.', dealLine: 'Monatspotenzial: {monthly} ({localMo} {cur}).' },
      freelance: { headline: 'Mindestens {hourly}/Std. ({daily}/Tag) für {target} Netto/Monat.', utilLine: 'Bei {vac} Urlaubswochen und {tax}% Abgaben: {util}% Auslastung.', projectLine: 'Festpreis {hrs}h (+20% Puffer): {proj} (~{usdProj}).' },
      bmi: { under: 'Untergewicht — nährstoffreiche Kost empfohlen.', normal: 'Gesunder WHO-Normalbereich.', over: 'Leichtes Übergewicht — moderates Defizit hilft.', obese: 'Erhöhter BMI — ärztliche Begleitung ratsam.', rangeLine: 'Gesunder Gewichtsbereich: {minW} – {maxW}.', waistGood: 'Taille/Größe ({whtr}) unter 0,50 — sehr gut.', waistWatch: 'Taille/Größe ({whtr}) über 0,50 — Bauchfett reduzieren.', disclaimer: 'Nur zur Orientierung, kein ärztlicher Befund.' },
      calories: { headline: 'Grundumsatz {bmr} kcal · Erhaltung {tdee} kcal/Tag.', deficitLine: 'Defizit-Ziel ({target} kcal) ≈ -0,45 kg/Woche.', surplusLine: 'Aufbau-Ziel ({target} kcal).', maintainLine: 'Gewicht halten bei {target} kcal.', proteinLine: 'Makros: {p}g Eiweiß · {c}g KH · {f}g Fett.' },
      ai: { headline: '{reqs} Anfr./Tag auf Gemini Flash-Lite: {lite}/Mon. statt {gpt}/Mon.', cheapestLine: 'Modell-Routing spart bis zu {savePct}% ({saved}/Mon.).', cacheLine: '{cache}% Cache spart ~{cacheSave}/Mon.', selfHostLine: 'Lokal: {localLite}/Mon. ({cur}).' },
      margin: { headline: 'Rohgewinn {profit} ({margin}% Marge vs. {markup}% Aufschlag).', gapLine: '{markup}% Aufschlag entsprechen {margin}% Verkaufsmarge.', vatLine: 'MwSt. {vat}%: Netto {net} -> Brutto {gross} (Netto aus Brutto: {extracted}).', discountLine: '{disc}% Rabatt = {discAmt}; {base} -> {newVal} ({chg}%).' },
    },
  },
  pt: {
    common: { currency: 'Moeda', amount: 'Valor', years: 'Anos', months: 'Meses', ratePct: 'Taxa (%)', monthly: 'Mensal', annual: 'Anual', total: 'Total', net: 'Líquido', gross: 'Bruto', usdEquivalent: 'Equivalente USD', localEquivalent: 'Moeda Escolhida', actionCopyPrefix: 'Resumo YallaCalc' },
    fields: { principal: 'Capital Inicial', monthlyAdd: 'Aporte Mensal', annualRate: 'Taxa Anual (%)', durationYears: 'Prazo (Anos)', compounding: 'Capitalização', inflation: 'Inflação Anual (%)', loanPrice: 'Valor Total', downPayment: 'Entrada (%)', loanTermMonths: 'Prazo (Meses)', extraPaymentPct: 'Amortização Extra (%)', fromCurrency: 'De Moeda', toCurrency: 'Para Moeda', bankSpreadPct: 'Spread Bancário (%)', grossMonthlySalary: 'Salário Bruto Mensal', taxPct: 'Imposto de Renda (%)', socialPct: 'INSS / Previdência (%)', monthlyAllowance: 'Benefícios Isentos', weeklyHours: 'Horas / Semana', depositAmount: 'Valor Aplicado', grossYieldPct: 'Rendimento Anual (%)', withholdingTaxPct: 'Imposto s/ Lucro (%)', durationMonths: 'Prazo (Meses)', reinvestToggle: 'Reinvestir', dailyViews: 'Views Diárias', nicheRpm: 'Nicho RPM', shortsSharePct: 'Fatia Shorts (%)', monthlySponsors: 'Publis / Mês', avgVideoViews: 'Média Views/Post', followersCount: 'Seguidores', engagementPct: 'Engajamento (%)', postsPerMonth: 'Publis / Mês', targetMonthlyNet: 'Meta Líquida Mensal', billableHoursWeek: 'Horas Faturáveis/Sem', vacationWeeks: 'Semanas Férias', expensesTaxPct: 'Impostos e Custos (%)', projectHours: 'Horas do Projeto', unitSystem: 'Unidades', heightVal: 'Altura', weightVal: 'Peso', waistVal: 'Cintura', ageVal: 'Idade', genderVal: 'Sexo', activityLevel: 'Atividade', fitnessGoal: 'Objetivo', inputTokensReq: 'Tokens Entrada', outputTokensReq: 'Tokens Saída', dailyRequests: 'Requisições / Dia', cacheHitPct: 'Acerto Cache (%)', costPrice: 'Custo', sellPrice: 'Preço Venda', vatPct: 'Imposto (%)', discountPct: 'Desconto (%)', baseValue: 'Valor Base', newValue: 'Novo Valor' },
    options: { freq_12: 'Mensal (12x)', freq_4: 'Trimestral (4x)', freq_365: 'Diária (365x)', freq_1: 'Anual (1x)', yes: 'Sim (Composto)', no: 'Não (Renda Mensal)', niche_finance: 'Finanças ($14.50 RPM)', niche_saas: 'IA e Tech ($11.00 RPM)', niche_edu: 'Educação ($6.20 RPM)', niche_mena: 'Geral ($2.40 RPM)', niche_ent: 'Vlogs/Games ($1.80 RPM)', metric: 'Métrico (cm/kg)', imperial: 'Imperial (in/lb)', male: 'Masculino', female: 'Feminino', act_12: 'Sedentário', act_1375: 'Leve (1-2d)', act_155: 'Moderado (3-5d)', act_1725: 'Ativo (6-7d)', goal_cut: 'Emagrecer (-450 kcal)', goal_keep: 'Manter', goal_bulk: 'Ganhar Massa (+300)' },
    presets: { egp_cd: 'Egito CD (22%)', usd_sp: 'Índice EUA (9%)', sar_invest: 'Arábia Saudita (8%)', egypt_mort: 'Imóvel Egito', ksa_home: 'Imóvel Saudita', uae_home: 'Imóvel EAU', us_30: 'EUA 30 anos', usd_egp: 'USD -> EGP', sar_egp: 'SAR -> EGP', aed_egp: 'AED -> EGP', usd_eur: 'USD -> EUR', usd_inr: 'USD -> INR', usd_jpy: 'USD -> JPY', sal_egypt: 'Egito', sal_ksa: 'Arábia (0%)', sal_uae: 'EAU (0%)', sal_de: 'Alemanha', sal_us: 'EUA', sal_in: 'Índia', sal_br: 'Brasil', sal_jp: 'Japão', vat_eg: 'Egito 14%', vat_ksa: 'Saudita 15%', vat_uae: 'EAU 5%', vat_de: 'Alemanha 19%', vat_in: 'Índia 18%', vat_jp: 'Japão 10%' },
    kpis: { futureBalance: 'Montante Futuro', totalContributed: 'Total Investido', totalInterest: 'Juros Acumulados', realPower: 'Poder de Compra Real', monthlyEmi: 'Parcela Mensal', totalPayable: 'Total Pago', interestCost: 'Total de Juros', interestRatio: 'Juros / Principal', convertedNet: 'Valor Líquido Recebido', interbankExact: 'Câmbio Comercial', spreadFee: 'Custo do Spread', inverseRate: 'Taxa Inversa', netMonthly: 'Salário Líquido', netAnnual: 'Líquido Anual', hourlyRate: 'Valor Hora Líquido', budgetSplit: 'Regra 50 / 30 / 20', monthlyPassive: 'Renda Mensal Líquida', netTotalReturn: 'Lucro Líquido', effectiveYield: 'Taxa Líquida Anual', finalCapital: 'Saldo Final', ytMonthly: 'Total Mensal Estimado', ytAdsense: 'AdSense Mensal', ytSponsors: 'Publis Estimadas', ytAnnual: 'Projeção Anual', tkMonthly: 'Creator Rewards / Mês', tkPerPost: 'Valor por Publi', tkCpm: 'CPM de Marca', tkAnnual: 'Potencial Anual', frHourly: 'Valor Hora Sustentável', frDaily: 'Diária (8h)', frProject: 'Orçamento (+20%)', frAnnualGross: 'Faturamento Anual', bmiScore: 'IMC', bmiStatus: 'Classificação OMS', idealWeight: 'Peso Saudável', whtr: 'Cintura / Altura', bmr: 'Taxa Basal (TMB)', tdee: 'Gasto Total (TDEE)', targetCals: 'Meta Calórica', macros: 'Macros (P / C / G)', aiFlashLite: 'Gemini 3.5 Flash-Lite', aiFlash: 'Gemini 2.5 Flash', aiGpt4o: 'GPT-4o / Sonnet', aiSelfHost: 'Local (Ollama)', profitMargin: 'Margem de Lucro (%)', markupPct: 'Markup (%)', grossWithVat: 'Preço c/ Imposto', pctChange: 'Variação %' },
    insights: {
      compound: { headline: 'Rentabilidade efetiva {apy}% — dobra em {dbl} anos (Regra 72).', doubleLine: 'Juros geram {share}% do saldo final ({interest}).', interestShareLine: '+15% de aporte mensal soma ~{boost} ao final.', inflationLine: 'Descontando {inf}% de inflação, vale {real} hoje.' },
      loan: { headline: 'Juros equivalem a {ratio}% do valor financiado ({interest}).', burdenLow: 'Financiamento equilibrado frente ao principal.', burdenMid: 'Juros moderados; reduzir prazo gera grande economia.', burdenHigh: 'Custo alto de juros; avalie amortizações extras.', extraSaveLine: '+{extraPct}%/mês economiza ~{saved} e corta {monthsSaved} meses.' },
      currency: { headline: 'Câmbio comercial: 1 {from} = {rate} {to} (1 {to} = {inv} {from}).', rateLine: 'Com {spread}% de spread bancário, perde-se {loss} {to}.', spreadLine: 'Contas globais sem margem oculta preservam esse valor.', deltaPos: '24h: {to} +{delta}% vs USD.', deltaNeg: '24h: {to} {delta}% vs USD.', deltaFlat: '24h: Estável vs USD.' },
      salary: { headline: 'Seu valor hora líquido é {hourly} ({localMonthly}/mês).', budgetLine: '50/30/20: {needs} essenciais · {wants} estilo · {save} investimentos.', taxFreeLine: 'Regime sem imposto de renda preserva {keepPct}% do bruto.', taxedLine: 'Descontos totais somam {dedPct}% do bruto.', usdLine: 'Equivalente global: {usdMo}/mês ({eurMo}/mês).' },
      roi: { headline: 'Gera {monthly} líquidos por mês ({netYield}% a.a. líquido).', monthlyLine: 'Em {months} meses o lucro líquido soma {profit}.', taxDragLine: 'Imposto retido desconta {taxLoss}.', realBeat: 'Supera inflação de {inf}%.', realLag: 'Rendimento líquido abaixo da inflação elevada.' },
      youtube: { headline: 'RPM combinado ${rpm}/1k — receita estimada de {monthly}/mês.', rpmHigh: 'Nicho de alto RPM com forte demanda anunciante.', rpmMid: 'Monetização sólida somada a publis mensais.', rpmEntry: 'Nicho de alto volume; combine afiliados.', sponsorLine: 'Valor sugerido por publi: {sponsorSingle} ({localMo}/mês).' },
      tiktok: { headline: '{eng}% de engajamento sustenta ~{perPost} por publi.', engageStrong: 'Engajamento forte atrai melhores contratos.', engageAvg: 'Boa base; venda pacotes mensais.', dealLine: 'Potencial mensal: {monthly} ({localMo} {cur}).' },
      freelance: { headline: 'Cobre ao menos {hourly}/h ({daily}/dia) para ganhar {target}/mês.', utilLine: 'Com {vac} sem. férias e {tax}% custos, ocupação faturável {util}%.', projectLine: 'Orçamento {hrs}h (+20%): {proj} (~{usdProj}).' },
      bmi: { under: 'Abaixo do peso — priorize nutrição e força.', normal: 'Faixa saudável pela OMS.', over: 'Sobrepeso leve — déficit moderado ajuda.', obese: 'IMC elevado — procure orientação médica.', rangeLine: 'Faixa ideal: {minW} – {maxW}.', waistGood: 'Cintura/altura ({whtr}) < 0,50 — bom sinal metabólico.', waistWatch: 'Cintura/altura ({whtr}) > 0,50 — atenção à gordura abdominal.', disclaimer: 'Referência educativa apenas.' },
      calories: { headline: 'TMB {bmr} kcal · Manutenção {tdee} kcal/dia.', deficitLine: 'Déficit ({target} kcal) ≈ -0,45 kg/semana.', surplusLine: 'Ganho limpo ({target} kcal).', maintainLine: 'Manutenção ({target} kcal).', proteinLine: 'Macros: {p}g prot. · {c}g carb. · {f}g gord.' },
      ai: { headline: '{reqs} req/dia no Gemini Flash-Lite custam {lite}/mês vs {gpt}/mês.', cheapestLine: 'Roteamento economiza até {savePct}% ({saved}/mês).', cacheLine: '{cache}% de cache poupa ~{cacheSave}/mês.', selfHostLine: 'Em {cur}: {localLite}/mês.' },
      margin: { headline: 'Lucro bruto {profit} ({margin}% margem vs {markup}% markup).', gapLine: 'Markup de {markup}% resulta em {margin}% de margem real.', vatLine: 'Imposto {vat}%: Base {net} -> Total {gross} (extraído: {extracted}).', discountLine: '-{disc}% = {discAmt}; {base} -> {newVal} ({chg}%).' },
    },
  },
  hi: {
    common: { currency: 'मुद्रा', amount: 'राशि', years: 'वर्ष', months: 'महीने', ratePct: 'दर (%)', monthly: 'मासिक', annual: 'वार्षिक', total: 'कुल', net: 'शुद्ध', gross: 'सकल', usdEquivalent: 'USD समतुल्य', localEquivalent: 'चुनी मुद्रा', actionCopyPrefix: 'YallaCalc सारांश' },
    fields: { principal: 'प्रारंभिक मूलधन', monthlyAdd: 'मासिक निवेश', annualRate: 'वार्षिक दर (%)', durationYears: 'अवधि (वर्ष)', compounding: 'चक्रवृद्धि आवृत्ति', inflation: 'वार्षिक महंगाई (%)', loanPrice: 'कुल मूल्य / लोन', downPayment: 'डाउन पेमेंट (%)', loanTermMonths: 'अवधि (महीने)', extraPaymentPct: 'अतिरिक्त EMI (%)', fromCurrency: 'किस मुद्रा से', toCurrency: 'किस मुद्रा में', bankSpreadPct: 'बैंक स्प्रेड (%)', grossMonthlySalary: 'मासिक ग्रॉस सैलरी', taxPct: 'इनकम टैक्स (%)', socialPct: 'PF / सामाजिक बीमा (%)', monthlyAllowance: 'कर-मुक्त भत्ता', weeklyHours: 'कार्य घंटे / सप्ताह', depositAmount: 'जमा पूंजी', grossYieldPct: 'वार्षिक ब्याज (%)', withholdingTaxPct: 'टैक्स / TDS (%)', durationMonths: 'अवधि (महीने)', reinvestToggle: 'पुनर्निवेश', dailyViews: 'दैनिक व्यूज़', nicheRpm: 'निच RPM', shortsSharePct: 'शॉर्ट्स हिस्सा (%)', monthlySponsors: 'मासिक स्पॉन्सर', avgVideoViews: 'औसत व्यूज़', followersCount: 'फॉलोअर्स', engagementPct: 'एंगेजमेंट (%)', postsPerMonth: 'पेड पोस्ट / माह', targetMonthlyNet: 'मासिक शुद्ध लक्ष्य', billableHoursWeek: 'बिलिंग घंटे / सप्ताह', vacationWeeks: 'छुट्टी सप्ताह', expensesTaxPct: 'टैक्स और खर्च (%)', projectHours: 'प्रोजेक्ट घंटे', unitSystem: 'इकाई', heightVal: 'ऊँचाई', weightVal: 'वजन', waistVal: 'कमर', ageVal: 'आयु', genderVal: 'लिंग', activityLevel: 'गतिविधि', fitnessGoal: 'लक्ष्य', inputTokensReq: 'इनपुट टोकन', outputTokensReq: 'आउटपुट टोकन', dailyRequests: 'दैनिक रिक्वेस्ट', cacheHitPct: 'कैश हिट (%)', costPrice: 'लागत मूल्य', sellPrice: 'विक्रय मूल्य', vatPct: 'GST / VAT (%)', discountPct: 'छूट (%)', baseValue: 'मूल मान', newValue: 'नया मान' },
    options: { freq_12: 'मासिक (12x)', freq_4: 'तिमाही (4x)', freq_365: 'दैनिक (365x)', freq_1: 'वार्षिक (1x)', yes: 'हाँ (चक्रवृद्धि)', no: 'नहीं (मासिक आय)', niche_finance: 'वित्त/निवेश ($14.50)', niche_saas: 'AI/टेक ($11.00)', niche_edu: 'शिक्षा ($6.20)', niche_mena: 'सामान्य ($2.40)', niche_ent: 'व्लॉग/गेमिंग ($1.80)', metric: 'मीट्रिक (cm/kg)', imperial: 'इंपीरियल (in/lb)', male: 'पुरुष', female: 'महिला', act_12: 'कम सक्रिय', act_1375: 'हल्का (1-2 दिन)', act_155: 'मध्यम (3-5 दिन)', act_1725: 'सक्रिय (6-7 दिन)', goal_cut: 'फैट लॉस (-450)', goal_keep: 'मेंटेनेंस', goal_bulk: 'मसल गेन (+300)' },
    presets: { egp_cd: 'मिस्र CD (22%)', usd_sp: 'US इंडेक्स (9%)', sar_invest: 'सऊदी ग्रोथ (8%)', egypt_mort: 'मिस्र लोन', ksa_home: 'सऊदी होम लोन', uae_home: 'UAE होम लोन', us_30: 'US 30-वर्ष', usd_egp: 'USD -> EGP', sar_egp: 'SAR -> EGP', aed_egp: 'AED -> EGP', usd_eur: 'USD -> EUR', usd_inr: 'USD -> INR', usd_jpy: 'USD -> JPY', sal_egypt: 'मिस्र', sal_ksa: 'सऊदी (0% टैक्स)', sal_uae: 'UAE (0% टैक्स)', sal_de: 'जर्मनी', sal_us: 'USA', sal_in: 'भारत (INR)', sal_br: 'ब्राज़ील', sal_jp: 'जापान', vat_eg: 'मिस्र 14%', vat_ksa: 'सऊदी 15%', vat_uae: 'UAE 5%', vat_de: 'जर्मनी 19%', vat_in: 'भारत GST 18%', vat_jp: 'जापान 10%' },
    kpis: { futureBalance: 'अनुमानित कुल मूल्य', totalContributed: 'कुल जमा राशि', totalInterest: 'अर्जित चक्रवृद्धि ब्याज', realPower: 'महंगाई-समायोजित मान', monthlyEmi: 'मासिक EMI', totalPayable: 'कुल भुगतान', interestCost: 'कुल ब्याज', interestRatio: 'ब्याज / मूलधन', convertedNet: 'शुद्ध प्राप्त राशि', interbankExact: 'मिड-मार्केट दर', spreadFee: 'बैंक स्प्रेड लागत', inverseRate: 'विपरीत दर', netMonthly: 'मासिक इन-हैंड', netAnnual: 'वार्षिक शुद्ध आय', hourlyRate: 'प्रति घंटा कमाई', budgetSplit: '50 / 30 / 20 बजट', monthlyPassive: 'मासिक शुद्ध आय', netTotalReturn: 'कर-पश्चात लाभ', effectiveYield: 'शुद्ध वार्षिक दर', finalCapital: 'अंतिम शेष', ytMonthly: 'मासिक कुल कमाई', ytAdsense: 'मासिक AdSense', ytSponsors: 'स्पॉन्सरशिप संभाव्य', ytAnnual: 'वार्षिक अनुमान', tkMonthly: 'मासिक क्रिएटर आय', tkPerPost: 'प्रति पोस्ट शुल्क', tkCpm: 'ब्रांड CPM', tkAnnual: 'वार्षिक आय', frHourly: 'सही प्रति घंटा दर', frDaily: 'दैनिक दर (8h)', frProject: 'प्रोजेक्ट कोट (+20%)', frAnnualGross: 'वार्षिक राजस्व', bmiScore: 'BMI स्कोर', bmiStatus: 'WHO श्रेणी', idealWeight: 'स्वस्थ वजन सीमा', whtr: 'कमर-ऊँचाई अनुपात', bmr: 'बेसल मेटाबॉलिक (BMR)', tdee: 'कुल खर्च (TDEE)', targetCals: 'लक्ष्य कैलोरी', macros: 'मैक्रोज़ (P / C / F)', aiFlashLite: 'Gemini 3.5 Flash-Lite', aiFlash: 'Gemini 2.5 Flash', aiGpt4o: 'GPT-4o / Sonnet', aiSelfHost: 'लोकल (Ollama)', profitMargin: 'प्रॉफिट मार्जिन (%)', markupPct: 'मार्कअप (%)', grossWithVat: 'टैक्स सहित कीमत', pctChange: 'प्रतिशत बदलाव' },
    insights: {
      compound: { headline: 'प्रभावी APY {apy}% — आपका पैसा {dbl} वर्षों में दोगुना होता है।', doubleLine: 'चक्रवृद्धि ब्याज आपके अंतिम धन का {share}% ({interest}) बनाता है।', interestShareLine: 'मासिक निवेश 15% बढ़ाने से अंतिम राशि में ~{boost} जुड़ते हैं।', inflationLine: '{inf}% महंगाई के बाद आज के मूल्य में शक्ति {real} है।' },
      loan: { headline: 'कुल ब्याज मूलधन का {ratio}% ({interest}) है।', burdenLow: 'संतुलित लोन संरचना।', burdenMid: 'मध्यम ब्याज भार; छोटी अवधि से बचत संभव।', burdenHigh: 'उच्च ब्याज लागत; प्रीपेमेंट पर विचार करें।', extraSaveLine: '+{extraPct}% अतिरिक्त मासिक भुगतान से ~{saved} और {monthsSaved} महीने बचते हैं।' },
      currency: { headline: 'मिड-मार्केट दर: 1 {from} = {rate} {to} (1 {to} = {inv} {from})।', rateLine: '{spread}% बैंक स्प्रेड से {loss} {to} का नुकसान होता है।', spreadLine: 'पारदर्शी FX चैनल इस शुल्क को बचाते हैं।', deltaPos: '24 घंटे: {to} +{delta}% बनाम USD।', deltaNeg: '24 घंटे: {to} {delta}% बनाम USD।', deltaFlat: '24 घंटे: USD के मुकाबले स्थिर।' },
      salary: { headline: 'आपकी शुद्ध प्रति घंटा दर {hourly} ({localMonthly}/माह) है।', budgetLine: '50/30/20: {needs} जरूरतें · {wants} जीवनशैली · {save} बचत।', taxFreeLine: 'कर-मुक्त व्यवस्था में {keepPct}% वेतन बचता है।', taxedLine: 'कुल कटौती ग्रॉस का {dedPct}% है।', usdLine: 'वैश्विक मानक: {usdMo}/माह ({eurMo}/माह)।' },
      roi: { headline: 'प्रति माह {monthly} शुद्ध पैसिव इनकम ({netYield}% शुद्ध दर)।', monthlyLine: '{months} महीनों में शुद्ध लाभ {profit} है।', taxDragLine: 'टैक्स कटौती: {taxLoss}।', realBeat: '{inf}% महंगाई दर से ऊपर।', realLag: 'शुद्ध रिटर्न उच्च महंगाई से कम है।' },
      youtube: { headline: 'मिश्रित RPM ${rpm}/1k — अनुमानित {monthly}/माह।', rpmHigh: 'उच्च-RPM श्रेणी का बड़ा लाभ।', rpmMid: 'संतुलित कमाई; स्पॉन्सर जोड़ें।', rpmEntry: 'अधिक व्यूज़ वाली श्रेणी; एफिलिएट जोड़ें।', sponsorLine: 'स्पॉन्सर मूल्य: {sponsorSingle} ({localMo}/माह)।' },
      tiktok: { headline: '{eng}% एंगेजमेंट से प्रति पोस्ट मूल्य ~{perPost}।', engageStrong: 'मजबूत एंगेजमेंट से बेहतर ब्रांड डील।', engageAvg: 'स्थिर आधार; बंडल ऑफर दें।', dealLine: 'मासिक संभावना: {monthly} ({localMo} {cur})।' },
      freelance: { headline: '{target}/माह के लिए कम से कम {hourly}/घंटा ({daily}/दिन) लें।', utilLine: '{vac} छुट्टी सप्ताह और {tax}% खर्च के बाद बिलिंग उपयोग {util}%।', projectLine: '{hrs}h प्रोजेक्ट (+20% बफर): {proj} (~{usdProj})।' },
      bmi: { under: 'कम वजन — पोषक कैलोरी बढ़ाएं।', normal: 'WHO के अनुसार स्वस्थ सीमा।', over: 'हल्का अधिक वजन — 350 kcal कम करें।', obese: 'उच्च BMI — विशेषज्ञ सलाह लें।', rangeLine: 'स्वस्थ वजन सीमा: {minW} – {maxW}।', waistGood: 'कमर/ऊँचाई ({whtr}) < 0.50 — उत्तम।', waistWatch: 'कमर/ऊँचाई ({whtr}) > 0.50 — ध्यान दें।', disclaimer: 'केवल सामान्य जानकारी हेतु।' },
      calories: { headline: 'BMR {bmr} kcal · मेंटेनेंस {tdee} kcal/दिन।', deficitLine: 'फैट लॉस लक्ष्य ({target} kcal) ≈ -0.45 kg/सप्ताह।', surplusLine: 'मसल गेन ({target} kcal)।', maintainLine: 'स्थिर वजन ({target} kcal)।', proteinLine: 'मैक्रोज़: {p}g प्रोटीन · {c}g कार्ब्स · {f}g फैट।' },
      ai: { headline: '{reqs} कॉल्स/दिन Gemini Flash-Lite पर {lite}/माह बनाम {gpt}/माह।', cheapestLine: 'स्मार्ट रूटिंग से {savePct}% ({saved}/माह) बचत।', cacheLine: '{cache}% कैश से ~{cacheSave}/माह बचते हैं।', selfHostLine: 'स्थानीय मुद्रा में: {localLite}/माह ({cur})।' },
      margin: { headline: 'सकल लाभ {profit} ({margin}% मार्जिन बनाम {markup}% मार्कअप)।', gapLine: '{markup}% मार्कअप बिक्री पर {margin}% मार्जिन देता है।', vatLine: 'टैक्स {vat}%: बेस {net} -> कुल {gross} (मूल: {extracted})।', discountLine: '-{disc}% = {discAmt}; {base} -> {newVal} ({chg}%)।' },
    },
  },
  ja: {
    common: { currency: '通貨', amount: '金額', years: '年', months: 'ヶ月', ratePct: '利率 (%)', monthly: '毎月', annual: '年間', total: '合計', net: '手取り/純額', gross: '額面/税込', usdEquivalent: '米ドル換算', localEquivalent: '選択通貨換算', actionCopyPrefix: 'YallaCalc 試算サマリー' },
    fields: { principal: '初期元本', monthlyAdd: '毎月の積立額', annualRate: '想定年利 (%)', durationYears: '運用期間 (年)', compounding: '複利頻度', inflation: 'インフレ率 (%)', loanPrice: '物件・ローン総額', downPayment: '頭金比率 (%)', loanTermMonths: '返済期間 (ヶ月)', extraPaymentPct: '毎月繰上増額 (%)', fromCurrency: '換算元通貨', toCurrency: '換算先通貨', bankSpreadPct: '銀行手数料 (%)', grossMonthlySalary: '月給（額面）', taxPct: '所得税等 (%)', socialPct: '社会保険料 (%)', monthlyAllowance: '非課税手当', weeklyHours: '週労働時間', depositAmount: '投資元本', grossYieldPct: '表面年利 (%)', withholdingTaxPct: '税率 (%)', durationMonths: '運用期間 (ヶ月)', reinvestToggle: '再投資設定', dailyViews: '1日の再生数', nicheRpm: 'ジャンル単価', shortsSharePct: 'ショート比率 (%)', monthlySponsors: '月間PR案件数', avgVideoViews: '平均再生数/本', followersCount: 'フォロワー数', engagementPct: 'エンゲージ率 (%)', postsPerMonth: '月間PR投稿数', targetMonthlyNet: '目標月間手取り', billableHoursWeek: '請求可能時間/週', vacationWeeks: '年間休暇週数', expensesTaxPct: '税金・経費率 (%)', projectHours: '想定工数 (時間)', unitSystem: '単位系', heightVal: '身長', weightVal: '体重', waistVal: '腹囲', ageVal: '年齢', genderVal: '性別', activityLevel: '活動レベル', fitnessGoal: '目的', inputTokensReq: '入力トークン/回', outputTokensReq: '出力トークン/回', dailyRequests: '1日のリクエスト数', cacheHitPct: 'キャッシュ率 (%)', costPrice: '原価', sellPrice: '税抜売価', vatPct: '消費税率 (%)', discountPct: '割引率 (%)', baseValue: '元の数値', newValue: '新しい数値' },
    options: { freq_12: '月複利 (年12回)', freq_4: '四半期 (年4回)', freq_365: '日複利 (年365回)', freq_1: '年複利 (年1回)', yes: 'する (複利運用)', no: 'しない (毎月受取)', niche_finance: '金融・投資 ($14.50)', niche_saas: 'AI・テック ($11.00)', niche_edu: '教育・解説 ($6.20)', niche_mena: '一般 ($2.40)', niche_ent: 'Vlog/ゲーム ($1.80)', metric: 'メートル法 (cm/kg)', imperial: 'ヤード法 (in/lb)', male: '男性', female: '女性', act_12: 'デスクワーク中心', act_1375: '軽い運動 (週1-2)', act_155: '中程度 (週3-5)', act_1725: '高い (週6-7)', goal_cut: '減量 (-450 kcal)', goal_keep: '体重維持', goal_bulk: '増量 (+300 kcal)' },
    presets: { egp_cd: 'エジプトCD (22%)', usd_sp: '米国株目安 (9%)', sar_invest: 'サウジ成長 (8%)', egypt_mort: 'エジプト住宅', ksa_home: 'サウジ住宅', uae_home: 'UAE住宅', us_30: '米国30年固定', usd_egp: 'USD -> EGP', sar_egp: 'SAR -> EGP', aed_egp: 'AED -> EGP', usd_eur: 'USD -> EUR', usd_inr: 'USD -> INR', usd_jpy: 'USD -> JPY', sal_egypt: 'エジプト', sal_ksa: 'サウジ (非課税)', sal_uae: 'UAE (非課税)', sal_de: 'ドイツ', sal_us: 'アメリカ', sal_in: 'インド', sal_br: 'ブラジル', sal_jp: '日本 (JPY)', vat_eg: 'エジプト 14%', vat_ksa: 'サウジ 15%', vat_uae: 'UAE 5%', vat_de: 'ドイツ 19%', vat_in: 'インド 18%', vat_jp: '日本 消費税10%' },
    kpis: { futureBalance: '将来資産総額', totalContributed: '元本合計', totalInterest: '複利運用益', realPower: '実質購買力(インフレ後)', monthlyEmi: '毎月返済額', totalPayable: '総返済額', interestCost: '総利息負担', interestRatio: '元本対利息比率', convertedNet: '実質受取額', interbankExact: '仲値レート換算', spreadFee: '為替スプレッド損', inverseRate: '逆レート', netMonthly: '手取り月収', netAnnual: '手取り年収', hourlyRate: '実質時給', budgetSplit: '50 / 30 / 20 配分', monthlyPassive: '毎月手取り配当', netTotalReturn: '税引後純利益', effectiveYield: '実質年利回り', finalCapital: '満期時残高', ytMonthly: '推定月間総収益', ytAdsense: '広告収益(月)', ytSponsors: '案件見込み', ytAnnual: '年間予測収益', tkMonthly: '月間再生報酬', tkPerPost: 'PR案件適正単価', tkCpm: 'ブランドCPM', tkAnnual: '年間ポテンシャル', frHourly: '適正請求時給', frDaily: '日額単価 (8h)', frProject: '見積金額 (+20%余裕)', frAnnualGross: '年間売上見込', bmiScore: 'BMI指数', bmiStatus: 'WHO判定', idealWeight: '適正体重範囲', whtr: '腹囲身長比', bmr: '基礎代謝 (BMR)', tdee: '消費カロリー (TDEE)', targetCals: '目標摂取カロリー', macros: 'PFC (P / C / F)', aiFlashLite: 'Gemini 3.5 Flash-Lite', aiFlash: 'Gemini 2.5 Flash', aiGpt4o: 'GPT-4o / Sonnet', aiSelfHost: 'ローカル (Ollama)', profitMargin: '粗利率 (%)', markupPct: '値入率/マークアップ (%)', grossWithVat: '税込価格', pctChange: '増減率 %' },
    insights: {
      compound: { headline: '実効利回り {apy}% — 72の法則により約{dbl}年で資産が2倍になります。', doubleLine: '最終資産の {share}%（{interest}）が複利による運用益です。', interestShareLine: '毎月積立額を15%増やすと最終資産が約 {boost} 上乗せされます。', inflationLine: '年率{inf}%のインフレ考慮後、現在価値ベースの実質購買力は {real} です。' },
      loan: { headline: '総利息は借入元本の {ratio}%（{interest}）に相当します。', burdenLow: '元本に対して無理のない健全な金利負担です。', burdenMid: '標準的な利息負担です。期間短縮で総支払額を大きく減らせます。', burdenHigh: '利息負担が大きめです。頭金増額や繰上返済を検討してください。', extraSaveLine: '毎月+{extraPct}%多く返済すると約 {saved} の利息と {monthsSaved} ヶ月を短縮できます。' },
      currency: { headline: '仲値基準: 1 {from} = {rate} {to}（逆算: 1 {to} = {inv} {from}）。', rateLine: '{spread}% の銀行スプレッドにより仲値比で {loss} {to} が目減りします。', spreadLine: '低コスト海外送金や外貨口座を使うことでこのコストを圧縮できます。', deltaPos: '24時間比: {to} は対USDで +{delta}%。', deltaNeg: '24時間比: {to} は対USDで {delta}%。', deltaFlat: '24時間比: 本日は対USDで横ばいです。' },
      salary: { headline: '実質手取り時給は {hourly}（月収手取り {localMonthly}）です。', budgetLine: '50/30/20配分: 生活費 {needs} · 自由費 {wants} · 貯蓄投資 {save}。', taxFreeLine: '所得税非課税モデルでは額面の {keepPct}% が手元に残ります。', taxedLine: '税金・社会保険料の負担率は額面の {dedPct}% です。', usdLine: 'グローバル換算: 月 {usdMo}（{eurMo}）。' },
      roi: { headline: '税引後で毎月 {monthly} のキャッシュフロー（実質年利 {netYield}%）。', monthlyLine: '{months}ヶ月間の税引後純利益は {profit} です。', taxDragLine: '源泉徴収税により {taxLoss} が差し引かれます。', realBeat: '想定インフレ率（{inf}%）を上回り購買力を維持しています。', realLag: '注意: 実質利回りが高インフレを下回っています。' },
      youtube: { headline: '加重RPMは ${rpm}/1,000回 — 月間見込み総収益は {monthly} です。', rpmHigh: '金融・テック系の高単価ニッチの恩恵を受けています。', rpmMid: '堅実な収益基盤です。月1〜2本のタイアップで倍増が狙えます。', rpmEntry: '再生数重視のジャンルです。アフィリエイト等の併用が有効です。', sponsorLine: '1件あたりのタイアップ適正目安: {sponsorSingle}（現地通貨月間 {localMo}）。' },
      tiktok: { headline: 'エンゲージメント率 {eng}% によりPR1本あたり約 {perPost} が妥当です。', engageStrong: '高い反応率により広告主との単価交渉で有利です。', engageAvg: '複数本パック提案で案件単価を引き上げられます。', dealLine: '月間ポテンシャル: {monthly}（{cur}換算 {localMo}）。' },
      freelance: { headline: '手取り目標 {target}/月 の達成には最低 {hourly}/時（日額 {daily}）が必要です。', utilLine: '年間{vac}週の休暇と{tax}%の経費税金を考慮した請求稼働率は {util}% です。', projectLine: '{hrs}時間案件の見積推奨額（20%予備含）: {proj}（約 {usdProj}）。' },
      bmi: { under: '低体重傾向です。栄養バランスと筋力維持を意識しましょう。', normal: 'WHO基準の標準体重レンジ内です。', over: 'やや過体重傾向です。1日350kcalの緩やかな調整が効果的です。', obese: 'BMIが高めです。専門家への相談と継続的な運動が推奨されます。', rangeLine: '身長に対する健康体重目安: {minW} – {maxW}。', waistGood: '腹囲身長比 ({whtr}) は0.50未満で良好です。', waistWatch: '腹囲身長比 ({whtr}) が0.50超のため内臓脂肪ケアを意識しましょう。', disclaimer: '本数値は一般的な健康目安であり医療診断ではありません。' },
      calories: { headline: '基礎代謝 {bmr} kcal/日 · 維持カロリー {tdee} kcal/日。', deficitLine: '減量目標（{target} kcal/日）で週約0.4〜0.5kgの健康的な減量ペースです。', surplusLine: '増量目標（{target} kcal/日）で脂肪を抑えた筋肥大をサポートします。', maintainLine: '維持目標（{target} kcal/日）で現体重をキープします。', proteinLine: '1日のPFC目安: P {p}g · C {c}g · F {f}g。' },
      ai: { headline: '{reqs}回/日を Gemini 3.5 Flash-Lite で処理すると月額 {lite}（上位モデル比 {gpt}）。', cheapestLine: 'モデル使い分けで最大 {savePct}%（月 {saved}）のコスト削減が可能です。', cacheLine: 'キャッシュ率 {cache}% で月額約 {cacheSave} を追加節約できます。', selfHostLine: '現地通貨換算: {localLite}/月（{cur}）。ローカルLLMならAPI課金ゼロです。' },
      margin: { headline: '粗利額 {profit}（売価ベースの粗利率 {margin}% / 原価マークアップ {markup}%）。', gapLine: 'マークアップ {markup}% と粗利率 {margin}% の違いに注意してください。', vatLine: '税率 {vat}%: 税抜 {net} -> 税込 {gross}（税込からの税抜逆算: {extracted}）。', discountLine: '{disc}% 割引で {discAmt} お得 · {base} -> {newVal} は {chg}% 変動。' },
    },
  },
};
