import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const RATE_CUT_STEPS = [
  '승진·연봉 인상·전문자격증 취득·신용점수 큰 폭 상승 등 상환 능력이 좋아진 사유 확인하기',
  '대출을 받은 은행·카드사·저축은행 앱에 접속해 [대출 관리 → 금리인하요구권 신청] 메뉴 선택하기',
  '건강보험 자격득실확인서·소득금액증명원 등 필요 서류를 비대면 스크래핑으로 제출하기 (모바일에서 5분 내외 완료)',
  '심사 결과 통보(보통 영업일 5~10일 이내) 후 승인 시 다음 이자 납입일부터 인하된 금리 적용받기',
];

export const CreditScoreRateGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="경제 / 주식" title="신용점수 관리 & 금리인하요구권 활용법" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              CREDIT SCORE &amp; INTEREST REDUCTION • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              신용점수 관리 &amp; 승진·연봉 인상 시 금리인하요구권 활용법
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-7">
              사회초년생일 때는 “당장 대출받을 일이 없는데 신용점수가 뭐가 중요해?”라고 생각하기 쉽습니다. 하지만 몇 년 뒤 전세자금대출이나 주택담보대출을 알아보러 은행 창구에 앉는 순간, 내 신용점수 몇십 점 차이가 대출 승인 여부와 수백만 원의 이자 차이를 만들어냅니다. 신용점수는 한 번 떨어지면 회복하는 데 몇 달에서 몇 년이 걸리므로 미리 망가지지 않게 지키는 것이 핵심입니다. 점수를 깎아먹는 치명적인 습관과 이미 받은 대출 이자를 합법적으로 깎는 ‘금리인하요구권’까지 한 번에 정리해 드립니다.
            </p>
          </header>
        </div>

        {/* 1. 신용점수 깎는 행동 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 신용점수를 순식간에 떨어뜨리는 4가지 위험한 행동
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            신용평가사(KCB·NICE)가 가장 민감하게 반응하는 첫 번째 신호는 <strong>단기카드대출(현금서비스)과 장기카드대출(카드론)</strong>입니다. 월급날 전 며칠 급전이 필요해서 카드 앱에서 몇십만 원만 현금서비스로 뽑아 쓰는 경우가 있는데, 신용평가 시스템은 이를 “정상적인 은행 대출이 막혀 급하게 고금리 자금을 끌어다 쓸 만큼 상환 여력이 악화되었다”는 신호로 해석해 점수를 크게 깎습니다. 마찬가지로 당장 낼 카드값의 일부만 결제하고 나머지를 다음 달로 넘기는 <strong>카드 리볼빙(일부결제금액이월약정)</strong> 역시 연 15~19%대의 높은 이자가 불어나며 부채가 누적되기 때문에 신용점수에 매우 치명적입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            의외로 많이 놓치는 함정이 바로 <strong>소액 연체와 카드 한도 소진율</strong>입니다. 휴대폰 요금이나 카드 대금이 단 10만 원이라도 <strong>5영업일 이상 연체</strong>되면 연체 이력이 공유되어, 돈을 다 갚은 뒤에도 한동안 점수 회복이 더뎌집니다. 또한 매달 신용카드 총 한도의 80~100%를 꽉 채워 쓰면 자금 사정이 빠듯해 보이므로, 가급적 한도를 넉넉히 설정해 두고 실제 사용액은 <strong>총 한도의 30~50% 이내</strong>로 유지하는 편이 신용 관리에 훨씬 유리합니다.
          </p>
        </section>

        {/* 2. 점수 올리는 습관 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 사회초년생이 신용점수를 빠르게 끌어올리는 3가지 습관
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            신용거래 이력이 짧은 사회초년생이 당장 점수를 올릴 수 있는 가장 쉬운 방법은 <strong>비금융정보 신용평가 가점 등록</strong>입니다. 토스, 카카오뱅크, 네이버페이 같은 금융 앱이나 KCB·NICE 공식 앱에서 통신비, 국민연금, 건강보험료, 아파트 관리비 등을 6개월 이상 성실하게 납부한 내역을 연동하면 별도 심사 없이 즉시 가점을 받을 수 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            일상 속 소비 패턴도 중요합니다. 연체 없이 오래 유지한 주거래 신용카드 1장을 소액이라도 꾸준히 사용하고 결제일에 전액 상환하는 이력은 훌륭한 신용 자산이 됩니다. 만약 신용카드 발급이 부담스럽다면 <strong>체크카드를 월 30만 원 이상 6개월 넘게 꾸준히 사용</strong>하는 것만으로도 건전한 소비 이력으로 인정받아 점수가 차곡차곡 올라갑니다.
          </p>
        </section>

        {/* 3. 금리인하요구권 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 연봉이 올랐다면? 이미 받은 대출 이자 깎는 ‘금리인하요구권’
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            이미 높은 금리로 신용대출이나 전세대출을 받아 갚아 나가고 있더라도, 내 상환 능력이 예전보다 좋아졌다면 은행에 “이자율을 낮춰달라”고 정당하게 요구할 수 있는 법적 권리가 있습니다. 바로 <strong>금리인하요구권</strong>입니다. 직장인이라면 <strong>승진, 연봉 인상, 이직을 통한 소득 증가</strong>가 대표적인 사유에 해당하며, 전문자격증을 취득했거나 신용점수가 크게 오른 경우에도 신청할 수 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            요즘은 지점에 직접 방문할 필요 없이 은행이나 카드사 앱에서 5분이면 비대면 신청이 끝나며, 거절당하더라도 신용점수에 불이익이 전혀 없습니다. 다만 햇살론 같은 일부 정책금융상품이나 예금담보대출처럼 처음부터 신용도와 무관하게 금리가 고정된 상품은 대상에서 제외될 수 있으니 참고하시기 바랍니다.
          </p>

          <ul className="space-y-2.5">
            {RATE_CUT_STEPS.map((step, idx) => (
              <li
                key={step}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs sm:text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-300 leading-relaxed"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="credit-score-rate-guide" />
    </div>
  );
};
