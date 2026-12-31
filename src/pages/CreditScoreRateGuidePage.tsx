import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const DROP_ACTIONS = [
  {
    title: '단기카드대출(현금서비스) · 장기카드대출(카드론)',
    desc: '급하다고 카드 앱에서 현금서비스나 카드론을 한 번이라도 쓰면, 신용평가사(KCB·NICE)는 상환 여력이 부족해졌다고 판단해 점수를 크게 깎습니다.',
  },
  {
    title: '카드 리볼빙 (일부결제금액이월약정)',
    desc: '당장 낼 카드값의 10%만 내고 나머지를 다음 달로 넘기는 기능이지만, 연 15~19%대 고금리 이자가 불어나고 부채가 누적되어 신용점수에 매우 불리합니다.',
  },
  {
    title: '소액 연체 (통신요금·카드대금 5영업일 이상 연체)',
    desc: '단 10만원이라도 5영업일 이상 연체되면 연체 기록이 남아, 갚은 뒤에도 한동안 신용점수 회복이 더뎌집니다. 소액일수록 자동이체 계좌 잔액을 꼭 챙겨야 합니다.',
  },
  {
    title: '신용카드 한도 꽉 채워 쓰기',
    desc: '매달 카드 한도의 80~100%를 꽉 채워 쓰면 유동성 위험 신호로 봅니다. 총 한도의 30~50% 이내로 유지하는 편이 신용 관리에 유리합니다.',
  },
];

const RATE_CUT_STEPS = [
  '승진·연봉 인상·전문자격증 취득·신용점수 큰 폭 상승 등 상환 능력이 좋아진 사유 확인',
  '대출받은 은행·카드사·저축은행 앱의 [대출 관리 → 금리인하요구권 신청] 메뉴 접속',
  '건강보험 자격득실확인서·소득금액증명원 등 비대면 스크래핑 제출 (모바일에서 5분 내외 완료)',
  '심사 결과 통보(보통 영업일 5~10일 이내) 후 승인 시 다음 이자 납입일부터 인하된 금리 적용',
];

export const CreditScoreRateGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="경제 / 주식" title="신용점수 관리 & 금리인하요구권 활용법" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              CREDIT SCORE &amp; INTEREST REDUCTION • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              신용점수 관리 &amp; 승진·연봉 인상 시 금리인하요구권 활용법
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              신용점수는 나중에 전세자금대출이나 주택담보대출을 받을 때 대출 가능 여부와 이자율을 결정하는 핵심 지표입니다. 점수를 깎아먹는 대표적인 행동과, 연봉이 올랐을 때 기존 대출 이자를 깎는 ‘금리인하요구권’ 활용법을 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 점수 깎는 행동 */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 신용점수를 순식간에 떨어뜨리는 4가지 행동
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DROP_ACTIONS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-rose-200 bg-rose-50/50 p-5 dark:border-rose-900/50 dark:bg-rose-950/20 space-y-2"
              >
                <h3 className="text-sm sm:text-base font-bold text-rose-900 dark:text-rose-200">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. 점수 올리는 습관 */}
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2.5">
          <h2 className="text-base font-bold text-emerald-900 dark:text-emerald-200">
            📈 사회초년생이 신용점수를 빠르게 올리는 3가지 습관
          </h2>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <li>
              <strong>비금융정보 신용평가 가점 등록:</strong> 토스·카카오뱅크·네이버페이·KCB/NICE 앱에서 통신비, 국민연금, 건강보험료, 공공요금 6개월 이상 성실 납부 내역을 연동하면 즉시 가점을 받을 수 있습니다.
            </li>
            <li>
              <strong>오래된 주거래 신용카드 1장 꾸준히 쓰기:</strong> 연체 없이 오랜 기간 소액이라도 꾸준히 결제하고 전액 상환한 이력이 좋은 신용 점수를 만듭니다.
            </li>
            <li>
              <strong>체크카드 월 30만원 이상 6개월 꾸준히 사용:</strong> 신용카드가 없거나 한도가 부담된다면 체크카드를 꾸준히 쓰는 것만으로도 건전한 소비 이력으로 인정됩니다.
            </li>
          </ul>
        </section>

        {/* 3. 금리인하요구권 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 이미 받은 대출 이자 깎기: 금리인하요구권 4단계
          </h2>
          <ul className="space-y-2">
            {RATE_CUT_STEPS.map((step, idx) => (
              <li
                key={step}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-xs sm:text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            ※ 햇살론 등 일부 정책금융상품이나 예금담보대출처럼 신용도와 무관하게 금리가 고정된 상품은 금리인하요구권 대상에서 제외될 수 있습니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="credit-score-rate-guide" />
    </div>
  );
};
