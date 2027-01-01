import type { StatutoryRates } from '../data/statutoryRegistry';

/**
 * 급여 계산기 공용 계산 로직 (4대 보험 + 근로소득세·지방소득세)
 *
 * SalaryCalculatorPage와 guides.ts(연봉별 실수령액 비교표)가 같은 함수를 쓰도록 분리했다.
 *
 * [근로소득세 — 국세청 근로소득 간이세액표(소득세법 시행령 별표 2, 2026. 2. 27. 개정, 2026. 3. 1. 시행)]
 * 간이세액표의 표 세액은 근로소득공제, 기본공제, 연금보험료공제,
 * 특별소득공제·특별세액공제 중 일부(별표 2 제1호의 가족 수별 계산식), 근로소득세액공제,
 * 기본세율(6%~45%)을 반영해 산출한다. 월급여 구간은 1,500천원 미만 5천원,
 * 3,000천원 미만 10천원, 10,000천원 미만 20천원 폭이며, 표는 각 구간의 중간값 × 12개월을
 * 연간 총급여액으로 삼아 계산한다. 10,000천원을 넘으면 표 마지막 줄 대신 별표 2 제6호 표 끝의
 * 초과 계산식을 적용한다.
 *
 * 표 세액을 그대로 재현하기 위해 표 산출에 쓰인 간이 상수를 그대로 따른다.
 * - 연금보험료공제: 월급여 × 4.5% (기준소득월액 4,490,000원 상당액에서 막힘 — 표 작성 기준 상수)
 * - 근로소득세액공제: 산출세액 50만원 이하 55%, 초과분 30% + 275,000원,
 *   한도 660,000원(총급여 5,500만 이하) / 630,000원(5,500만 초과 7,000만 이하) / 500,000원(7,000만 초과)
 *   (연말정산 확정세액용 소득세법 제59조의 130만원·74/66/50/20만원과는 다른 표 작성용 간이치다.
 *    이 상수들을 쓰면 별표 2의 2026년 표 값(45개 셀 검증)을 원 단위까지 그대로 재현한다.)
 * - 자녀세액공제(별표 2 제3호): 8세 이상 20세 이하 자녀 1명 20,830원, 2명 45,830원,
 *   3명 이상 45,830원 + 2명 초과 1명당 33,330원 (표 세액에서 월 단위로 차감, 음수면 0원)
 * - 지방소득세: 소득세 × 10% (10원 미만 절사)
 *
 * 2026-12-29 정부의 소득세 과표구간 상향(1,400만→1,500만, 5,000만→5,300만)·식대 비과세 25만원
 * 발표안은 아직 소득세법 개정안 통과 전이므로 현행 법령(과표 1,400만/5,000만/8,800만/1.5억/3억/5억/10억,
 * 비과세 식대 월 20만원) 기준을 그대로 사용한다.
 */

/** 10원 미만 절사 */
const floor10 = (value: number): number => Math.floor(value / 10) * 10;

/** 근로소득 간이세액표가 시작되는 월급여액 (770,000원 미만은 세액 없음) */
const TABLE_MIN_MONTHLY = 770_000;
/** 간이세액표 표가 끝나는 월급여액 (이 금액 초과분은 별표 2 제6호 초과 계산식 적용) */
const TABLE_MAX_MONTHLY = 10_000_000;

/** 월급여액 10,000천원(1,000만원)인 경우의 공제대상가족 수 1~11명 세액 (별표 2 제6호, 단위 원) */
const TOP_ROW_TAX = [
  1_507_400, 1_431_570, 1_200_840, 1_170_840, 1_140_840, 1_110_840, 1_080_840, 1_050_840, 1_020_840,
  990_840, 960_840,
];

/** 근로소득공제 (소득세법 제47조) — 연간 총급여액 기준, 한도 2,000만 원 */
export function calcEarnedIncomeDeduction(annualGross: number): number {
  if (annualGross <= 5_000_000) return annualGross * 0.7;
  if (annualGross <= 15_000_000) return 3_500_000 + (annualGross - 5_000_000) * 0.4;
  if (annualGross <= 45_000_000) return 7_500_000 + (annualGross - 15_000_000) * 0.15;
  if (annualGross <= 100_000_000) return 12_000_000 + (annualGross - 45_000_000) * 0.05;
  return Math.min(20_000_000, 14_750_000 + (annualGross - 100_000_000) * 0.02);
}

/**
 * 별표 2 제1호 "특별소득공제 및 특별세액공제 중 일부" — 공제대상가족 수별 계산식
 * (간이세액표가 보험료·주택자금 등 특별소득공제와 표준세액공제를 대신해 소득에서 빼는 금액)
 */
export function calcSimplifiedSpecialDeduction(annualGross: number, familyCount: number): number {
  const isSingle = familyCount === 1;
  const isCouple = familyCount === 2;
  const base = isSingle ? 3_100_000 : isCouple ? 3_600_000 : 5_000_000;
  const rate = isSingle || isCouple ? 0.04 : 0.07;

  let amount: number;
  if (annualGross <= 30_000_000) {
    amount = base + annualGross * rate;
  } else if (annualGross <= 45_000_000) {
    amount = base + annualGross * rate - (annualGross - 30_000_000) * 0.05;
  } else if (annualGross <= 70_000_000) {
    amount = base + annualGross * (isSingle ? 0.015 : isCouple ? 0.02 : 0.05);
  } else {
    amount = base + annualGross * (isSingle ? 0.005 : isCouple ? 0.01 : 0.03);
  }

  // 공제대상가족이 3명 이상이면 총급여 4,000만원 초과분의 4%를 모든 구간에서 더한다
  if (!isSingle && !isCouple && annualGross > 40_000_000) {
    amount += (annualGross - 40_000_000) * 0.04;
  }
  return amount;
}

/** 기본세율(소득세법 제55조, 6%~45% 누진세율) 산출세액 — 10원 미만 절사 */
export function calcBasicIncomeTax(taxBase: number): number {
  if (taxBase <= 0) return 0;
  let tax: number;
  if (taxBase <= 14_000_000) tax = taxBase * 0.06;
  else if (taxBase <= 50_000_000) tax = 840_000 + (taxBase - 14_000_000) * 0.15;
  else if (taxBase <= 88_000_000) tax = 6_240_000 + (taxBase - 50_000_000) * 0.24;
  else if (taxBase <= 150_000_000) tax = 15_360_000 + (taxBase - 88_000_000) * 0.35;
  else if (taxBase <= 300_000_000) tax = 37_060_000 + (taxBase - 150_000_000) * 0.38;
  else if (taxBase <= 500_000_000) tax = 94_060_000 + (taxBase - 300_000_000) * 0.4;
  else if (taxBase <= 1_000_000_000) tax = 174_060_000 + (taxBase - 500_000_000) * 0.42;
  else tax = 384_060_000 + (taxBase - 1_000_000_000) * 0.45;
  return floor10(tax);
}

/** 간이세액표 산출에 쓰인 근로소득세액공제 (위 주석의 표 작성용 간이 상수) */
function calcTableEarnedIncomeCredit(calculatedTax: number, annualGross: number): number {
  const formula =
    calculatedTax <= 500_000 ? calculatedTax * 0.55 : 275_000 + (calculatedTax - 500_000) * 0.3;
  const cap = annualGross <= 55_000_000 ? 660_000 : annualGross <= 70_000_000 ? 630_000 : 500_000;
  return floor10(Math.min(formula, cap));
}

/** 월급여액 구간의 폭 — 1,500천원 미만 5천원, 3,000천원 미만 10천원, 그 이상 20천원 */
function monthlyBracketWidth(monthlyTaxable: number): number {
  if (monthlyTaxable < 1_500_000) return 5_000;
  if (monthlyTaxable < 3_000_000) return 10_000;
  return 20_000;
}

/** 표의 10,000천원 줄 세액 (공제대상가족 11명 초과는 별표 2 제4호를 따라 외삽) */
function topRowTaxForFamily(familyCount: number): number {
  const family = Math.max(1, Math.floor(familyCount));
  if (family <= 11) return TOP_ROW_TAX[family - 1];
  const eleven = TOP_ROW_TAX[10];
  const ten = TOP_ROW_TAX[9];
  return Math.max(0, eleven - (ten - eleven) * (family - 11));
}

/**
 * 월 과세급여(비과세 제외)에 대한 근로소득 간이세액표 세액 (100% 기준, 자녀세액공제 차감 전)
 * — 표 구간의 중간값으로 계산하므로 국세청 조견표의 해당 칸 금액과 같은 값이 나온다.
 */
function tableTaxBeforeChildCredit(monthlyTaxable: number, familyCount: number): number {
  if (monthlyTaxable < TABLE_MIN_MONTHLY) return 0;
  const family = Math.max(1, Math.floor(familyCount));

  if (monthlyTaxable === TABLE_MAX_MONTHLY) return topRowTaxForFamily(family);

  if (monthlyTaxable > TABLE_MAX_MONTHLY) {
    // 별표 2 제6호 표 끝의 10,000천원 초과 계산식
    const base = topRowTaxForFamily(family);
    const over = monthlyTaxable - TABLE_MAX_MONTHLY;
    let extra: number;
    if (over <= 4_000_000) extra = 25_000 + over * 0.98 * 0.35;
    else if (over <= 18_000_000) extra = 1_397_000 + (over - 4_000_000) * 0.98 * 0.38;
    else if (over <= 20_000_000) extra = 6_610_600 + (over - 18_000_000) * 0.98 * 0.4;
    else if (over <= 35_000_000) extra = 7_394_600 + (over - 20_000_000) * 0.4;
    else if (over <= 77_000_000) extra = 13_394_600 + (over - 35_000_000) * 0.42;
    else extra = 31_034_600 + (over - 77_000_000) * 0.45;
    return Math.max(0, floor10(base + extra));
  }

  // 공제대상가족이 11명을 넘으면 11명 세액에서 (10명 세액 - 11명 세액)씩 차감 (별표 2 제4호)
  const cell = (tableFamily: number): number => {
    const width = monthlyBracketWidth(monthlyTaxable);
    const rowStart = Math.floor(monthlyTaxable / width) * width;
    const monthlyMid = rowStart + width / 2;
    const annualGross = monthlyMid * 12;

    const earnedDeduction = calcEarnedIncomeDeduction(annualGross);
    const basicDeduction = 1_500_000 * tableFamily;
    // 표 작성 기준 연금보험료공제: 월급여 × 4.5%, 기준소득월액 4,490,000원 상당에서 상한
    const pensionMonthly = floor10(Math.min(monthlyMid, 4_490_000) * 0.045);
    const pensionDeduction = pensionMonthly * 12;
    const specialDeduction = calcSimplifiedSpecialDeduction(annualGross, tableFamily);

    const taxBase = Math.max(
      0,
      annualGross - earnedDeduction - basicDeduction - pensionDeduction - specialDeduction
    );
    const calculatedTax = calcBasicIncomeTax(taxBase);
    const taxCredit = calcTableEarnedIncomeCredit(calculatedTax, annualGross);
    const finalizedTax = calculatedTax - taxCredit;
    return floor10(finalizedTax / 12);
  };

  if (family <= 11) return cell(family);
  const eleven = cell(11);
  const ten = cell(10);
  return Math.max(0, eleven - (ten - eleven) * (family - 11));
}

/** 8세 이상 20세 이하 자녀 수별 월 자녀세액공제 (별표 2 제3호, 단위 원) */
export function calcChildTaxCredit(childCount: number): number {
  const children = Math.floor(childCount);
  if (children <= 0) return 0;
  if (children === 1) return 20_830;
  if (children === 2) return 45_830;
  return 45_830 + (children - 2) * 33_330;
}

export interface MonthlyTaxResult {
  /** 근로소득세 (월, 원천징수 100% 기준) */
  incomeTax: number;
  /** 지방소득세 = 소득세 × 10%, 10원 미만 절사 */
  localTax: number;
  /** 소득세 + 지방소득세 */
  total: number;
}

/**
 * 월 과세급여(비과세 제외) 기준 근로소득세·지방소득세.
 * - 공제대상가족 수(familyCount)는 본인·배우자를 각각 1명으로 센 인원 (기본값 1 = 본인만)
 * - childCount: 공제대상가족 중 8세 이상 20세 이하 자녀 수 (기본 0)
 * - withholdingRatio: 근로자가 신청한 원천징수 비율 0.8 / 1 / 1.2 (기본 1 = 100%)
 */
export function calcMonthlyIncomeTax(
  monthlyTaxable: number,
  familyCount = 1,
  childCount = 0,
  withholdingRatio = 1
): MonthlyTaxResult {
  const raw = tableTaxBeforeChildCredit(Math.max(0, monthlyTaxable), familyCount);
  const afterChild = Math.max(0, raw - calcChildTaxCredit(childCount));
  const incomeTax = Math.max(0, floor10(afterChild * withholdingRatio));
  const localTax = floor10(incomeTax * 0.1);
  return { incomeTax, localTax, total: incomeTax + localTax };
}

export interface SalaryBreakdownInput {
  /** 세전 월급여 (비과세 포함) */
  monthlyGross: number;
  /** 비과세액 (식대 등) */
  nonTaxable: number;
  /** 공제대상가족 수 (본인 포함) */
  familyCount: number;
  /** 해당 연도 법정 요율 (statutoryRegistry.getStatutoryRates()) */
  rates: StatutoryRates;
  /** 8세 이상 20세 이하 자녀 수 (기본 0) */
  childCount?: number;
  /** 원천징수 비율 0.8 / 1 / 1.2 (기본 1) */
  withholdingRatio?: number;
}

export interface SalaryBreakdown {
  monthlyGross: number;
  /** 과세 대상 월급여 (비과세 제외) */
  taxableIncome: number;
  nationalPension: number;
  healthInsurance: number;
  careInsurance: number;
  employmentInsurance: number;
  insuranceTotal: number;
  incomeTax: number;
  localTax: number;
  taxTotal: number;
  totalDeduction: number;
  netSalary: number;
}

/**
 * 월급여 하나로 4대 보험·근로소득세·지방소득세·실수령액을 한 번에 계산한다.
 * 급여 계산기 페이지와 가이드 비교표가 이 함수(또는 calcMonthlyIncomeTax)를 공유한다.
 */
export function calcSalaryBreakdown(input: SalaryBreakdownInput): SalaryBreakdown {
  const { monthlyGross, nonTaxable, familyCount, rates } = input;
  const pensionRule = rates.nationalPension;
  const healthRule = rates.healthInsurance;
  const careRule = rates.longTermCare;
  const employmentRule = rates.employmentInsurance;

  const taxableIncome = Math.max(0, monthlyGross - nonTaxable);

  // 국민연금: 기준소득월액 상·하한액 범위로 절사 후 근로자 부담률 적용
  const pensionBase = Math.min(Math.max(taxableIncome, pensionRule.baseMin), pensionRule.baseMax);
  const nationalPension = Math.floor(pensionBase * pensionRule.employeeRate);

  // 건강보험: 보수월액 × 근로자 부담률
  const healthInsurance = Math.floor(taxableIncome * healthRule.employeeRate);

  // 장기요양보험: 건강보험료 × (장기요양보험료율 ÷ 건강보험료율)
  const careInsurance = Math.floor(healthInsurance * careRule.ratioOfHealthInsurance);

  // 고용보험(실업급여 계정): 근로자 부담률
  const employmentInsurance = Math.floor(taxableIncome * employmentRule.employeeRate);

  const insuranceTotal =
    nationalPension + healthInsurance + careInsurance + employmentInsurance;

  const { incomeTax, localTax, total: taxTotal } = calcMonthlyIncomeTax(
    taxableIncome,
    familyCount,
    input.childCount ?? 0,
    input.withholdingRatio ?? 1
  );

  const totalDeduction = insuranceTotal + taxTotal;
  const netSalary = Math.max(0, monthlyGross - totalDeduction);

  return {
    monthlyGross,
    taxableIncome,
    nationalPension,
    healthInsurance,
    careInsurance,
    employmentInsurance,
    insuranceTotal,
    incomeTax,
    localTax,
    taxTotal,
    totalDeduction,
    netSalary,
  };
}
