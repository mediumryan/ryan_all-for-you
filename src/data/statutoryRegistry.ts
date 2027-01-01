/**
 * 법정 수치 단일 기준(Single Source of Truth) 레지스트리
 *
 * 용도:
 * - 최저임금, 4대 보험 요율, 실업급여 상·하한액, 비과세 한도 등 매년 바뀌는 법정 수치를
 *   `STATUTORY_RATES` 한 곳에서만 정의하고, 계산기 페이지들이 이 값을 직접 가져다 쓴다.
 * - 값이 두 곳에 적혀 있어 한쪽만 갱신되는 사고(예: 화면에는 3.545%, 계산에는 3.595%)를 막는다.
 * - 연도별 수치는 `effectiveFrom`(시행일)을 기준으로 자동 선택되므로, 1월 1일이 지나면
 *   코드를 고치지 않아도 새 연도 기준으로 계산된다.
 * - `STATUTORY_UPDATE_REGISTRY`(관리 대장 메타데이터)도 같은 `STATUTORY_RATES`에서 파생되며
 *   docs/STATUTORY_UPDATE_REGISTRY.md 문서와 1:1로 대응된다.
 *
 * 수치 갱신 절차:
 * 1) 아래 STATUTORY_RATES에 해당 연도 객체를 추가하거나 수정한다.
 * 2) 아직 공포·확정되지 않은 값은 status('pending' | 'unannounced')와 pendingNotes에 근거와 함께 남긴다.
 * 3) docs/STATUTORY_UPDATE_REGISTRY.md 의 연도별 표를 같은 내용으로 갱신한다.
 */

/** 법정 수치의 확정 상태 */
export type StatutoryValueStatus =
  /** 법령·고시·공포로 확정되어 그대로 적용되는 값 */
  | 'confirmed'
  /** 위원회 의결·입법예고 단계로 방침은 정해졌으나 공포 전인 값 */
  | 'pending'
  /** 아직 발표되지 않아 직전 연도 값을 이어받은 값 */
  | 'unannounced';

/** 최저임금 (최저임금법 제10조) */
export interface MinimumWageRule {
  /** 법정 최저임금 시간급(원) */
  hourly: number;
  /** 주 40시간·월 209시간(주휴 8시간 포함) 기준 월 환산액(원) */
  monthly209: number;
  /** 근거 고시 */
  notice: string;
}

/** 국민연금 (국민연금법 제88조, 같은 법 부칙) */
export interface NationalPensionRule {
  /** 전체 보험료율(근로자+사업주) */
  totalRate: number;
  /** 사업장가입자 근로자 부담분 */
  employeeRate: number;
  /** 기준소득월액 하한액(원) */
  baseMin: number;
  /** 기준소득월액 상한액(원) */
  baseMax: number;
  /** 기준소득월액 상·하한 적용 기간 */
  basePeriodLabel: string;
  status?: StatutoryValueStatus;
}

/** 건강보험 (국민건강보험법 시행령 제44조) */
export interface HealthInsuranceRule {
  /** 전체 보험료율(근로자+사업주) */
  totalRate: number;
  /** 직장가입자 근로자 부담분 */
  employeeRate: number;
  status?: StatutoryValueStatus;
}

/** 노인장기요양보험 (노인장기요양보험법 제9조) */
export interface LongTermCareRule {
  /** 건강보험료 대비 장기요양보험료율(%)의 소수 표기 — 장기요양보험료 = 건강보험료 × 이 비율 */
  ratioOfHealthInsurance: number;
  /** 소득 대비 장기요양보험료율 */
  rateOfIncome: number;
  status: StatutoryValueStatus;
}

/** 고용보험(실업급여 계정) (고용보험 및 산업재해보상보험의 보험료징수 등에 관한 법률 시행령 제12조) */
export interface EmploymentInsuranceRule {
  /** 전체 요율(근로자+사업주) */
  totalRate: number;
  /** 근로자 부담분 */
  employeeRate: number;
  status: StatutoryValueStatus;
}

/** 구직급여(실업급여) (고용보험법 제45조·제46조, 같은 법 시행령 제68조) */
export interface UnemploymentBenefitRule {
  /** 1일 상한액 = 기초일액 상한 × 60% (원) */
  dailyMax: number;
  /** 급여기초임금일액 상한액(원) */
  baseDailyWageCap: number;
  /** 최저구직급여일액 산정 비율 (최저임금의 80%) */
  minWageRatio: number;
  /** 구직급여 산정 비율 (평균임금의 60%) */
  benefitRatio: number;
  status: StatutoryValueStatus;
}

/** 한 해에 적용되는 법정 수치 묶음 */
export interface StatutoryRates {
  /** 적용 연도 */
  year: number;
  /** 시행일 (YYYY-01-01) */
  effectiveFrom: string;
  /** 종료일 (YYYY-12-31) */
  effectiveUntil: string;
  minimumWage: MinimumWageRule;
  nationalPension: NationalPensionRule;
  healthInsurance: HealthInsuranceRule;
  longTermCare: LongTermCareRule;
  employmentInsurance: EmploymentInsuranceRule;
  unemploymentBenefit: UnemploymentBenefitRule;
  /** 비과세 식대 한도(월, 원) — 소득세법 제12조 제3호 러목 */
  mealNonTaxableLimit: number;
  /** 해당 연도 수치가 모두 확정되었는지 */
  confirmed: boolean;
  /** 아직 확정되지 않았거나 잠정치인 항목 안내 (화면·문서에 그대로 노출 가능) */
  pendingNotes: string[];
  /** 공식 출처 */
  sources: { label: string; url: string }[];
}

/**
 * 연도별 법정 수치 — 이 파일이 유일한 정의처(single source of truth)다.
 * 새 연도를 추가할 때는 반드시 근거 고시·법령을 sources에 함께 남긴다.
 */
export const STATUTORY_RATES: Record<number, StatutoryRates> = {
  2026: {
    year: 2026,
    effectiveFrom: '2026-01-01',
    effectiveUntil: '2026-12-31',
    minimumWage: {
      hourly: 10320,
      monthly209: 2156880,
      notice: '고용노동부 고시 제2025-47호 (2025-08-05)',
    },
    nationalPension: {
      totalRate: 0.095,
      employeeRate: 0.0475,
      baseMin: 410000,
      baseMax: 6590000,
      basePeriodLabel: '2026-07-01 ~ 2027-06-30',
      status: 'confirmed',
    },
    healthInsurance: {
      totalRate: 0.0719,
      employeeRate: 0.03595,
      status: 'confirmed',
    },
    longTermCare: {
      ratioOfHealthInsurance: 0.1314,
      rateOfIncome: 0.009448,
      status: 'confirmed',
    },
    employmentInsurance: {
      totalRate: 0.018,
      employeeRate: 0.009,
      status: 'confirmed',
    },
    unemploymentBenefit: {
      dailyMax: 68100,
      baseDailyWageCap: 113500,
      minWageRatio: 0.8,
      benefitRatio: 0.6,
      status: 'confirmed',
    },
    mealNonTaxableLimit: 200000,
    confirmed: true,
    pendingNotes: [],
    sources: [
      {
        label: '2026년 적용 최저임금 고시 (고용노동부 고시 제2025-47호)',
        url: 'https://www.moel.go.kr/info/lawinfo/instruction/view.do?bbs_seq=20250800121',
      },
      {
        label: '2026년도 보험료율 인상 안내 (국민건강보험공단) — 건강보험 7.19%, 장기요양 0.9448%',
        url: 'https://www.nhis.or.kr/nhis/etc/20251204_banner_pop01.do',
      },
      {
        label: '2026년도 장기요양보험료율 0.9448% (보건복지부, 건보료 대비 13.14%)',
        url: 'https://www.mohw.go.kr/board.es?act=view&bid=0027&list_no=1487817&mid=a10503010100',
      },
      {
        label: '2026년 국민연금제도 이렇게 달라집니다 (보건복지부) — 보험료율 9.5%',
        url: 'https://www.mohw.go.kr/board.es?act=view&bid=0027&list_no=1488390&mid=a10503000000',
      },
      {
        label: '국민연금 기준소득월액 상·하한액 (2026.7.~2027.6. 41만~659만원)',
        url: 'https://www.nps.or.kr/pnsinfo/ntpsklg/getOHAF0038M0.do',
      },
      {
        label: '2026년 구직급여 상한액 68,100원 / 하한액 66,048원 (고용보험법 시행령 제68조 개정)',
        url: 'https://www.law.go.kr/lsLinkProc.do?chrClsCd=010202&datClsCd=010102&gubun=admRul&joNo=006800000&lsId=41988&lsNm=%EA%B3%A0%EC%9A%A9%EB%B3%B4%ED%97%98%EB%B2%95%EC%8B%9C%ED%96%89%EB%A0%B9&mode=10',
      },
    ],
  },
  2027: {
    year: 2027,
    effectiveFrom: '2027-01-01',
    effectiveUntil: '2027-12-31',
    minimumWage: {
      hourly: 10700,
      monthly209: 2236300,
      notice: '고용노동부 고시 제2026-60호 (2026-08-05)',
    },
    nationalPension: {
      totalRate: 0.1,
      employeeRate: 0.05,
      baseMin: 410000,
      baseMax: 6590000,
      basePeriodLabel: '2026-07-01 ~ 2027-06-30 (2027-07-01 이후 상·하한은 2027년 상반기 고시 예정)',
      status: 'confirmed',
    },
    healthInsurance: {
      totalRate: 0.0719,
      employeeRate: 0.03595,
      status: 'confirmed',
    },
    longTermCare: {
      ratioOfHealthInsurance: 0.139,
      rateOfIncome: 0.009994,
      status: 'confirmed',
    },
    employmentInsurance: {
      totalRate: 0.02,
      employeeRate: 0.01,
      status: 'confirmed',
    },
    unemploymentBenefit: {
      dailyMax: 70568,
      baseDailyWageCap: 117614,
      minWageRatio: 0.8,
      benefitRatio: 0.6,
      status: 'confirmed',
    },
    mealNonTaxableLimit: 200000,
    confirmed: true,
    pendingNotes: [
      '국민연금 기준소득월액 상·하한액(41만~659만원)은 2026-07-01~2027-06-30 적용분이며, 2027-07-01 이후 구간은 2027년 상반기 고시 예정이다.',
    ],
    sources: [
      {
        label: '2027년 적용 최저임금 고시 (고용노동부 고시 제2026-60호, 10,700원)',
        url: 'https://www.moel.go.kr/news/enews/report/enewsView.do?news_seq=19744',
      },
      {
        label: '2027년도 건강보험료율 7.19% 동결 (보건복지부 제15차 건정심, 2026-09-08)',
        url: 'https://www.korea.kr/news/policyNewsView.do?newsId=148971474',
      },
      {
        label: '노인장기요양보험법 시행령 일부개정령 (대통령령 제37003호, 2026-12-29 공포, 2027-01-01 시행) — 장기요양보험료율 100만분의 9,994',
        url: 'https://www.law.go.kr/LSW/lsRvsDocInfoR.do?lsiSeq=293457',
      },
      {
        label: '2027년 장기요양보험료율 0.9994% / 건보료 대비 13.90% (보건복지부, 2026-10-30)',
        url: 'https://www.mohw.go.kr/gallery.es?act=view&bid=0003&list_no=380579&mid=a10606030000',
      },
      {
        label: '고용보험 및 산업재해보상보험의 보험료징수 등에 관한 법률 시행령 일부개정령 제12조 (대통령령 제37053호, 2026-12-31 공포, 2027-01-01 시행) — 실업급여 보험료율 2.0%(노사 각각 1.0%)',
        url: 'https://www.law.go.kr/LSW/lsRvsDocInfoR.do?chrClsCd=010202&lsId=009842',
      },
      {
        label: '고용보험법 시행령 일부개정령 제68조 제1항 (대통령령 제37052호, 2026-12-31 공포, 2027-01-01 시행) — 기초일액 상한 117,614원, 구직급여 1일 상한 70,568원',
        url: 'https://www.law.go.kr/LSW/lsRvsDocInfoR.do?chrClsCd=010202&lsiSeq=293995',
      },
      {
        label: '고용보험법 시행령 등 고용노동부 소관 시행령안 국무회의 의결 (고용노동부 보도자료, 2026-12-29)',
        url: 'https://moel.go.kr/news/enews/report/enewsView.do?news_seq=20490',
      },
      {
        label: '국민연금 보험료율 2027년 10% (국민연금법 부칙, 법률 제20903호)',
        url: 'https://www.nps.or.kr/pnsinfo/ntpsklg/getOHAF0104M0.do',
      },
      {
        label: '국민연금 기준소득월액 상·하한액 (2026.7.~2027.6.)',
        url: 'https://www.nps.or.kr/pnsinfo/ntpsklg/getOHAF0038M0.do',
      },
    ],
  },
};

/** 레지스트리가 보유한 연도 목록 (오름차순) */
export const SUPPORTED_STATUTORY_YEARS: number[] = Object.keys(STATUTORY_RATES)
  .map(Number)
  .sort((a, b) => a - b);

/**
 * 해당 시점에 적용되는 법정 수치를 돌려준다.
 * - 시행일이 지난 가장 최근 연도를 선택하고, 아직 다음 연도 데이터가 없으면 마지막 연도를 유지한다.
 * - 기본값은 현재 시각이므로 2027-01-01 이후에는 자동으로 2027년 기준이 적용된다.
 */
export function getStatutoryRates(date: Date = new Date()): StatutoryRates {
  const year = date.getFullYear();
  const applicableYears = SUPPORTED_STATUTORY_YEARS.filter((candidate) => candidate <= year);
  const selectedYear =
    applicableYears.length > 0 ? applicableYears[applicableYears.length - 1] : SUPPORTED_STATUTORY_YEARS[0];
  return STATUTORY_RATES[selectedYear];
}

/** 현재 적용 중인 법정 수치 (getStatutoryRates의 별칭) */
export const getActiveStatutoryRates = (): StatutoryRates => getStatutoryRates();

/** 비율(0.03595)을 표시용 퍼센트 문자열('3.595%')로 변환 */
export const formatPercent = (rate: number, digits = 2): string =>
  `${(rate * 100).toFixed(digits)}%`;

/** 주휴수당 발생 기준 주 소정근로시간 (근로기준법 제55조) */
export const WEEKLY_HOLIDAY_THRESHOLD_HOURS = 15;

/** 고용보험 가입기간 구분 */
export type InsurancePeriod = 'under1' | '1to3' | '3to5' | '5to10' | 'over10';
/** 이직 당시 연령 구분 */
export type BenefitAgeCategory = 'under50' | 'over50';

/**
 * 소정급여일수 (고용보험법 제50조 별표 1) — 최소 120일 ~ 최대 270일
 * 연도와 무관하게 유지되는 법정 표이므로 여기에서 관리한다.
 */
export const UNEMPLOYMENT_BENEFIT_DAYS: Record<
  InsurancePeriod,
  Record<BenefitAgeCategory, number>
> = {
  under1: { under50: 120, over50: 120 },
  '1to3': { under50: 150, over50: 180 },
  '3to5': { under50: 180, over50: 210 },
  '5to10': { under50: 210, over50: 240 },
  over10: { under50: 240, over50: 270 },
};

/* -------------------------------------------------------------------------- */
/*  관리 대장 메타데이터 (docs/STATUTORY_UPDATE_REGISTRY.md 와 1:1 대응)        */
/* -------------------------------------------------------------------------- */

export interface StatutoryItem {
  id: string;
  name: string;
  route: string;
  targetFile: string;
  category: 'tax_labor' | 'military' | 'calendar' | 'health' | 'finance';
  updateCycle: string; // e.g., '매년 1월 1일', '매년 8월 고시', '수시'
  lastVerifiedDate: string; // e.g., '2026-12-18'
  officialSource: {
    agency: string;
    url: string;
  };
  currentConstants: Record<string, string | number>;
  description: string;
}

/**
 * 현재 적용 기준 — 아래 관리 대장의 currentConstants는 모두 이 값에서 파생된다.
 * (연도가 바뀌면 수치와 함께 관리 대장도 자동으로 최신 기준을 가리킨다)
 */
const ACTIVE_RATES = getStatutoryRates();
const LATEST_RATES = STATUTORY_RATES[SUPPORTED_STATUTORY_YEARS[SUPPORTED_STATUTORY_YEARS.length - 1]];

export const STATUTORY_UPDATE_REGISTRY: StatutoryItem[] = [
  {
    id: 'salary-calculator',
    name: '급여 & 실수령액 계산기',
    route: '/salary-calculator',
    targetFile: 'src/pages/SalaryCalculatorPage.tsx',
    category: 'tax_labor',
    updateCycle: '매년 1월 1일 (4대보험/소득세), 매년 7월 1일 (국민연금 상·하한액)',
    lastVerifiedDate: '2027-01-01',
    officialSource: {
      agency: '국민건강보험공단 / 국민연금공단 / 국세청 홈택스',
      url: 'https://www.nhis.or.kr',
    },
    currentConstants: {
      ratesYear: ACTIVE_RATES.year,
      pensionRate: ACTIVE_RATES.nationalPension.employeeRate,
      pensionMinIncome: ACTIVE_RATES.nationalPension.baseMin,
      pensionMaxIncome: ACTIVE_RATES.nationalPension.baseMax,
      healthInsuranceRate: ACTIVE_RATES.healthInsurance.employeeRate,
      longtermCareRatio: ACTIVE_RATES.longTermCare.ratioOfHealthInsurance,
      employmentInsuranceRate: ACTIVE_RATES.employmentInsurance.employeeRate,
      mealNonTaxableLimit: ACTIVE_RATES.mealNonTaxableLimit,
    },
    description: '4대보험 근로자 부담 요율 및 소득세 간이세액표 공제 기준',
  },
  {
    id: 'unemployment-calculator',
    name: `${ACTIVE_RATES.year} 실업급여 모의 계산기`,
    route: '/unemployment-calculator',
    targetFile: 'src/pages/UnemploymentCalculatorPage.tsx',
    category: 'tax_labor',
    updateCycle: '매년 1월 1일 (최저임금 연동)',
    lastVerifiedDate: '2027-01-01',
    officialSource: {
      agency: '고용노동부 / 고용보험 e-고용서비스',
      url: 'https://www.ei.go.kr',
    },
    currentConstants: {
      ratesYear: ACTIVE_RATES.year,
      minimumHourlyWage: ACTIVE_RATES.minimumWage.hourly,
      maxDailyBenefit: ACTIVE_RATES.unemploymentBenefit.dailyMax,
      minDailyBenefit8h: Math.floor(
        ACTIVE_RATES.minimumWage.hourly * ACTIVE_RATES.unemploymentBenefit.minWageRatio * 8
      ),
      minBenefitRatio: ACTIVE_RATES.unemploymentBenefit.minWageRatio,
    },
    description: '고용보험법상 1일 상·하한액 및 연령/가입기간별 소정급여일수',
  },
  {
    id: 'parttime-calculator',
    name: '주휴수당 & 알바 시급 계산기',
    route: '/parttime-calculator',
    targetFile: 'src/pages/ParttimeCalculatorPage.tsx',
    category: 'tax_labor',
    updateCycle: '매년 8월 (결정고시) -> 매년 1월 1일 시행',
    lastVerifiedDate: '2026-12-18',
    officialSource: {
      agency: '고용노동부 최저임금위원회',
      url: 'https://www.minimumwage.go.kr',
    },
    currentConstants: {
      ratesYear: ACTIVE_RATES.year,
      minimumHourlyWage: ACTIVE_RATES.minimumWage.hourly,
      minimumMonthlyWage209: ACTIVE_RATES.minimumWage.monthly209,
      weeklyHolidayThresholdHours: WEEKLY_HOLIDAY_THRESHOLD_HOURS,
    },
    description: '법정 최저시급 및 근로기준법상 주휴수당 지급 기준',
  },
  {
    id: 'military-calculator',
    name: '군대 전역일 & 복무율 계산기',
    route: '/military-calculator',
    targetFile: 'src/pages/MilitaryCalculatorPage.tsx',
    category: 'military',
    updateCycle: '수시 점검 (국방부 병역법/시행령 개정 시)',
    lastVerifiedDate: '2026-01-01',
    officialSource: {
      agency: '병무청 / 대한민국 국방부',
      url: 'https://www.mma.go.kr',
    },
    currentConstants: {
      armyMonths: 18,
      navyMonths: 20,
      airforceMonths: 21,
      socialMonths: 21,
    },
    description: '군별 복무 개월 수 및 이등병/일등병/상등병/병장 진급 소요 개월',
  },
  {
    id: 'holidays',
    name: '공휴일 & 황금연휴 캘린더',
    route: '/holidays',
    targetFile: 'src/data/koreanHolidays.ts (HolidaysPage.tsx 연동)',
    category: 'calendar',
    updateCycle: '매년 6~7월 (과기정통부 차년도 월력요항 발표 시)',
    lastVerifiedDate: '2026-12-05',
    officialSource: {
      agency: '과학기술정보통신부 / 한국천문연구원',
      url: 'https://astro.kasi.re.kr',
    },
    currentConstants: {
      supportedYears: '2025, 2026, 2027',
    },
    description: '관공서의 공휴일에 관한 규정에 따른 법정공휴일 및 대체공휴일 데이터',
  },
  {
    id: 'korean-calendar',
    name: '한국 스마트 달력 (전년·올해·내년)',
    route: '/korean-calendar',
    targetFile: 'src/data/koreanHolidays.ts (KoreanCalendarPage.tsx 연동)',
    category: 'calendar',
    updateCycle: '매년 6~7월 (과기정통부 차년도 월력요항 발표 시)',
    lastVerifiedDate: '2026-12-05',
    officialSource: {
      agency: '과학기술정보통신부 / 한국천문연구원',
      url: 'https://astro.kasi.re.kr',
    },
    currentConstants: {
      supportedYears: '2025, 2026, 2027',
    },
    description: '전년·올해·내년 3개년 월간/연간 달력 및 영업일 계산용 법정공휴일 데이터',
  },
  {
    id: 'vacation-calculator',
    name: '연차 일수 & 수당 계산기',
    route: '/vacation-calculator',
    targetFile: 'src/pages/VacationCalculatorPage.tsx',
    category: 'tax_labor',
    updateCycle: '수시 (근로기준법 제60조 개정 시)',
    lastVerifiedDate: '2026-01-01',
    officialSource: {
      agency: '국가법령정보센터 (근로기준법)',
      url: 'https://www.law.go.kr',
    },
    currentConstants: {
      firstYearMaxDays: 11,
      standardAnnualDays: 15,
      maxAnnualDays: 25,
    },
    description: '근로기준법 제60조에 따른 근속연수별 유급휴가 일수 산정 기준',
  },
  {
    id: 'bmi-calculator',
    name: 'BMI 비만도 & 기초대사량 계산기',
    route: '/bmi-calculator',
    targetFile: 'src/pages/BmiCalculatorPage.tsx',
    category: 'health',
    updateCycle: '2~3년 주기 (학회 진료지침 개정 시)',
    lastVerifiedDate: '2026-01-01',
    officialSource: {
      agency: '대한비만학회 (KSSO)',
      url: 'https://general.kosso.or.kr',
    },
    currentConstants: {
      underweightThreshold: 18.5,
      normalMaxThreshold: 22.9,
      preObesityMaxThreshold: 24.9,
      obesityStage1MaxThreshold: 29.9,
      obesityStage2MaxThreshold: 34.9,
    },
    description: '대한비만학회 한국인 체질량지수(BMI) 분류 기준 및 BMR 산출 공식',
  },
  {
    id: 'loan-calculator',
    name: '대출 이자 & 상환 스케줄 계산기',
    route: '/loan-calculator',
    targetFile: 'src/pages/LoanCalculatorPage.tsx',
    category: 'finance',
    updateCycle: '연 1회 (이자제한법 시행령 점검)',
    lastVerifiedDate: '2026-01-01',
    officialSource: {
      agency: '금융감독원 / 법제처 (이자제한법)',
      url: 'https://www.fss.or.kr',
    },
    currentConstants: {
      legalMaxInterestRate: 20.0, // 법정 최고금리 연 20%
    },
    description: '이자제한법 및 대부업법상 최고금리 규제 한도',
  },
  {
    id: 'year-end-tax-calculator',
    name: '연말정산 카드 소득공제 계산기',
    route: '/year-end-tax-calculator',
    targetFile: 'src/pages/YearEndTaxCalculatorPage.tsx',
    category: 'tax_labor',
    updateCycle: '매년 12월~1월 (기획재정부 세법개정안 시행령)',
    lastVerifiedDate: '2026-01-01',
    officialSource: {
      agency: '국세청 연말정산 간소화 서비스 / 조세특례제한법',
      url: 'https://www.hometax.go.kr',
    },
    currentConstants: {
      thresholdRatio: 0.25, // 총급여 25% 초과분부터 공제
      creditCardRate: 0.15, // 신용카드 15%
      debitCardRate: 0.30, // 체크카드/현금영수증 30%
      traditionalMarketRate: 0.40, // 전통시장/대중교통 40%
      basicLimitUnder70M: 3000000, // 총급여 7천만원 이하 한도 300만원
      basicLimitOver70M: 2500000, // 총급여 7천만원 초과 한도 250만원
    },
    description: '조세특례제한법 제126조의2 신용카드 등 사용금액 소득공제율 및 한도',
  },
  {
    id: 'housing-subscription-calculator',
    name: '주택 청약 가점 계산기',
    route: '/housing-subscription-calculator',
    targetFile: 'src/pages/HousingSubscriptionPage.tsx',
    category: 'finance',
    updateCycle: '수시 점검 (국토교통부 주택공급에 관한 규칙 개정 시)',
    lastVerifiedDate: '2026-01-01',
    officialSource: {
      agency: '한국부동산원 청약홈 / 국토교통부',
      url: 'https://www.applyhome.co.kr',
    },
    currentConstants: {
      maxHomelessScore: 32, // 무주택 기간 최대 32점 (15년 이상)
      maxDependentsScore: 35, // 부양가족 수 최대 35점 (6명 이상)
      maxSavingsScore: 17, // 통장 가입기간 최대 17점 (15년 이상)
      maxTotalScore: 84, // 만점 84점
    },
    description: '주택공급에 관한 규칙 별표1 청약 가점 산출 기준',
  },
  {
    id: 'tax-vat-calculator',
    name: '프리랜서 3.3% 원천징수 & 부가세 계산기',
    route: '/tax-vat-calculator',
    targetFile: 'src/pages/TaxVatCalculatorPage.tsx',
    category: 'tax_labor',
    updateCycle: '매년 1월 1일 (소득세법/부가가치세법 개정 시)',
    lastVerifiedDate: '2026-12-05',
    officialSource: {
      agency: '국세청 / 법제처 (소득세법·부가가치세법)',
      url: 'https://www.hometax.go.kr',
    },
    currentConstants: {
      businessWithholdingRate: 0.033, // 사업소득 3.3%
      otherIncomeWithholdingRate: 0.088, // 기타소득 8.8%
      vatRate: 0.1, // 부가가치세 10%
    },
    description: '프리랜서 사업소득(3.3%), 기타소득(8.8%) 원천징수율 및 부가세율(10%)',
  },
  {
    id: 'real-estate-calculator',
    name: '부동산 복비(중개보수) & 전·월세 전환율 계산기',
    route: '/real-estate-calculator',
    targetFile: 'src/pages/RealEstateCalculatorPage.tsx',
    category: 'finance',
    updateCycle: '수시 점검 (공인중개사법 시행규칙 및 한국은행 기준금리 변동 시)',
    lastVerifiedDate: '2026-12-05',
    officialSource: {
      agency: '국토교통부 / 한국은행 / 법제처',
      url: 'https://www.law.go.kr',
    },
    currentConstants: {
      statutoryConversionPremium: 2.0, // 기준금리 + 2.0%
      wolseConversionMultiplier: 100, // 5천만 미만 시 70
      saleMaxTierRatePercent: 0.7, // 매매 15억 이상 0.7%
      leaseMaxTierRatePercent: 0.6, // 임대차 15억 이상 0.6%
    },
    description: '공인중개사법 시행규칙 별표1 주택 중개보수 상한요율표 및 주택임대차보호법 전월세 전환율 상한',
  },
];

/** 다음 연도에 반영해야 할 미확정·잠정 항목 (문서·관리 화면 노출용) */
export const PENDING_STATUTORY_ITEMS: string[] = LATEST_RATES.pendingNotes;
