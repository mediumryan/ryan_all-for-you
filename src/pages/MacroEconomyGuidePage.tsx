import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

type MacroScenarioKey = 'rateUp' | 'rateDown' | 'fxUp' | 'inflationUp';

interface MacroScenario {
  title: string;
  badge: string;
  summary: string;
  impacts: { asset: string; direction: string; detail: string }[];
}

const SCENARIOS: Record<MacroScenarioKey, MacroScenario> = {
  rateUp: {
    title: '기준금리 인상 / 고금리 유지기',
    badge: '긴축 사이클',
    summary: '물가를 잡기 위해 중앙은행이 시중 돈을 거둬들이고 이자율을 높이는 시기입니다.',
    impacts: [
      { asset: '예·적금 / 채권 금리', direction: '▲ 상승', detail: '신규 예적금 금리가 올라 현금·예금 보유 매력이 커집니다.' },
      { asset: '변동금리 대출', direction: '▲ 부담 증가', detail: '주담대·신용대출 이자가 올라 현금흐름 관리가 중요해집니다.' },
      { asset: '성장주 / 부동산', direction: '▼ 압력', detail: '이자 비용 증가와 할인율 상승으로 밸류에이션 부담이 커집니다.' },
    ],
  },
  rateDown: {
    title: '기준금리 인하 / 유동성 공급기',
    badge: '완화 사이클',
    summary: '경기 둔화를 방어하기 위해 금리를 낮춰 기업의 투자와 소비를 촉진하는 시기입니다.',
    impacts: [
      { asset: '대출 이자 / 대환대출', direction: '▼ 부담 완화', detail: '고정금리 전환이나 갈아타기를 통해 이자 비용을 줄이기 좋습니다.' },
      { asset: '예·적금 금리', direction: '▼ 하락', detail: '예금 만기 후 재예치 시 금리가 낮아질 수 있어 장기 금리 고정 고려가 필요합니다.' },
      { asset: '주식 / 리츠 / 채권가격', direction: '▲ 우호적', detail: '시중 유동성 증가로 위험자산 및 기존 고금리 채권 가격이 상승하는 경향이 있습니다.' },
    ],
  },
  fxUp: {
    title: '원/달러 환율 상승 (원화 약세)',
    badge: '강달러 환경',
    summary: '1달러를 바꾸는 데 더 많은 원화가 필요한 상태로, 달러 가치가 높아진 상황입니다.',
    impacts: [
      { asset: '해외여행 · 해외직구', direction: '▲ 비용 증가', detail: '현지 체류비와 달러 결제 물품 가격이 원화 기준으로 비싸집니다.' },
      { asset: '미국 주식(환노출)', direction: '▲ 원화 환산 수익', detail: '보유한 달러 자산의 원화 평가액이 늘어나지만 신규 매수 단가는 높아집니다.' },
      { asset: '수출 기업 vs 수입 기업', direction: '명암 엇갈림', detail: '달러로 매출을 올리는 수출주는 유리하고 원자재 수입 비중이 높은 내수주는 비용이 증가합니다.' },
    ],
  },
  inflationUp: {
    title: '물가 상승 (인플레이션)',
    badge: '구매력 하락',
    summary: '생활비와 원자재 가격이 오르면서 현금 1만원으로 살 수 있는 물건의 양이 줄어드는 상태입니다.',
    impacts: [
      { asset: '단순 현금 보유', direction: '▼ 실질가치 하락', detail: '물가상승률(예: 3%)보다 낮은 이자를 받으면 실질 자산 가치가 감소합니다.' },
      { asset: '가격 전가력 있는 기업', direction: '● 방어력 양호', detail: '필수 소비재나 독점적 플랫폼처럼 제품 가격을 올려도 수요가 유지되는 기업이 유리합니다.' },
      { asset: '금리 정책 영향', direction: '▲ 인상 압력', detail: '물가가 잡히지 않으면 중앙은행이 금리 인하를 미루거나 인상을 검토하게 됩니다.' },
    ],
  },
};

export const MacroEconomyGuidePage = () => {
  const [scenario, setScenario] = useState<MacroScenarioKey>('rateUp');
  const current = SCENARIOS[scenario];

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <KnowledgeBreadcrumb subCategory="경제 / 주식" title="금리·환율·물가 경제지표 읽는 법" />
        <div>
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
            MACRO ECONOMY BASICS
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            금리·환율·물가 경제지표 읽는 법
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            뉴스 속 거시경제 지표가 실제로 내 월급, 대출 이자, 예·적금, 주식·환전 비용에 어떤 영향을 주는지 시나리오별로 살펴보세요.
          </p>
        </div>

        {/* 시나리오 선택기 */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {(
            [
              { key: 'rateUp', label: '📈 금리 인상' },
              { key: 'rateDown', label: '📉 금리 인하' },
              { key: 'fxUp', label: '💵 환율 상승' },
              { key: 'inflationUp', label: '🛒 물가 상승' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setScenario(tab.key)}
              aria-pressed={scenario === tab.key}
              className={`min-h-[44px] rounded-xl text-xs sm:text-sm font-bold border transition ${
                scenario === tab.key
                  ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 선택된 시나리오 상세 카드 */}
        <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50/50 p-5 sm:p-6 dark:border-blue-900/50 dark:bg-blue-950/20">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
              {current.badge}
            </span>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {current.title}
            </h2>
          </div>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{current.summary}</p>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
            {current.impacts.map((imp) => (
              <div
                key={imp.asset}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{imp.asset}</span>
                  <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400">{imp.direction}</span>
                </div>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{imp.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 핵심 경제 용어 요약표 */}
        <section className="mt-8">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-3">
            📰 경제 뉴스에 꼭 나오는 4대 핵심 지표
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                <tr>
                  <th scope="col" className="px-4 py-3 font-bold">지표명</th>
                  <th scope="col" className="px-4 py-3 font-bold">발표 기관</th>
                  <th scope="col" className="px-4 py-3 font-bold">쉬운 뜻과 확인 포인트</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">기준금리</td>
                  <td className="px-4 py-3">한국은행 금통위 / 미국 연준(FOMC)</td>
                  <td className="px-4 py-3">시중 은행의 예금·대출 금리를 움직이는 기준 닻 역할</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">CPI (소비자물가지수)</td>
                  <td className="px-4 py-3">통계청 / 미 노동부</td>
                  <td className="px-4 py-3">전년 동월 대비 장바구니 물가 상승률(통상 2% 내외를 안정 목표로 봄)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">원/달러 환율</td>
                  <td className="px-4 py-3">외환시장 실시간</td>
                  <td className="px-4 py-3">미 1달러와 교환되는 원화 가치(오르면 원화 약세, 내리면 원화 강세)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">국채 10년물 금리</td>
                  <td className="px-4 py-3">채권시장 실시간</td>
                  <td className="px-4 py-3">장기 경기 전망과 고정금리 주담대 산정에 직접 영향을 주는 장기 시장금리</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <ToolGuideArticle toolId="macro-economy-guide" />
      <AdBanner slotId="macro-economy-footer" />
    </div>
  );
};
