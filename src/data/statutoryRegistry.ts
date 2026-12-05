/**
 * 법령, 세율, 공휴일 등 정기적인 수치 최신화가 필요한 기능들의 메타데이터 레지스트리
 * 
 * 용도:
 * - 3~6개월 또는 연간 단위로 법령/고시 개정 시 점검 대상 및 파일 위치를 파악하기 위한 관리 대장
 * - docs/STATUTORY_UPDATE_REGISTRY.md 문서와 1:1로 대응되며 시스템 내부 참조용으로 활용 가능
 */

export interface StatutoryItem {
  id: string;
  name: string;
  route: string;
  targetFile: string;
  category: 'tax_labor' | 'military' | 'calendar' | 'health' | 'finance';
  updateCycle: string; // e.g., '매년 1월 1일', '매년 8월 고시', '수시'
  lastVerifiedDate: string; // e.g., '2026-01-01'
  officialSource: {
    agency: string;
    url: string;
  };
  currentConstants: Record<string, string | number>;
  description: string;
}

export const STATUTORY_UPDATE_REGISTRY: StatutoryItem[] = [
  {
    id: 'salary-calculator',
    name: '급여 & 실수령액 계산기',
    route: '/salary-calculator',
    targetFile: 'src/pages/SalaryCalculatorPage.tsx',
    category: 'tax_labor',
    updateCycle: '매년 1월 1일 (4대보험/소득세), 매년 7월 1일 (국민연금 상·하한액)',
    lastVerifiedDate: '2026-01-01',
    officialSource: {
      agency: '국민건강보험공단 / 국세청 홈택스',
      url: 'https://www.nhis.or.kr',
    },
    currentConstants: {
      pensionRate: 0.045, // 국민연금 4.5%
      pensionMinIncome: 390000,
      pensionMaxIncome: 6170000,
      healthInsuranceRate: 0.03545, // 건강보험 3.545%
      longtermCareRatio: 0.1295, // 장기요양보험 12.95%
      employmentInsuranceRate: 0.009, // 고용보험 0.9%
      mealNonTaxableLimit: 200000, // 식대 비과세 20만원
    },
    description: '4대보험 근로자 부담 요율 및 소득세 간이세액표 공제 기준',
  },
  {
    id: 'unemployment-calculator',
    name: '2026 실업급여 모의 계산기',
    route: '/unemployment-calculator',
    targetFile: 'src/pages/UnemploymentCalculatorPage.tsx',
    category: 'tax_labor',
    updateCycle: '매년 1월 1일 (최저임금 연동)',
    lastVerifiedDate: '2026-01-01',
    officialSource: {
      agency: '고용보험 e-고용서비스',
      url: 'https://www.ei.go.kr',
    },
    currentConstants: {
      minimumHourlyWage: 10030, // 2026 최저시급
      maxDailyBenefit: 66000, // 1일 상한액 66,000원
      minBenefitRatio: 0.8, // 최저임금의 80% 하한선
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
    lastVerifiedDate: '2026-01-01',
    officialSource: {
      agency: '고용노동부 최저임금위원회',
      url: 'https://www.minimumwage.go.kr',
    },
    currentConstants: {
      minimumHourlyWage: 10030, // 최저시급 10,030원
      weeklyHolidayThresholdHours: 15, // 주휴수당 기준 15시간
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
