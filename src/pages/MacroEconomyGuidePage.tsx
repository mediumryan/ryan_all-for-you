import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const SCENARIOS = [
  {
    title: '기준금리 인상 / 고금리 유지기',
    badge: '긴축 사이클',
    badgeClass: 'bg-rose-600',
    summary: '물가를 잡기 위해 중앙은행이 시중 돈을 거둬들이고 이자율을 높이는 시기입니다.',
    impacts: [
      { asset: '예·적금 / 채권 금리', direction: '▲ 상승', detail: '신규 예적금 금리가 올라 현금·예금 보유 매력이 커집니다.' },
      { asset: '변동금리 대출', direction: '▲ 부담 증가', detail: '주담대·신용대출 이자가 올라 현금흐름 관리가 중요해집니다.' },
      { asset: '성장주 / 부동산', direction: '▼ 압력', detail: '이자 비용 증가와 할인율 상승으로 밸류에이션 부담이 커집니다.' },
    ],
  },
  {
    title: '기준금리 인하 / 유동성 공급기',
    badge: '완화 사이클',
    badgeClass: 'bg-blue-600',
    summary: '경기 둔화를 방어하기 위해 금리를 낮춰 기업의 투자와 소비를 촉진하는 시기입니다.',
    impacts: [
      { asset: '대출 이자 / 대환대출', direction: '▼ 부담 완화', detail: '고정금리 전환이나 갈아타기를 통해 이자 비용을 줄이기 좋습니다.' },
      { asset: '예·적금 금리', direction: '▼ 하락', detail: '예금 만기 후 재예치 시 금리가 낮아질 수 있어 장기 금리 고정 고려가 필요합니다.' },
      { asset: '주식 / 리츠 / 채권가격', direction: '▲ 우호적', detail: '시중 유동성 증가로 위험자산 및 기존 고금리 채권 가격이 상승하는 경향이 있습니다.' },
    ],
  },
  {
    title: '원/달러 환율 상승 (원화 약세)',
    badge: '강달러 환경',
    badgeClass: 'bg-amber-600',
    summary: '1달러를 바꾸는 데 더 많은 원화가 필요한 상태로, 달러 가치가 높아진 상황입니다.',
    impacts: [
      { asset: '해외여행 · 해외직구', direction: '▲ 비용 증가', detail: '현지 체류비와 달러 결제 물품 가격이 원화 기준으로 비싸집니다.' },
      { asset: '미국 주식(환노출)', direction: '▲ 원화 환산 수익', detail: '보유한 달러 자산의 원화 평가액이 늘어나지만 신규 매수 단가는 높아집니다.' },
      { asset: '수출 기업 vs 수입 기업', direction: '명암 엇갈림', detail: '달러로 매출을 올리는 수출주는 유리하고 원자재 수입 비중이 높은 내수주는 비용이 증가합니다.' },
    ],
  },
  {
    title: '물가 상승 (인플레이션)',
    badge: '구매력 하락',
    badgeClass: 'bg-emerald-600',
    summary: '생활비와 원자재 가격이 오르면서 현금 1만원으로 살 수 있는 물건의 양이 줄어드는 상태입니다.',
    impacts: [
      { asset: '단순 현금 보유', direction: '▼ 실질가치 하락', detail: '물가상승률(예: 3%)보다 낮은 이자를 받으면 실질 자산 가치가 감소합니다.' },
      { asset: '가격 전가력 있는 기업', direction: '● 방어력 양호', detail: '필수 소비재나 독점적 플랫폼처럼 제품 가격을 올려도 수요가 유지되는 기업이 유리합니다.' },
      { asset: '금리 정책 영향', direction: '▲ 인상 압력', detail: '물가가 잡히지 않으면 중앙은행이 금리 인하를 미루거나 인상을 검토하게 됩니다.' },
    ],
  },
];

export const MacroEconomyGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="경제 / 주식" title="금리·환율·물가 경제지표 읽는 법" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              MACRO ECONOMY BASICS • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              금리·환율·물가 경제지표 읽는 법
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              뉴스에서 매일 나오는 기준금리, 원/달러 환율, 소비자물가지수(CPI)가 실제로 내 월급, 대출 이자, 예·적금, 주식·환전 비용에 어떤 영향을 주는지 4가지 핵심 흐름으로 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 4대 거시경제 흐름 */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 거시경제 4가지 국면별 내 자산 영향 정리
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SCENARIOS.map((sc) => (
              <div
                key={sc.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-3"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white ${sc.badgeClass}`}>
                    {sc.badge}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{sc.title}</h3>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{sc.summary}</p>
                <ul className="space-y-2 pt-1">
                  {sc.impacts.map((imp) => (
                    <li
                      key={imp.asset}
                      className="rounded-xl border border-slate-200/80 bg-white p-3 dark:border-slate-700 dark:bg-slate-900 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2 font-bold">
                        <span className="text-slate-800 dark:text-slate-200">{imp.asset}</span>
                        <span className="text-blue-600 dark:text-blue-400">{imp.direction}</span>
                      </div>
                      <p className="mt-1 text-slate-600 dark:text-slate-400 leading-relaxed">{imp.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 2. 실질금리와 채권 가격 원리 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 헷갈리기 쉬운 경제 상식 2가지
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700 space-y-1.5">
              <h3 className="font-bold text-slate-900 dark:text-white">예금 금리 3.5%인데 손해일 수 있을까?</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>실질금리 = 명목금리 - 물가상승률</strong>입니다. 이자소득세(15.4%)를 뗀 세후 금리가 2.96%인데 물가가 3.2% 오르면, 통장 숫자는 늘어도 실제로 살 수 있는 물건의 양(구매력)은 줄어듭니다.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700 space-y-1.5">
              <h3 className="font-bold text-slate-900 dark:text-white">왜 금리가 내리면 기존 채권 가격이 오를까?</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                새로 발행되는 채권 금리가 연 4%에서 2.5%로 내려가면, 이미 발행된 연 4%짜리 채권의 희소가치가 높아집니다. 따라서 시장에서 기존 채권을 웃돈을 주고 사려 하므로 채권 가격이 상승합니다.
              </p>
            </div>
          </div>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="macro-economy-guide" />
    </div>
  );
};
