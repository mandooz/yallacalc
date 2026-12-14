import type { CalcRuntimeStrings } from '@/i18n/calc-ui';
import type { RatesData } from '@/types/content';

export interface CalcOutput {
  kpis: Array<{ label: string; value: string; primary?: boolean }>;
  meter?: { ratioA: number; labelA: string; labelB: string };
  insightHeadline: string;
  insightBullets: string[];
  copyText: string;
}

function fmtNum(val: number, decimals = 2): string {
  if (!Number.isFinite(val)) return '0';
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(val);
}

function fmtMoney(val: number, currency: string): string {
  const zeroDec = currency === 'JPY' || currency === 'KRW';
  const dec = zeroDec ? 0 : Math.abs(val) >= 1000 ? 0 : 2;
  return `${fmtNum(val, dec)} ${currency}`;
}

function fillTpl(tpl: string, vars: Record<string, string | number>): string {
  let out = tpl;
  for (const [k, v] of Object.entries(vars)) {
    out = out.replaceAll(`{${k}}`, String(v));
  }
  return out;
}

function num(inputs: Record<string, string | number>, key: string, fallback = 0): number {
  const n = Number(inputs[key]);
  return Number.isFinite(n) ? n : fallback;
}

function str(inputs: Record<string, string | number>, key: string, fallback = ''): string {
  const v = inputs[key];
  return v !== undefined && v !== null ? String(v) : fallback;
}

function fxConvert(amount: number, from: string, to: string, rates: Record<string, number>): number {
  const f = rates[from] || 1;
  const t = rates[to] || 1;
  return (amount / f) * t;
}

export function computeCalculator(
  slug: string,
  inputs: Record<string, string | number>,
  ratesData: RatesData,
  rt: CalcRuntimeStrings
): CalcOutput {
  const rates = ratesData.rates;

  switch (slug) {
    case 'compound-interest': {
      const cur = str(inputs, 'currency', 'USD');
      const p = Math.max(0, num(inputs, 'principal', 10000));
      const pmt = Math.max(0, num(inputs, 'monthlyAdd', 500));
      const rPct = Math.max(0, num(inputs, 'annualRate', 10));
      const yrs = Math.max(1, Math.min(60, num(inputs, 'durationYears', 10)));
      const freq = Math.max(1, num(inputs, 'compounding', 12));
      const inf = Math.max(0, num(inputs, 'inflation', 3));

      const r = rPct / 100;
      const apy = (Math.pow(1 + r / freq, freq) - 1) * 100;
      const effMonthlyRate = Math.pow(1 + r / freq, freq / 12) - 1;
      const months = Math.round(yrs * 12);

      let bal = p;
      let balBoost = p;
      for (let m = 0; m < months; m++) {
        bal = bal * (1 + effMonthlyRate) + pmt;
        balBoost = balBoost * (1 + effMonthlyRate) + pmt * 1.15;
      }

      const contributed = p + pmt * months;
      const earned = Math.max(0, bal - contributed);
      const realVal = bal / Math.pow(1 + inf / 100, yrs);
      const dblYears = rPct > 0 ? 72 / rPct : 99;
      const sharePct = bal > 0 ? (earned / bal) * 100 : 0;

      const kpis = [
        { label: rt.kpis.futureBalance, value: fmtMoney(bal, cur), primary: true },
        { label: rt.kpis.totalContributed, value: fmtMoney(contributed, cur) },
        { label: rt.kpis.totalInterest, value: fmtMoney(earned, cur) },
        { label: rt.kpis.realPower, value: fmtMoney(realVal, cur) },
      ];

      const ins = rt.insights.compound;
      const headline = fillTpl(ins.headline, { apy: fmtNum(apy, 2), dbl: fmtNum(dblYears, 1) });
      const bullets = [
        fillTpl(ins.doubleLine, { share: fmtNum(sharePct, 1), interest: fmtMoney(earned, cur) }),
        fillTpl(ins.interestShareLine, { boost: fmtMoney(Math.max(0, balBoost - bal), cur) }),
        fillTpl(ins.inflationLine, { inf: fmtNum(inf, 1), real: fmtMoney(realVal, cur) }),
      ];

      return {
        kpis,
        meter: {
          ratioA: Math.max(5, Math.min(95, 100 - sharePct)),
          labelA: `${rt.kpis.totalContributed}: ${fmtNum(100 - sharePct, 0)}%`,
          labelB: `${rt.kpis.totalInterest}: ${fmtNum(sharePct, 0)}%`,
        },
        insightHeadline: headline,
        insightBullets: bullets,
        copyText: `${rt.common.actionCopyPrefix}: ${kpis.map((k) => `${k.label}: ${k.value}`).join(' | ')}`,
      };
    }

    case 'loan-mortgage': {
      const cur = str(inputs, 'currency', 'USD');
      const totalVal = Math.max(100, num(inputs, 'loanPrice', 250000));
      const downPct = Math.max(0, Math.min(90, num(inputs, 'downPayment', 20)));
      const rPct = Math.max(0, num(inputs, 'annualRate', 6.5));
      const months = Math.max(1, Math.min(480, Math.round(num(inputs, 'loanTermMonths', 180))));
      const extraPct = Math.max(0, Math.min(100, num(inputs, 'extraPaymentPct', 10)));

      const principal = totalVal * (1 - downPct / 100);
      const mr = rPct / 100 / 12;
      const emi =
        mr > 0
          ? (principal * mr * Math.pow(1 + mr, months)) / (Math.pow(1 + mr, months) - 1)
          : principal / months;

      const totalPaid = emi * months;
      const totalInterest = Math.max(0, totalPaid - principal);
      const ratioPct = principal > 0 ? (totalInterest / principal) * 100 : 0;

      // Simulate extra monthly payment savings
      let rem = principal;
      let extraTotalInterest = 0;
      let actualMonths = 0;
      const extraEmi = emi * (1 + extraPct / 100);
      while (rem > 0.01 && actualMonths < months) {
        const mInt = rem * mr;
        const pay = Math.min(rem + mInt, extraEmi);
        extraTotalInterest += mInt;
        rem = rem + mInt - pay;
        actualMonths++;
      }
      const interestSaved = Math.max(0, totalInterest - extraTotalInterest);
      const monthsSaved = Math.max(0, months - actualMonths);

      const kpis = [
        { label: rt.kpis.monthlyEmi, value: fmtMoney(emi, cur), primary: true },
        { label: rt.kpis.totalPayable, value: fmtMoney(totalPaid, cur) },
        { label: rt.kpis.interestCost, value: fmtMoney(totalInterest, cur) },
        { label: rt.kpis.interestRatio, value: `${fmtNum(ratioPct, 1)}%` },
      ];

      const ins = rt.insights.loan;
      const burden = ratioPct < 35 ? ins.burdenLow : ratioPct < 70 ? ins.burdenMid : ins.burdenHigh;
      const principalPct = totalPaid > 0 ? (principal / totalPaid) * 100 : 100;

      return {
        kpis,
        meter: {
          ratioA: Math.max(10, Math.min(95, principalPct)),
          labelA: `${fmtNum(principalPct, 0)}% Principal`,
          labelB: `${fmtNum(100 - principalPct, 0)}% Interest`,
        },
        insightHeadline: fillTpl(ins.headline, { ratio: fmtNum(ratioPct, 1), interest: fmtMoney(totalInterest, cur) }),
        insightBullets: [
          burden,
          fillTpl(ins.extraSaveLine, {
            extraPct: fmtNum(extraPct, 0),
            saved: fmtMoney(interestSaved, cur),
            monthsSaved,
          }),
        ],
        copyText: `${rt.common.actionCopyPrefix}: ${kpis.map((k) => `${k.label}: ${k.value}`).join(' | ')}`,
      };
    }

    case 'currency-converter': {
      const amount = Math.max(0, num(inputs, 'amount', 1000));
      const from = str(inputs, 'fromCurrency', 'USD');
      const to = str(inputs, 'toCurrency', 'EGP');
      const spreadPct = Math.max(0, Math.min(15, num(inputs, 'bankSpreadPct', 2.5)));

      const midResult = fxConvert(amount, from, to, rates);
      const unitRate = fxConvert(1, from, to, rates);
      const inverseRate = unitRate > 0 ? 1 / unitRate : 0;
      const spreadLoss = midResult * (spreadPct / 100);
      const netReceived = Math.max(0, midResult - spreadLoss);
      const delta = ratesData.deltas?.[to] ?? 0;

      const kpis = [
        { label: rt.kpis.convertedNet, value: fmtMoney(netReceived, to), primary: true },
        { label: rt.kpis.interbankExact, value: fmtMoney(midResult, to) },
        { label: rt.kpis.spreadFee, value: fmtMoney(spreadLoss, to) },
        { label: rt.kpis.inverseRate, value: `1 ${to} = ${fmtNum(inverseRate, 4)} ${from}` },
      ];

      const ins = rt.insights.currency;
      const deltaLine =
        delta > 0.01
          ? fillTpl(ins.deltaPos, { to, delta: fmtNum(delta, 2) })
          : delta < -0.01
            ? fillTpl(ins.deltaNeg, { to, delta: fmtNum(delta, 2) })
            : ins.deltaFlat;

      return {
        kpis,
        insightHeadline: fillTpl(ins.headline, {
          from,
          to,
          rate: fmtNum(unitRate, 4),
          inv: fmtNum(inverseRate, 4),
        }),
        insightBullets: [
          fillTpl(ins.rateLine, { spread: fmtNum(spreadPct, 1), loss: fmtNum(spreadLoss, 2), to }),
          ins.spreadLine,
          deltaLine,
        ],
        copyText: `${rt.common.actionCopyPrefix}: ${fmtMoney(amount, from)} = ${fmtMoney(netReceived, to)} (Mid: ${fmtMoney(midResult, to)})`,
      };
    }

    case 'salary-tax': {
      const cur = str(inputs, 'currency', 'SAR');
      const grossMo = Math.max(0, num(inputs, 'grossMonthlySalary', 15000));
      const taxPct = Math.max(0, Math.min(60, num(inputs, 'taxPct', 0)));
      const socialPct = Math.max(0, Math.min(35, num(inputs, 'socialPct', 9.75)));
      const allowance = Math.max(0, num(inputs, 'monthlyAllowance', 2500));
      const weeklyHrs = Math.max(1, Math.min(84, num(inputs, 'weeklyHours', 40)));

      const ded = grossMo * ((taxPct + socialPct) / 100);
      const totalGross = grossMo + allowance;
      const netMo = Math.max(0, totalGross - ded);
      const netYr = netMo * 12;
      const hourly = netYr / (52 * weeklyHrs);
      const dedPct = totalGross > 0 ? (ded / totalGross) * 100 : 0;
      const keepPct = 100 - dedPct;

      const usdMo = fxConvert(netMo, cur, 'USD', rates);
      const eurMo = fxConvert(netMo, cur, 'EUR', rates);

      const kpis = [
        { label: rt.kpis.netMonthly, value: fmtMoney(netMo, cur), primary: true },
        { label: rt.kpis.netAnnual, value: fmtMoney(netYr, cur) },
        { label: rt.kpis.hourlyRate, value: fmtMoney(hourly, cur) },
        { label: rt.common.usdEquivalent, value: `${fmtMoney(usdMo, 'USD')} / mo` },
      ];

      const ins = rt.insights.salary;
      return {
        kpis,
        meter: {
          ratioA: Math.max(20, Math.min(100, keepPct)),
          labelA: `${rt.common.net}: ${fmtNum(keepPct, 1)}%`,
          labelB: `${fmtNum(dedPct, 1)}%`,
        },
        insightHeadline: fillTpl(ins.headline, {
          hourly: fmtMoney(hourly, cur),
          localMonthly: fmtMoney(netMo, cur),
        }),
        insightBullets: [
          fillTpl(ins.budgetLine, {
            needs: fmtMoney(netMo * 0.5, cur),
            wants: fmtMoney(netMo * 0.3, cur),
            save: fmtMoney(netMo * 0.2, cur),
          }),
          taxPct === 0
            ? fillTpl(ins.taxFreeLine, { keepPct: fmtNum(keepPct, 1) })
            : fillTpl(ins.taxedLine, { dedPct: fmtNum(dedPct, 1) }),
          fillTpl(ins.usdLine, { usdMo: fmtMoney(usdMo, 'USD'), eurMo: fmtMoney(eurMo, 'EUR') }),
        ],
        copyText: `${rt.common.actionCopyPrefix}: ${kpis.map((k) => `${k.label}: ${k.value}`).join(' | ')}`,
      };
    }

    case 'roi-savings': {
      const cur = str(inputs, 'currency', 'EGP');
      const cap = Math.max(0, num(inputs, 'depositAmount', 200000));
      const grossYield = Math.max(0, num(inputs, 'grossYieldPct', 22));
      const whtPct = Math.max(0, Math.min(50, num(inputs, 'withholdingTaxPct', 0)));
      const months = Math.max(1, Math.min(360, Math.round(num(inputs, 'durationMonths', 36))));
      const reinvest = str(inputs, 'reinvestToggle', 'no') === 'yes';

      const netYieldPct = grossYield * (1 - whtPct / 100);
      const monthlyRate = netYieldPct / 100 / 12;

      let finalBal = cap;
      let netProfit = 0;
      let monthlyPassive = cap * monthlyRate;

      if (reinvest) {
        finalBal = cap * Math.pow(1 + monthlyRate, months);
        netProfit = finalBal - cap;
        monthlyPassive = netProfit / months;
      } else {
        netProfit = monthlyPassive * months;
        finalBal = cap + netProfit;
      }

      const grossProfit = reinvest
        ? cap * Math.pow(1 + grossYield / 100 / 12, months) - cap
        : cap * (grossYield / 100 / 12) * months;
      const taxLoss = Math.max(0, grossProfit - netProfit);

      const infRef = cur === 'EGP' ? 18 : cur === 'BRL' ? 4.8 : cur === 'INR' ? 5.2 : 3.0;

      const kpis = [
        { label: rt.kpis.monthlyPassive, value: fmtMoney(monthlyPassive, cur), primary: true },
        { label: rt.kpis.netTotalReturn, value: fmtMoney(netProfit, cur) },
        { label: rt.kpis.effectiveYield, value: `${fmtNum(netYieldPct, 2)}%` },
        { label: rt.kpis.finalCapital, value: fmtMoney(finalBal, cur) },
      ];

      const ins = rt.insights.roi;
      return {
        kpis,
        insightHeadline: fillTpl(ins.headline, {
          monthly: fmtMoney(monthlyPassive, cur),
          netYield: fmtNum(netYieldPct, 2),
        }),
        insightBullets: [
          fillTpl(ins.monthlyLine, { months, profit: fmtMoney(netProfit, cur) }),
          fillTpl(ins.taxDragLine, { taxLoss: fmtMoney(taxLoss, cur) }),
          netYieldPct >= infRef ? fillTpl(ins.realBeat, { inf: fmtNum(infRef, 1) }) : ins.realLag,
        ],
        copyText: `${rt.common.actionCopyPrefix}: ${kpis.map((k) => `${k.label}: ${k.value}`).join(' | ')}`,
      };
    }

    case 'youtube-revenue': {
      const cur = str(inputs, 'currency', 'USD');
      const dailyViews = Math.max(0, num(inputs, 'dailyViews', 15000));
      const baseRpm = Math.max(0.1, num(inputs, 'nicheRpm', 11.0));
      const shortsPct = Math.max(0, Math.min(100, num(inputs, 'shortsSharePct', 20)));
      const sponsorsCount = Math.max(0, Math.min(30, num(inputs, 'monthlySponsors', 1)));

      const monthlyViews = dailyViews * 30;
      const shortsRpm = 0.09;
      const blendedRpm = baseRpm * (1 - shortsPct / 100) + shortsRpm * (shortsPct / 100);
      const adsenseUsd = (monthlyViews / 1000) * blendedRpm;
      const estViewsPerVideo = monthlyViews / 10;
      const singleSponsorUsd = Math.max(100, Math.round((estViewsPerVideo / 1000) * Math.max(12, baseRpm * 2) / 10) * 10);
      const sponsorUsd = sponsorsCount * singleSponsorUsd;
      const totalUsd = adsenseUsd + sponsorUsd;
      const localMo = fxConvert(totalUsd, 'USD', cur, rates);

      const kpis = [
        { label: rt.kpis.ytMonthly, value: fmtMoney(totalUsd, 'USD'), primary: true },
        { label: rt.kpis.ytAdsense, value: fmtMoney(adsenseUsd, 'USD') },
        { label: rt.kpis.ytSponsors, value: fmtMoney(sponsorUsd, 'USD') },
        { label: rt.common.localEquivalent, value: `${fmtMoney(localMo, cur)} / mo` },
      ];

      const ins = rt.insights.youtube;
      const tierLine = baseRpm >= 10 ? ins.rpmHigh : baseRpm >= 5 ? ins.rpmMid : ins.rpmEntry;

      return {
        kpis,
        insightHeadline: fillTpl(ins.headline, {
          rpm: fmtNum(blendedRpm, 2),
          monthly: fmtMoney(totalUsd, 'USD'),
        }),
        insightBullets: [
          tierLine,
          fillTpl(ins.sponsorLine, {
            sponsorSingle: fmtMoney(singleSponsorUsd, 'USD'),
            localMo: fmtMoney(localMo, cur),
          }),
        ],
        copyText: `${rt.common.actionCopyPrefix}: ${kpis.map((k) => `${k.label}: ${k.value}`).join(' | ')}`,
      };
    }

    case 'tiktok-creator': {
      const cur = str(inputs, 'currency', 'USD');
      const avgViews = Math.max(0, num(inputs, 'avgVideoViews', 35000));
      const followers = Math.max(0, num(inputs, 'followersCount', 80000));
      const eng = Math.max(0.2, Math.min(30, num(inputs, 'engagementPct', 5.2)));
      const posts = Math.max(0, Math.min(30, num(inputs, 'postsPerMonth', 2)));

      const monthlyRewardsUsd = ((avgViews * 12 * 0.35) / 1000) * 0.45;
      const brandCpm = 12 + eng * 2.4 + Math.min(8, followers / 100000);
      const perPostUsd = Math.max(50, (avgViews / 1000) * brandCpm);
      const totalMonthlyUsd = monthlyRewardsUsd + posts * perPostUsd;
      const localMo = fxConvert(totalMonthlyUsd, 'USD', cur, rates);

      const kpis = [
        { label: rt.kpis.tkPerPost, value: fmtMoney(perPostUsd, 'USD'), primary: true },
        { label: rt.kpis.tkMonthly, value: fmtMoney(monthlyRewardsUsd, 'USD') },
        { label: rt.kpis.tkCpm, value: `${fmtMoney(brandCpm, 'USD')} / 1k` },
        { label: rt.common.localEquivalent, value: `${fmtMoney(localMo, cur)} / mo` },
      ];

      const ins = rt.insights.tiktok;
      return {
        kpis,
        insightHeadline: fillTpl(ins.headline, {
          eng: fmtNum(eng, 1),
          perPost: fmtMoney(perPostUsd, 'USD'),
        }),
        insightBullets: [
          eng >= 4.5 ? ins.engageStrong : ins.engageAvg,
          fillTpl(ins.dealLine, {
            monthly: fmtMoney(totalMonthlyUsd, 'USD'),
            localMo: fmtMoney(localMo, cur),
            cur,
          }),
        ],
        copyText: `${rt.common.actionCopyPrefix}: ${kpis.map((k) => `${k.label}: ${k.value}`).join(' | ')}`,
      };
    }

    case 'freelance-rate': {
      const cur = str(inputs, 'currency', 'USD');
      const targetNet = Math.max(100, num(inputs, 'targetMonthlyNet', 4000));
      const billHrs = Math.max(5, Math.min(60, num(inputs, 'billableHoursWeek', 28)));
      const vacWks = Math.max(0, Math.min(20, num(inputs, 'vacationWeeks', 3)));
      const expTax = Math.max(0, Math.min(65, num(inputs, 'expensesTaxPct', 22)));
      const projHrs = Math.max(1, num(inputs, 'projectHours', 40));

      const annualNet = targetNet * 12;
      const annualGross = annualNet / Math.max(0.25, 1 - expTax / 100);
      const billableHoursYr = Math.max(100, (52 - vacWks) * billHrs);
      const hourly = annualGross / billableHoursYr;
      const daily = hourly * 8;
      const projectQuote = hourly * projHrs * 1.2;
      const usdProject = fxConvert(projectQuote, cur, 'USD', rates);
      const utilPct = ((billHrs * (52 - vacWks)) / (40 * 52)) * 100;

      const kpis = [
        { label: rt.kpis.frHourly, value: fmtMoney(hourly, cur), primary: true },
        { label: rt.kpis.frDaily, value: fmtMoney(daily, cur) },
        { label: rt.kpis.frProject, value: fmtMoney(projectQuote, cur) },
        { label: rt.kpis.frAnnualGross, value: fmtMoney(annualGross, cur) },
      ];

      const ins = rt.insights.freelance;
      return {
        kpis,
        insightHeadline: fillTpl(ins.headline, {
          hourly: fmtMoney(hourly, cur),
          daily: fmtMoney(daily, cur),
          target: fmtMoney(targetNet, cur),
        }),
        insightBullets: [
          fillTpl(ins.utilLine, { vac: vacWks, tax: fmtNum(expTax, 0), util: fmtNum(utilPct, 0) }),
          fillTpl(ins.projectLine, {
            hrs: projHrs,
            proj: fmtMoney(projectQuote, cur),
            usdProj: fmtMoney(usdProject, 'USD'),
          }),
        ],
        copyText: `${rt.common.actionCopyPrefix}: ${kpis.map((k) => `${k.label}: ${k.value}`).join(' | ')}`,
      };
    }

    case 'bmi-body': {
      const unit = str(inputs, 'unitSystem', 'metric');
      let h = Math.max(50, num(inputs, 'heightVal', 175));
      let w = Math.max(20, num(inputs, 'weightVal', 75));
      let waist = Math.max(40, num(inputs, 'waistVal', 84));

      if (unit === 'imperial') {
        h = h * 2.54;
        w = w * 0.45359237;
        waist = waist * 2.54;
      }

      const m = h / 100;
      const bmi = w / (m * m);
      const minW = 18.5 * m * m;
      const maxW = 24.9 * m * m;
      const whtr = waist / h;

      const ins = rt.insights.bmi;
      let statusMsg = ins.normal;
      let statusCode = 'Normal';
      if (bmi < 18.5) {
        statusMsg = ins.under;
        statusCode = 'Underweight';
      } else if (bmi < 25) {
        statusMsg = ins.normal;
        statusCode = 'Normal';
      } else if (bmi < 30) {
        statusMsg = ins.over;
        statusCode = 'Overweight';
      } else {
        statusMsg = ins.obese;
        statusCode = 'Obese';
      }

      const unitOut = unit === 'imperial' ? 'lb' : 'kg';
      const dispMin = unit === 'imperial' ? minW / 0.45359237 : minW;
      const dispMax = unit === 'imperial' ? maxW / 0.45359237 : maxW;

      const kpis = [
        { label: rt.kpis.bmiScore, value: fmtNum(bmi, 1), primary: true },
        { label: rt.kpis.bmiStatus, value: statusCode },
        { label: rt.kpis.idealWeight, value: `${fmtNum(dispMin, 1)} – ${fmtNum(dispMax, 1)} ${unitOut}` },
        { label: rt.kpis.whtr, value: fmtNum(whtr, 2) },
      ];

      return {
        kpis,
        insightHeadline: statusMsg,
        insightBullets: [
          fillTpl(ins.rangeLine, {
            minW: `${fmtNum(dispMin, 1)} ${unitOut}`,
            maxW: `${fmtNum(dispMax, 1)} ${unitOut}`,
          }),
          whtr <= 0.5
            ? fillTpl(ins.waistGood, { whtr: fmtNum(whtr, 2) })
            : fillTpl(ins.waistWatch, { whtr: fmtNum(whtr, 2) }),
          ins.disclaimer,
        ],
        copyText: `${rt.common.actionCopyPrefix}: ${kpis.map((k) => `${k.label}: ${k.value}`).join(' | ')}`,
      };
    }

    case 'calories-tdee': {
      const age = Math.max(14, Math.min(95, num(inputs, 'ageVal', 30)));
      const gender = str(inputs, 'genderVal', 'male');
      const h = Math.max(120, Math.min(230, num(inputs, 'heightVal', 175)));
      const w = Math.max(35, Math.min(250, num(inputs, 'weightVal', 75)));
      const act = Math.max(1.2, Math.min(2.0, num(inputs, 'activityLevel', 1.55)));
      const goal = str(inputs, 'fitnessGoal', 'cut');

      const bmr = 10 * w + 6.25 * h - 5 * age + (gender === 'male' ? 5 : -161);
      const tdee = bmr * act;
      const target = goal === 'cut' ? Math.max(1200, tdee - 450) : goal === 'bulk' ? tdee + 300 : tdee;

      const proteinG = Math.round(w * 1.8);
      const fatG = Math.round((target * 0.25) / 9);
      const carbsG = Math.max(30, Math.round((target - proteinG * 4 - fatG * 9) / 4));

      const kpis = [
        { label: rt.kpis.targetCals, value: `${fmtNum(target, 0)} kcal`, primary: true },
        { label: rt.kpis.tdee, value: `${fmtNum(tdee, 0)} kcal` },
        { label: rt.kpis.bmr, value: `${fmtNum(bmr, 0)} kcal` },
        { label: rt.kpis.macros, value: `${proteinG}g / ${carbsG}g / ${fatG}g` },
      ];

      const ins = rt.insights.calories;
      const goalLine =
        goal === 'cut'
          ? fillTpl(ins.deficitLine, { target: fmtNum(target, 0) })
          : goal === 'bulk'
            ? fillTpl(ins.surplusLine, { target: fmtNum(target, 0) })
            : fillTpl(ins.maintainLine, { target: fmtNum(target, 0) });

      return {
        kpis,
        insightHeadline: fillTpl(ins.headline, { bmr: fmtNum(bmr, 0), tdee: fmtNum(tdee, 0) }),
        insightBullets: [
          goalLine,
          fillTpl(ins.proteinLine, { p: proteinG, c: carbsG, f: fatG }),
        ],
        copyText: `${rt.common.actionCopyPrefix}: ${kpis.map((k) => `${k.label}: ${k.value}`).join(' | ')}`,
      };
    }

    case 'ai-token-cost': {
      const cur = str(inputs, 'currency', 'USD');
      const inTok = Math.max(10, num(inputs, 'inputTokensReq', 1500));
      const outTok = Math.max(10, num(inputs, 'outputTokensReq', 450));
      const dailyReqs = Math.max(1, num(inputs, 'dailyRequests', 5000));
      const cachePct = Math.max(0, Math.min(95, num(inputs, 'cacheHitPct', 40)));

      const monthlyReqs = dailyReqs * 30;
      const mInNoCache = (monthlyReqs * inTok) / 1_000_000;
      const mInEff = mInNoCache * (1 - 0.75 * (cachePct / 100));
      const mOut = (monthlyReqs * outTok) / 1_000_000;

      const liteUsd = mInEff * 0.075 + mOut * 0.30;
      const flashUsd = mInEff * 0.15 + mOut * 0.60;
      const gptUsd = mInEff * 2.50 + mOut * 10.00;
      const liteNoCache = mInNoCache * 0.075 + mOut * 0.30;
      const cacheSavedUsd = Math.max(0, liteNoCache - liteUsd);
      const savedVsGpt = Math.max(0, gptUsd - liteUsd);
      const savePct = gptUsd > 0 ? (savedVsGpt / gptUsd) * 100 : 0;
      const localLite = fxConvert(liteUsd, 'USD', cur, rates);

      const kpis = [
        { label: rt.kpis.aiFlashLite, value: fmtMoney(liteUsd, 'USD'), primary: true },
        { label: rt.kpis.aiFlash, value: fmtMoney(flashUsd, 'USD') },
        { label: rt.kpis.aiGpt4o, value: fmtMoney(gptUsd, 'USD') },
        { label: rt.kpis.aiSelfHost, value: '$0.00 API' },
      ];

      const ins = rt.insights.ai;
      return {
        kpis,
        insightHeadline: fillTpl(ins.headline, {
          reqs: fmtNum(dailyReqs, 0),
          lite: fmtMoney(liteUsd, 'USD'),
          gpt: fmtMoney(gptUsd, 'USD'),
        }),
        insightBullets: [
          fillTpl(ins.cheapestLine, { savePct: fmtNum(savePct, 1), saved: fmtMoney(savedVsGpt, 'USD') }),
          fillTpl(ins.cacheLine, { cache: fmtNum(cachePct, 0), cacheSave: fmtMoney(cacheSavedUsd, 'USD') }),
          fillTpl(ins.selfHostLine, { localLite: fmtMoney(localLite, cur), cur }),
        ],
        copyText: `${rt.common.actionCopyPrefix}: ${kpis.map((k) => `${k.label}: ${k.value}`).join(' | ')}`,
      };
    }

    default: {
      // percentage-margin
      const cur = str(inputs, 'currency', 'SAR');
      const cost = Math.max(0, num(inputs, 'costPrice', 60));
      const sell = Math.max(0.01, num(inputs, 'sellPrice', 100));
      const vat = Math.max(0, Math.min(50, num(inputs, 'vatPct', 15)));
      const disc = Math.max(0, Math.min(99, num(inputs, 'discountPct', 20)));
      const baseV = num(inputs, 'baseValue', 120);
      const newV = num(inputs, 'newValue', 150);

      const profit = sell - cost;
      const margin = (profit / sell) * 100;
      const markup = cost > 0 ? (profit / cost) * 100 : 0;
      const grossVat = sell * (1 + vat / 100);
      const extracted = sell / (1 + vat / 100);
      const discAmt = sell * (disc / 100);
      const chg = baseV !== 0 ? ((newV - baseV) / Math.abs(baseV)) * 100 : 0;

      const kpis = [
        { label: rt.kpis.profitMargin, value: `${fmtNum(margin, 2)}%`, primary: true },
        { label: rt.kpis.markupPct, value: `${fmtNum(markup, 2)}%` },
        { label: rt.kpis.grossWithVat, value: fmtMoney(grossVat, cur) },
        { label: rt.kpis.pctChange, value: `${chg >= 0 ? '+' : ''}${fmtNum(chg, 2)}%` },
      ];

      const ins = rt.insights.margin;
      return {
        kpis,
        insightHeadline: fillTpl(ins.headline, {
          profit: fmtMoney(profit, cur),
          margin: fmtNum(margin, 1),
          markup: fmtNum(markup, 1),
        }),
        insightBullets: [
          fillTpl(ins.gapLine, { markup: fmtNum(markup, 1), margin: fmtNum(margin, 1) }),
          fillTpl(ins.vatLine, {
            vat: fmtNum(vat, 0),
            net: fmtMoney(sell, cur),
            gross: fmtMoney(grossVat, cur),
            extracted: fmtMoney(extracted, cur),
          }),
          fillTpl(ins.discountLine, {
            disc: fmtNum(disc, 0),
            discAmt: fmtMoney(discAmt, cur),
            base: fmtNum(baseV, 0),
            newVal: fmtNum(newV, 0),
            chg: fmtNum(chg, 1),
          }),
        ],
        copyText: `${rt.common.actionCopyPrefix}: ${kpis.map((k) => `${k.label}: ${k.value}`).join(' | ')}`,
      };
    }
  }
}
