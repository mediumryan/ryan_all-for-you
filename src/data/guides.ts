import { formatPercent, getStatutoryRates } from './statutoryRegistry';

/** 가이드 본문에 인용되는 법정 수치도 statutoryRegistry 단일 기준에서 만든다 */
const RATES = getStatutoryRates();
const MIN_WAGE = RATES.minimumWage.hourly;
const MIN_WAGE_LABEL = MIN_WAGE.toLocaleString();
const MEAL_LIMIT_LABEL = (RATES.mealNonTaxableLimit / 10000).toLocaleString();
const PENSION_LABEL = formatPercent(RATES.nationalPension.employeeRate);
const HEALTH_LABEL = formatPercent(RATES.healthInsurance.employeeRate, 3);
const CARE_LABEL = formatPercent(RATES.longTermCare.ratioOfHealthInsurance, 2);
const EMPLOYMENT_LABEL = formatPercent(RATES.employmentInsurance.employeeRate, 1);
const BENEFIT_MAX = RATES.unemploymentBenefit.dailyMax;
const BENEFIT_MIN = Math.floor(MIN_WAGE * RATES.unemploymentBenefit.minWageRatio * 8);
const BENEFIT_MAX_LABEL = BENEFIT_MAX.toLocaleString();
const BENEFIT_MIN_LABEL = BENEFIT_MIN.toLocaleString();
const BENEFIT_RANGE_NOTE =
  BENEFIT_MIN > BENEFIT_MAX
    ? ` 다만 ${RATES.year}년에는 최저임금 인상으로 하한액이 현행 시행령 상한액을 넘어서, 고용보험법 제46조 제2항에 따라 하한액이 그대로 적용됩니다.`
    : ` 상한액과 하한액의 격차가 좁아 실질적으로 대부분의 8시간 전일제 근로자는 하루 약 ${BENEFIT_MIN_LABEL}원~${BENEFIT_MAX_LABEL}원 구간을 수급하게 됩니다.`;

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideArticle {
  slug: string;
  category: string;
  title: string;
  summary: string;
  updatedAt: string;
  readMinutes: number;
  relatedTools: { label: string; path: string }[];
  sections: GuideSection[];
}

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    // slug는 기존 공개 URL(/guides/2026-salary-and-tax-guide) 유지를 위해 그대로 둔다 (sitemap.xml과 동일)
    slug: '2026-salary-and-tax-guide',
    category: '직장 & 급여',
    title: `${RATES.year} 직장인 월급 실수령액 구조와 4대 보험·비과세 식대 절세 총정리`,
    summary: `연봉 협상 후 실제 통장에 찍히는 월 실수령액이 생각보다 적게 느껴지는 이유와 4대 보험 요율, 비과세 식대 ${MEAL_LIMIT_LABEL}만원 활용법을 알기 쉽게 정리했습니다.`,
    updatedAt: '2026-12-18',
    readMinutes: 5,
    relatedTools: [
      { label: '급여 & 실수령액 계산기', path: '/salary-calculator' },
      { label: '실시간 퇴근 타이머 & 월급 카운터', path: '/salary-timer' },
      { label: '프리랜서 3.3% & 부가세 계산기', path: '/tax-vat-calculator' },
    ],
    sections: [
      {
        heading: '1. 세전 월급과 실수령액의 차이: 6가지 공제 항목',
        paragraphs: [
          '근로계약서상 연봉을 12로 나눈 금액이 세전 월급이지만, 실제 급여일에는 4대 사회보험료와 소득세·지방소득세가 원천징수된 후 입금됩니다. 이를 이해하면 연봉 협상이나 이직 시 실제 가처분 소득을 정확히 가늠할 수 있습니다.',
          `우리나라 근로자 부담 기준 4대 보험은 국민연금(${PENSION_LABEL}), 건강보험(${HEALTH_LABEL}), 장기요양보험(건강보험료의 ${CARE_LABEL}), 고용보험(${EMPLOYMENT_LABEL})으로 구성됩니다. 여기에 부양가족 수와 과세 대상 급여에 따라 근로소득세 간이세액표 및 지방소득세(소득세의 10%)가 추가 공제됩니다.`,
        ],
        bullets: [
          `국민연금: ${PENSION_LABEL} (기준소득월액 ${RATES.nationalPension.baseMin.toLocaleString()}원~${RATES.nationalPension.baseMax.toLocaleString()}원 범위 내 부과)`,
          `건강보험 및 장기요양보험: 약 ${HEALTH_LABEL} + 건강보험료의 ${CARE_LABEL}`,
          `고용보험: ${EMPLOYMENT_LABEL} (실업급여 및 고용안정 재원)`,
          '근로소득세·지방소득세: 국세청 간이세액표 및 부양가족 수 공제 반영',
        ],
      },
      {
        heading: `2. 비과세 식대 월 ${MEAL_LIMIT_LABEL}만원이 실수령액에 미치는 영향`,
        paragraphs: [
          `소득세법상 근로자에게 지급되는 식대는 월 ${MEAL_LIMIT_LABEL}만원까지 비과세 혜택을 받을 수 있습니다. 만약 연봉 4,000만원인 직장인의 급여 구성에 식대 ${MEAL_LIMIT_LABEL}만원이 별도 비과세로 포함되어 있다면, 과세 대상 소득이 매달 ${MEAL_LIMIT_LABEL}만원씩 줄어듭니다.`,
          '과세 소득이 줄어들면 4대 보험료와 근로소득세 산정 기준 금액이 동시에 낮아지므로, 동일한 세전 연봉이라도 비과세 항목이 잘 설정된 경우 연간 수십만 원의 세금 및 보험료를 아낄 수 있습니다.',
        ],
      },
      {
        heading: '3. 실무에서 자주 묻는 연봉 계산 체크포인트',
        paragraphs: [
          '퇴직금 포함 연봉인지 별도 연봉인지를 반드시 구분해야 합니다. 퇴직금 포함 계약인 경우 12개월이 아닌 13으로 나눈 금액이 실질 월급이 되므로 체감 실수령액이 크게 달라집니다.',
          '또한 중도 입사자나 성과급 비중이 높은 직군이라면 상여금 지급 달에 일시적으로 원천징수 세액이 높아질 수 있으나, 다음 해 2월 연말정산을 통해 연간 총급여 기준으로 정산되어 과납 세액은 환급받게 됩니다.',
        ],
      },
    ],
  },
  {
    slug: 'unemployment-benefit-checklist',
    category: '고용보험 & 복지',
    title: `실업급여(구직급여) 수급 조건부터 ${RATES.year} 상·하한액 모의 계산까지 완벽 가이드`,
    summary: `퇴직 전 꼭 확인해야 할 고용보험 피보험단위기간 180일 기준, 비자발적 퇴사 사유, 연령·가입기간별 소정급여일수 및 ${RATES.year}년 1일 상·하한액 계산법을 안내합니다.`,
    updatedAt: '2026-12-18',
    readMinutes: 5,
    relatedTools: [
      { label: `${RATES.year} 실업급여 모의 계산기`, path: '/unemployment-calculator' },
      { label: '법정 퇴직금 모의 계산기', path: '/severance-pay-calculator' },
    ],
    sections: [
      {
        heading: '1. 실업급여 수급을 위한 3가지 핵심 요건',
        paragraphs: [
          '실업급여(구직급여)는 단순히 퇴직했다고 모두 받을 수 있는 지원금이 아니라, 고용보험법이 정한 재취업 의사 및 기여 요건을 충족해야 합니다.',
          '첫째, 퇴직일 이전 18개월(초단시간 근로자는 24개월) 동안 고용보험 피보험단위기간이 통산 180일 이상이어야 합니다. 주의할 점은 주 5일 근무자의 경우 무급휴일(토요일 등)이 제외되므로 실제 달력상 근무일수로는 약 7개월 안팎을 채워야 180일이 충족된다는 점입니다.',
        ],
        bullets: [
          '고용보험 피보험단위기간 합산 180일 이상 (직전 18개월 내)',
          '권고사직, 계약만료, 정년퇴직, 임금체불 등 비자발적 이직 사유',
          '근로의 의사와 능력을 가지고 적극적인 재취업 활동 수행',
        ],
      },
      {
        heading: `2. ${RATES.year}년 1일 구직급여 상한액(${BENEFIT_MAX_LABEL}원)과 하한액(${BENEFIT_MIN_LABEL}원)`,
        paragraphs: [
          '구직급여 일액은 원칙적으로 퇴직 전 평균임금의 60%로 계산하지만, 고소득자 과다 수급 방지 및 저임금 근로자 보호를 위해 상한액과 하한액 제도가 적용됩니다.',
          `${RATES.year}년 기준 1일 상한액은 ${BENEFIT_MAX_LABEL}원(급여기초임금일액 상한 ${RATES.unemploymentBenefit.baseDailyWageCap.toLocaleString()}원의 60%, 월 30일 기준 약 ${Math.round((BENEFIT_MAX * 30) / 10000)}만원)이며, 1일 하한액은 최저임금(${MIN_WAGE_LABEL}원)의 80%에 1일 소정근로시간(8시간)을 곱한 ${BENEFIT_MIN_LABEL}원입니다.${BENEFIT_RANGE_NOTE}`,
        ],
      },
      {
        heading: '3. 나이와 가입기간에 따른 소정급여일수 확인',
        paragraphs: [
          '총 수급 금액은 [최종 1일 구직급여액 × 소정급여일수]로 결정됩니다. 소정급여일수는 퇴사 당시 만 나이(50세 미만 / 50세 이상 및 장애인)와 고용보험 총 가입기간에 따라 최소 120일(약 4개월)에서 최대 270일(약 9개월)까지 부여됩니다.',
        ],
      },
    ],
  },
  {
    slug: 'year-end-tax-card-strategy',
    category: '세무 & 절세',
    title: '연말정산 신용카드 vs 체크카드 황금비율(25% 문턱) 실전 절세 전략',
    summary:
      '총급여 25%까지는 신용카드, 초과분부터는 체크카드·현금영수증을 써야 하는 수학적 이유와 공제 한도를 꽉 채우는 연중 소비 전략을 소개합니다.',
    updatedAt: '2026-12-13',
    readMinutes: 4,
    relatedTools: [
      { label: '연말정산 카드 소득공제 계산기', path: '/year-end-tax-calculator' },
      { label: '급여 & 실수령액 계산기', path: '/salary-calculator' },
    ],
    sections: [
      {
        heading: '1. 왜 총급여의 25%가 핵심 기준선인가?',
        paragraphs: [
          '조세특례제한법상 신용카드 등 사용금액 소득공제는 연간 총급여액의 25%를 초과해 사용한 금액부터 적용됩니다. 즉, 연봉이 4,000만원인 직장인은 1,000만원까지 지출한 금액에 대해서는 어떤 카드를 쓰더라도 소득공제가 0원입니다.',
          '국세청 연말정산 시스템은 납세자에게 유리하도록 공제율이 낮은 신용카드 사용액(15%)부터 최저 사용금액(25%) 문턱을 먼저 채우는 방식으로 계산합니다.',
        ],
      },
      {
        heading: '2. 가장 유리한 3단계 카드 사용 황금비율',
        paragraphs: [
          '이 구조를 역이용하면 연중 소비 혜택을 극대화할 수 있습니다. 먼저 총급여의 25%에 도달할 때까지는 포인트 적립이나 청구 할인 혜택이 풍부한 신용카드를 집중 사용하는 것이 유리합니다.',
          '25% 문턱을 넘긴 시점부터는 공제율이 2배 높은 체크카드 또는 현금영수증(30%), 그리고 전통시장·대중교통(40%) 비중을 높여 기본 공제 한도(총급여 7천만원 이하 300만원, 초과 250만원)를 최소 지출로 빠르게 채우는 것이 정석입니다.',
        ],
        bullets: [
          '1단계 (총급여 25% 미만): 할인·마일리지 혜택이 큰 신용카드 집중 사용',
          '2단계 (25% 초과 ~ 한도 도달): 공제율 30%인 체크카드·현금영수증 전환',
          '3단계 (공제 한도 초과 후): 다시 혜택 좋은 신용카드로 복귀',
        ],
      },
    ],
  },
  {
    slug: 'housing-subscription-and-rent-guide',
    category: '부동산 & 청약',
    title: '무주택자 청약 가점 84점 산정 기준과 전·월세 전환율·복비 체크리스트',
    summary:
      '청약홈 기준 무주택 기간 계산 시 자주 실수하는 만 30세 규정과, 전세·월세 계약 시 반드시 확인해야 할 법정 전환율 및 중개보수 상한 기준을 정리했습니다.',
    updatedAt: '2026-12-13',
    readMinutes: 5,
    relatedTools: [
      { label: '주택 청약 가점 계산기 (84점)', path: '/housing-subscription-calculator' },
      { label: '부동산 복비 & 전·월세 전환율 계산기', path: '/real-estate-calculator' },
      { label: '평수 ↔ ㎡ 단위 변환기', path: '/unit-converter' },
    ],
    sections: [
      {
        heading: '1. 청약 가점 84점 만점의 3가지 기둥',
        paragraphs: [
          '민영주택 일반공급 가점제는 무주택 기간(최대 32점), 부양가족 수(최대 35점), 청약통장 가입기간(최대 17점)을 합산해 총 84점 만점으로 평가합니다.',
          '가장 실수가 잦은 항목은 무주택 기간입니다. 미혼인 경우에는 만 30세가 된 날부터 무주택 기간을 계산하며(만 30세 이전 혼인한 경우에는 혼인신고일부터 기산), 본인이나 배우자가 과거 주택을 소유했다가 처분한 이력이 있다면 처분한 날 이후부터 다시 계산해야 합니다.',
        ],
      },
      {
        heading: '2. 전세·월세 전환 시 법정 전환율 상한 확인하기',
        paragraphs: [
          '계약 갱신이나 보증금 증액·전환 시 집주인이 과도한 월세를 요구하지 못하도록 주택임대차보호법 시행령은 전월세 전환율 상한을 [한국은행 기준금리 + 연 2.0%]로 제한하고 있습니다.',
          '예를 들어 기준금리가 2.5%라면 법정 전환율 상한은 연 4.5%가 됩니다. 보증금 1억원을 월세로 전환할 때 [1억원 × 4.5% ÷ 12개월 = 월 375,000원]을 초과하여 전환할 수 없으므로 계약 전 계산기로 적정선을 먼저 확인하는 습관이 중요합니다.',
        ],
      },
      {
        heading: '3. 부동산 중개보수(복비) 협상 및 부가세 주의사항',
        paragraphs: [
          '중개보수는 무조건 상한요율을 내야 하는 고정 금액이 아니라 법정 상한선 이내에서 중개사와 협의하여 정하는 수수료입니다. 또한 월세 계약의 경우 보증금에 [월세 × 100]을 더한 환산보증금이 5천만원 미만이면 [월세 × 70]으로 재산정해 더 낮은 요율을 적용받게 됩니다.',
        ],
      },
    ],
  },
  {
    slug: 'labor-law-vacation-severance',
    category: '근로기준법',
    title: '근로기준법 연차 발생 기준, 주휴수당, 퇴직금 산정 공식 한눈에 보기',
    summary:
      '입사 1년 미만 신입사원의 월차 발생 구조부터 알바·파트타임 주휴수당 조건(주 15시간), 퇴직금 평균임금 계산 원리까지 실무 사례로 풀어봅니다.',
    updatedAt: '2026-12-13',
    readMinutes: 5,
    relatedTools: [
      { label: '연차 일수 & 수당 계산기', path: '/vacation-calculator' },
      { label: '주휴수당 & 알바 시급 계산기', path: '/parttime-calculator' },
      { label: '법정 퇴직금 모의 계산기', path: '/severance-pay-calculator' },
    ],
    sections: [
      {
        heading: '1. 입사 1년 미만 vs 1년 이상 연차유급휴가 구조',
        paragraphs: [
          '근로기준법 제60조에 따라 1년 미만 재직자는 1개월 개근 시 1일의 유급휴가가 발생하여 1년 동안 최대 11일을 사용할 수 있습니다. 이후 입사일 기준 1년간 80% 이상 출근하면 2년 차에 15일의 연차가 새로 부여됩니다.',
          '3년 이상 계속 근로한 경우에는 최초 1년을 초과하는 매 2년마다 1일씩 가산되어 최대 25일까지 연차가 늘어납니다.',
        ],
      },
      {
        heading: '2. 아르바이트·단시간 근로자 주휴수당 요건',
        paragraphs: [
          '주휴수당은 1주 소정근로시간이 15시간 이상이고, 해당 주의 소정근로일을 개근했을 때 발생합니다. 계산 공식은 [(1주 소정근로시간 ÷ 40시간) × 8시간 × 시급]이며, 주 40시간 이상 근무하더라도 최대 8시간분이 상한입니다.',
        ],
      },
      {
        heading: '3. 법정 퇴직금 산정 공식과 통상임금 비교',
        paragraphs: [
          '계속근로기간 1년 이상이고 4주 평균 1주 소정근로시간이 15시간 이상인 근로자가 퇴직하면 [1일 평균임금 × 30일 × (총 재직일수 ÷ 365)] 공식으로 퇴직금을 받습니다. 만약 퇴직 직전 휴직이나 병가 등으로 평균임금이 통상임금보다 낮아진 경우에는 근로기준법상 통상임금을 기준으로 퇴직금을 산정합니다.',
        ],
      },
    ],
  },
  {
    slug: 'smart-travel-exchange-guide',
    category: '해외여행 & 환율',
    title: '해외여행 환전 수수료 아끼는 법: 트래블카드 vs 은행 현찰 비교 및 경비 예산 짜기',
    summary:
      '일본·베트남·유럽 여행 전 환전 수수료 구조를 이해하고, 트래블월렛/트래블로그 등 외화 충전 카드와 일반 신용카드, 은행 현찰 환전의 실질 비용을 비교합니다.',
    updatedAt: '2026-12-13',
    readMinutes: 4,
    relatedTools: [
      { label: '실시간 환율 & 해외여행 경비 계산기', path: '/exchange-rate' },
      { label: '회식·모임 차등 N빵 더치페이 정산기', path: '/dutch-pay' },
    ],
    sections: [
      {
        heading: '1. 매매기준율과 실제 결제 금액이 다른 이유',
        paragraphs: [
          '포털이나 환율 앱에서 보는 기본 시세는 은행 간 거래 기준인 매매기준율입니다. 일반 시중은행에서 종이 지폐(현찰)로 바꿀 때는 현찰 보관·운송 비용 때문에 통화별로 약 1.75%(주요 통화)~10%(동남아 등 기타 통화)의 현찰 스프레드가 붙습니다.',
          '반면 트래블카드(외화 선불 충전 카드)를 활용하면 주요 통화 충전 시 환전 수수료 우대 100%가 적용되어 매매기준율에 가깝게 결제할 수 있고, 현지 ATM 인출이나 소액 현금 결제만 최소한으로 준비하면 전체 여행 경비에서 수만 원 이상을 절약할 수 있습니다.',
        ],
      },
      {
        heading: '2. 현지 결제 시 원화결제(DCC) 차단하기',
        paragraphs: [
          '해외 가맹점 단말기나 온라인 예약 사이트에서 결제할 때 KRW(원화)로 결제할지 현지 통화(JPY, USD, EUR 등)로 결제할지 묻는 경우가 많습니다. 이때 원화 결제를 선택하면 현지 DCC 수수료가 3~8%가량 추가되므로 반드시 현지 통화 결제를 선택해야 합니다.',
        ],
      },
    ],
  },
];
