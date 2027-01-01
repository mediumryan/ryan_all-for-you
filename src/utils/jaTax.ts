/**
 * 日本向けツール（/ja）共通の税・社会保険の簡易計算ロジック
 * 基準日: 2027-01-01（令和9年1月1日）
 *
 * 主な出典（いずれも2027-01-01時点で確認）:
 * - 国税庁 No.1410 給与所得控除（令和8年分・令和9年分）
 * - 国税庁 No.1199 基礎控除（令和8年分・令和9年分）
 * - 総務省「ふるさと納税のしくみ｜税金の控除について」（令和9年分以降の寄附は特例分の上限193万円）
 * - 協会けんぽ 令和8年度保険料率（平均9.90%）／令和9年度平均保険料率も9.90%で据え置き方針（2026-12-21）
 * - 厚生労働省 令和8年度 雇用保険料率（一般の事業 13.5/1000、労働者負担 5/1000）
 * - こども家庭庁 子ども・子育て支援金 0.23%（令和8年4月分から）
 */

export const JA_RATES_AS_OF = '2027-01-01';

/* ------------------------------------------------------------------ */
/* 消費税                                                              */
/* ------------------------------------------------------------------ */

export const SHOHIZEI_STANDARD = 0.1;
export const SHOHIZEI_REDUCED = 0.08;
export const SHOHIZEI_FOOD_2027 = 0.01;
/** 飲食料品の消費税率1%が適用される期間（2年間） */
export const SHOHIZEI_FOOD_PERIOD_START = '2027年4月1日';
export const SHOHIZEI_FOOD_PERIOD_END = '2029年3月31日';

/* ------------------------------------------------------------------ */
/* ふるさと納税                                                        */
/* ------------------------------------------------------------------ */

export const FURUSATO_SELF_BURDEN = 2000;
/** 令和9年分以降の寄附: 住民税特例分の上限（住民税所得割額の20%か193万円のいずれか低い方） */
export const FURUSATO_SPECIAL_CAP_2027 = 1_930_000;

/* ------------------------------------------------------------------ */
/* 社会保険（協会けんぽ・厚生年金・雇用保険・子ども・子育て支援金）       */
/* ------------------------------------------------------------------ */

export const SHAHO_RATES = {
  /** 健康保険料率（協会けんぽ 令和8年度 平均 9.90%。都道府県別 9.21%〜10.55%） */
  healthInsurance: 0.099,
  /** 介護保険料率（協会けんぽ 令和8年度 1.62%、40〜64歳） */
  nursingCare: 0.0162,
  /** 子ども・子育て支援金率（令和8年4月分から 0.23%） */
  childSupport: 0.0023,
  /** 厚生年金保険料率（18.3%で固定） */
  employeesPension: 0.183,
  /** 雇用保険料率（令和8年度 一般の事業 13.5/1000） */
  employmentInsurance: 0.0135,
  /** 雇用保険のうち労働者負担分（5/1000） */
  employmentInsuranceWorker: 0.005,
  /** 標準報酬月額の上限（健康保険 139万円/月） */
  healthMonthlyCap: 1_390_000,
  /** 標準報酬月額の上限（厚生年金 65万円/月。2027年9月から68万円へ引上げ予定） */
  pensionMonthlyCap: 650_000,
};

/* ------------------------------------------------------------------ */
/* 所得税・住民税                                                      */
/* ------------------------------------------------------------------ */

/** 所得税の速算表（税率・控除額） */
export const SHOTOKUZEI_BRACKETS: { upTo: number; rate: number; deduction: number }[] = [
  { upTo: 1_949_000, rate: 0.05, deduction: 0 },
  { upTo: 3_299_000, rate: 0.1, deduction: 97_500 },
  { upTo: 6_949_000, rate: 0.2, deduction: 427_500 },
  { upTo: 8_999_000, rate: 0.23, deduction: 636_000 },
  { upTo: 17_999_000, rate: 0.33, deduction: 1_536_000 },
  { upTo: 39_999_000, rate: 0.4, deduction: 2_796_000 },
  { upTo: Number.POSITIVE_INFINITY, rate: 0.45, deduction: 4_796_000 },
];

/**
 * 復興特別所得税＋防衛特別所得税の合算率
 * 令和9年分（2027年分）: 復興特別所得税1.1% ＋ 防衛特別所得税1.0% ＝ 2.1%
 * （令和8年分までの復興特別所得税2.1%と同じ合計率）
 */
export const FUKKO_BOEI_RATE = 0.021;

export const JUMINZEI_KISO_KOJO = 430_000;
export const JUMINZEI_SHOTOKUWARI_RATE = 0.1;
/** 住民税の均等割4,000円＋森林環境税1,000円 */
export const JUMINZEI_KINTOWARI = 5_000;

function floorTo1000(value: number): number {
  return Math.floor(Math.max(0, value) / 1000) * 1000;
}

/**
 * 給与所得控除（令和8年分・令和9年分）
 * 収入220万円以下は最低保障額74万円（本則69万円＋特例5万円）
 */
export function kyuyoShotokuKojo(income: number): number {
  if (income <= 0) return 0;
  if (income <= 2_200_000) return 740_000;
  if (income <= 3_600_000) return income * 0.3 + 80_000;
  if (income <= 6_600_000) return income * 0.2 + 440_000;
  if (income <= 8_500_000) return income * 0.1 + 1_100_000;
  return 1_950_000;
}

/** 給与所得（千円未満切り捨て） */
export function kyuyoShotoku(income: number): number {
  if (income <= 0) return 0;
  return floorTo1000(income - kyuyoShotokuKojo(income));
}

/**
 * 基礎控除（所得税・令和8年分・令和9年分）
 * 合計所得金額489万円以下: 104万円（本則62万円＋特例42万円）
 * 489万円超655万円以下: 67万円（本則62万円＋特例5万円）
 * 655万円超2,350万円以下: 62万円
 */
export function kisoKojoShotoku(gokeiShotoku: number): number {
  if (gokeiShotoku <= 4_890_000) return 1_040_000;
  if (gokeiShotoku <= 6_550_000) return 670_000;
  if (gokeiShotoku <= 23_500_000) return 620_000;
  if (gokeiShotoku <= 24_000_000) return 480_000;
  if (gokeiShotoku <= 24_500_000) return 320_000;
  if (gokeiShotoku <= 25_000_000) return 160_000;
  return 0;
}

export interface ShotokuZeiResult {
  /** 適用される所得税の限界税率（課税所得0円なら0） */
  rate: number;
  deduction: number;
  /** 所得税額（復興・防衛特別所得税を除く） */
  incomeTax: number;
  /** 復興特別所得税＋防衛特別所得税 */
  surcharge: number;
  /** 所得税＋復興・防衛特別所得税 */
  total: number;
}

/** 所得税の計算（課税所得は千円未満切り捨て） */
export function shotokuZei(taxableIncome: number): ShotokuZeiResult {
  const taxable = floorTo1000(taxableIncome);
  if (taxable <= 0) {
    return { rate: 0, deduction: 0, incomeTax: 0, surcharge: 0, total: 0 };
  }
  const bracket = SHOTOKUZEI_BRACKETS.find((b) => taxable <= b.upTo)!;
  const incomeTax = Math.floor(taxable * bracket.rate - bracket.deduction);
  const surcharge = Math.floor(incomeTax * FUKKO_BOEI_RATE);
  return {
    rate: bracket.rate,
    deduction: bracket.deduction,
    incomeTax,
    surcharge,
    total: incomeTax + surcharge,
  };
}

/** 住民税の所得割額（課税所得は千円未満切り捨て、調整控除は考慮しない簡易計算） */
export function juminZeiShotokuwari(residentTaxableIncome: number): number {
  const taxable = floorTo1000(residentTaxableIncome);
  if (taxable <= 0) return 0;
  return Math.floor(taxable * JUMINZEI_SHOTOKUWARI_RATE);
}

/* ------------------------------------------------------------------ */
/* ふるさと納税 控除上限額                                             */
/* ------------------------------------------------------------------ */

export interface FurusatoInput {
  /** 給与収入（額面・年額、円） */
  annualIncome: number;
  /** 配偶者控除の対象となる配偶者がいるか（専業主婦・主夫など） */
  hasSpouseDeduction: boolean;
  /** 一般扶養親族（16歳以上19歳未満・23歳以上）の人数 */
  dependents: number;
  /** 会社の社会保険に加入しているか（社会保険料を年収の15%と概算） */
  hasSocialInsurance: boolean;
}

export interface FurusatoResult {
  annualIncome: number;
  salaryIncome: number;
  /** 社会保険料の概算（年収×15%） */
  socialInsurance: number;
  kisoKojo: number;
  incomeTaxable: number;
  incomeTaxRate: number;
  residentTaxable: number;
  residentIncomeLevy: number;
  /** 控除上限額の目安（1,000円未満切り捨て） */
  limit: number;
  /** 住民税特例分が193万円の上限に達したか */
  specialCapApplied: boolean;
  /** 所得税からの控除（目安） */
  incomeTaxRelief: number;
  /** 住民税（基本分）からの控除（目安） */
  residentBasicRelief: number;
  /** 住民税（特例分）からの控除（目安） */
  residentSpecialRelief: number;
}

/** ふるさと納税の控除上限額を簡易計算（社会保険料は年収の15%と仮定） */
export function calcFurusatoLimit(input: FurusatoInput): FurusatoResult {
  const annualIncome = Math.max(0, input.annualIncome);
  const dependents = Math.max(0, Math.floor(input.dependents));
  const salaryIncome = kyuyoShotoku(annualIncome);
  const socialInsurance = input.hasSocialInsurance ? Math.floor(annualIncome * 0.15) : 0;

  const kisoKojo = kisoKojoShotoku(salaryIncome);
  const incomeTaxable = floorTo1000(
    salaryIncome -
      socialInsurance -
      kisoKojo -
      (input.hasSpouseDeduction ? 380_000 : 0) -
      dependents * 380_000
  );
  const incomeTaxRate = shotokuZei(incomeTaxable).rate;

  const residentTaxable = floorTo1000(
    salaryIncome -
      socialInsurance -
      JUMINZEI_KISO_KOJO -
      (input.hasSpouseDeduction ? 330_000 : 0) -
      dependents * 330_000
  );
  const residentIncomeLevy = juminZeiShotokuwari(residentTaxable);

  // 特例分の上限 = 住民税所得割額の20%（令和9年分以降の寄附は193万円が上限）
  const specialLimitByLevy = residentIncomeLevy * 0.2;
  const specialCapApplied = specialLimitByLevy > FURUSATO_SPECIAL_CAP_2027;
  const specialLimit = Math.min(specialLimitByLevy, FURUSATO_SPECIAL_CAP_2027);
  const denominator = 0.9 - incomeTaxRate * 1.021;

  const rawLimit = residentIncomeLevy <= 0 ? 0 : specialLimit / denominator + FURUSATO_SELF_BURDEN;
  const limit = residentIncomeLevy <= 0 ? 0 : Math.floor(rawLimit / 1000) * 1000;

  const deductible = Math.max(0, limit - FURUSATO_SELF_BURDEN);
  const incomeTaxRelief = Math.floor(deductible * incomeTaxRate);
  const residentBasicRelief = Math.floor(deductible * 0.1);
  const residentSpecialRelief = Math.max(0, deductible - incomeTaxRelief - residentBasicRelief);

  return {
    annualIncome,
    salaryIncome,
    socialInsurance,
    kisoKojo,
    incomeTaxable,
    incomeTaxRate,
    residentTaxable,
    residentIncomeLevy,
    limit,
    specialCapApplied,
    incomeTaxRelief,
    residentBasicRelief,
    residentSpecialRelief,
  };
}

/* ------------------------------------------------------------------ */
/* 手取り（給与所得）                                                  */
/* ------------------------------------------------------------------ */

export interface SalaryNetInput {
  /** 年収（額面・円） */
  annualIncome: number;
  /** 40歳以上64歳以下（介護保険第2号被保険者）か */
  age40Plus: boolean;
  /** 会社の社会保険（健康保険・厚生年金・雇用保険）に加入しているか */
  hasSocialInsurance: boolean;
}

export interface SalaryNetResult {
  annualIncome: number;
  monthlyIncome: number;
  /** 健康保険料（子ども・子育て支援金を除く） */
  healthInsurance: number;
  /** 子ども・子育て支援金（本人負担分） */
  childSupport: number;
  /** 介護保険料（40〜64歳） */
  nursingCare: number;
  /** 厚生年金保険料 */
  employeesPension: number;
  /** 雇用保険料（労働者負担） */
  employmentInsurance: number;
  socialInsuranceTotal: number;
  salaryIncome: number;
  kisoKojo: number;
  incomeTaxable: number;
  incomeTax: ShotokuZeiResult;
  residentTaxable: number;
  residentIncomeLevy: number;
  residentPerCapita: number;
  residentTaxTotal: number;
  /** 手取り（年額） */
  takeHomeAnnual: number;
  /** 手取り（月額・年額÷12） */
  takeHomeMonthly: number;
  /** 手取り率（手取り÷額面） */
  takeHomeRate: number;
  /** 控除合計（社会保険料＋所得税＋住民税） */
  totalDeduction: number;
  /** 控除率（控除合計÷額面） */
  deductionRate: number;
}

/** 手取り額の概算（標準報酬月額の等級・賞与・各種所得控除は考慮しない簡易計算） */
export function calcSalaryNet(input: SalaryNetInput): SalaryNetResult {
  const annualIncome = Math.max(0, input.annualIncome);
  const monthlyIncome = annualIncome / 12;

  let healthInsurance = 0;
  let childSupport = 0;
  let nursingCare = 0;
  let employeesPension = 0;
  let employmentInsurance = 0;

  if (input.hasSocialInsurance && annualIncome > 0) {
    const healthBaseMonthly = Math.min(monthlyIncome, SHAHO_RATES.healthMonthlyCap);
    const pensionBaseMonthly = Math.min(monthlyIncome, SHAHO_RATES.pensionMonthlyCap);
    const healthAnnualBase = healthBaseMonthly * 12;
    const pensionAnnualBase = pensionBaseMonthly * 12;

    healthInsurance = Math.floor((healthAnnualBase * SHAHO_RATES.healthInsurance) / 2);
    childSupport = Math.floor((healthAnnualBase * SHAHO_RATES.childSupport) / 2);
    nursingCare = input.age40Plus
      ? Math.floor((healthAnnualBase * SHAHO_RATES.nursingCare) / 2)
      : 0;
    employeesPension = Math.floor((pensionAnnualBase * SHAHO_RATES.employeesPension) / 2);
    employmentInsurance = Math.floor(annualIncome * SHAHO_RATES.employmentInsuranceWorker);
  }

  const socialInsuranceTotal =
    healthInsurance + childSupport + nursingCare + employeesPension + employmentInsurance;

  const salaryIncome = kyuyoShotoku(annualIncome);
  const kisoKojo = kisoKojoShotoku(salaryIncome);
  const incomeTaxable = floorTo1000(salaryIncome - socialInsuranceTotal - kisoKojo);
  const incomeTax = shotokuZei(incomeTaxable);

  const residentTaxable = floorTo1000(salaryIncome - socialInsuranceTotal - JUMINZEI_KISO_KOJO);
  const residentIncomeLevy = juminZeiShotokuwari(residentTaxable);
  // 均等割・森林環境税（合計所得45万円以下の非課税基準は自治体により異なるため目安）
  const residentPerCapita = salaryIncome > 450_000 ? JUMINZEI_KINTOWARI : 0;
  const residentTaxTotal = residentIncomeLevy + residentPerCapita;

  const totalDeduction = socialInsuranceTotal + incomeTax.total + residentTaxTotal;
  const takeHomeAnnual = Math.max(0, annualIncome - totalDeduction);
  const takeHomeMonthly = takeHomeAnnual / 12;

  return {
    annualIncome,
    monthlyIncome,
    healthInsurance,
    childSupport,
    nursingCare,
    employeesPension,
    employmentInsurance,
    socialInsuranceTotal,
    salaryIncome,
    kisoKojo,
    incomeTaxable,
    incomeTax,
    residentTaxable,
    residentIncomeLevy,
    residentPerCapita,
    residentTaxTotal,
    takeHomeAnnual,
    takeHomeMonthly,
    takeHomeRate: annualIncome > 0 ? takeHomeAnnual / annualIncome : 0,
    totalDeduction,
    deductionRate: annualIncome > 0 ? totalDeduction / annualIncome : 0,
  };
}

/* ------------------------------------------------------------------ */
/* 年収の壁（扶養の壁）                                                */
/* ------------------------------------------------------------------ */

export interface NenshuWall {
  id: string;
  amount: number;
  label: string;
  kind: 'tax' | 'social' | 'spouse';
  description: string;
}

/**
 * 2026年（令和8年）・2027年（令和9年）時点の主な「年収の壁」
 * - 所得税の課税最低限: 給与所得控除74万円＋基礎控除104万円＝178万円（令和8・9年分、給与のみ・他の所得控除なし）
 * - 106万円の壁（被用者保険加入の賃金要件 月8.8万円）は2026年10月1日に撤廃
 * - 130万円の壁（被扶養者）は継続（60歳以上・障害者は180万円、19〜23歳は150万円）
 * - 住民税の壁は自治体により異なる（名古屋市の例で119万円）
 */
export const NENSHU_WALLS_2027: NenshuWall[] = [
  {
    id: 'resident-tax',
    amount: 1_190_000,
    label: '119万円の壁（住民税）',
    kind: 'tax',
    description:
      '住民税がかかり始める目安。住民税の基礎控除は43万円のままなので、所得税より低い年収から課税されます（基準は自治体により異なります。名古屋市の例で119万円）。',
  },
  {
    id: 'social-insurance',
    amount: 1_300_000,
    label: '130万円の壁（社会保険の扶養）',
    kind: 'social',
    description:
      '健康保険の被扶養者（第3号被保険者）でいられる年収の上限（130万円未満）。超えると国民健康保険・国民年金などに加入します（国民年金保険料は令和8年度で月17,920円）。60歳以上や障害のある人は180万円、19〜23歳（配偶者を除く）は150万円未満。',
  },
  {
    id: 'spouse-deduction',
    amount: 1_360_000,
    label: '136万円の壁（配偶者控除）',
    kind: 'spouse',
    description:
      '配偶者控除（所得税 最大38万円・住民税 最大33万円）の対象になる年収の上限。超えると配偶者特別控除に切り替わります。',
  },
  {
    id: 'spouse-special-full',
    amount: 1_690_000,
    label: '169万円の壁（配偶者特別控除 満額）',
    kind: 'spouse',
    description:
      '配偶者特別控除が満額でなくなり、年収が増えるほど控除額が減り始めます。',
  },
  {
    id: 'income-tax',
    amount: 1_780_000,
    label: '178万円の壁（所得税）',
    kind: 'tax',
    description:
      '給与収入だけ・ほかの所得控除がない場合に、所得税がかかり始める年収。給与所得控除74万円＋基礎控除104万円（令和8・9年分）。社会保険料を払っている人はその分だけ課税最低限が上がります。',
  },
  {
    id: 'spouse-special-end',
    amount: 2_070_000,
    label: '207万円の壁（配偶者特別控除 終了）',
    kind: 'spouse',
    description:
      '配偶者特別控除の適用がなくなります（年収207万円超）。',
  },
];

export interface NenshuWallStatus extends NenshuWall {
  /** 壁を超えたか（年収が壁を上回るか） */
  reached: boolean;
  /** 壁までの残額（超えている場合は0） */
  remaining: number;
}

/** 現在の年収見込みに対して、各壁を超えたか・残額を返す */
export function evaluateNenshuWalls(annualIncome: number): NenshuWallStatus[] {
  const income = Math.max(0, annualIncome);
  return NENSHU_WALLS_2027.map((wall) => ({
    ...wall,
    reached: income > wall.amount,
    remaining: Math.max(0, wall.amount - income),
  }));
}

/* ------------------------------------------------------------------ */
/* 新NISA つみたて複利                                                  */
/* ------------------------------------------------------------------ */

export const NISA_TAX_RATE = 0.20315;
export const NISA_TSUMITATE_ANNUAL_LIMIT = 1_200_000;
export const NISA_SEICHO_ANNUAL_LIMIT = 2_400_000;
export const NISA_LIFETIME_LIMIT = 18_000_000;
export const NISA_SEICHO_LIFETIME_LIMIT = 12_000_000;

export interface NisaInput {
  /** 毎月の積立額（円） */
  monthlyAmount: number;
  /** 積立期間（年） */
  years: number;
  /** 年率の想定リターン（%、例: 5） */
  annualReturnRate: number;
}

export interface NisaResult {
  months: number;
  principal: number;
  /** 最終評価額（毎月末積立・月次複利） */
  finalAmount: number;
  gain: number;
  /** 非課税でなかった場合に差し引かれる税金（20.315%） */
  taxIfTaxed: number;
  /** 課税口座の場合の受取額 */
  afterTaxAmount: number;
  /** 非課税による節税額（= taxIfTaxed） */
  taxSaving: number;
  /** 運用益のうち元本が占める割合（0〜1） */
  principalShare: number;
  /** 年間積立額がつみたて投資枠（年120万円）を超えるか */
  exceedsTsumeateAnnual: boolean;
  /** 元本合計が生涯非課税保有限度額（1,800万円）を超えるか */
  exceedsLifetimeLimit: boolean;
}

/** 新NISAつみたて投資の複利計算（毎月末積立・月次複利・税金と手数料は考慮しない） */
export function calcNisa(input: NisaInput): NisaResult {
  const monthly = Math.max(0, input.monthlyAmount);
  const years = Math.max(0, input.years);
  const annualRate = Math.max(0, input.annualReturnRate) / 100;
  const months = Math.round(years * 12);
  const monthlyRate = annualRate / 12;

  const principal = monthly * months;
  const finalAmount =
    months <= 0 || monthly <= 0
      ? 0
      : monthlyRate === 0
        ? principal
        : monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
  const gain = Math.max(0, finalAmount - principal);
  const taxIfTaxed = gain * NISA_TAX_RATE;
  const afterTaxAmount = finalAmount - taxIfTaxed;

  return {
    months,
    principal,
    finalAmount,
    gain,
    taxIfTaxed,
    afterTaxAmount,
    taxSaving: taxIfTaxed,
    principalShare: finalAmount > 0 ? principal / finalAmount : 0,
    exceedsTsumeateAnnual: monthly * 12 > NISA_TSUMITATE_ANNUAL_LIMIT,
    exceedsLifetimeLimit: principal > NISA_LIFETIME_LIMIT,
  };
}
