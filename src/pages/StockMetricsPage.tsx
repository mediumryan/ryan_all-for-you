import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const METRICS = [
  {
    code: 'PER',
    name: '주가수익비율 (Price Earning Ratio)',
    formula: '주가 ÷ 주당순이익(EPS)',
    meaning: '회사가 1년 동안 벌어들이는 순이익에 비해 현재 주가가 몇 배로 거래되고 있는지를 나타냅니다.',
    guideline: '일반적으로 10배 이하면 저평가, 10~20배는 적정 수준으로 보지만 IT·바이오 같은 성장주는 30배 이상도 흔합니다.',
    caution: '부동산 매각 등 일회성 이익 때문에 일시적으로 PER이 낮아 보이는 "가짜 저평가"를 조심해야 합니다.',
    accent: 'border-indigo-200 bg-indigo-50/60 dark:border-indigo-900/50 dark:bg-indigo-950/20',
    badge: 'bg-indigo-600',
  },
  {
    code: 'PBR',
    name: '주가순자산비율 (Price Book-value Ratio)',
    formula: '주가 ÷ 주당순자산(BPS)',
    meaning: '회사의 모든 빚을 갚고 남은 순자산(청산가치)에 비해 주가가 몇 배인지 보여줍니다.',
    guideline: 'PBR 1배 미만은 회사 장부상 순자산 가치보다 시가총액이 낮다는 뜻으로 대표적인 저평가 신호로 여겨집니다.',
    caution: '수익성(ROE)이 계속 떨어지는 사양 산업은 PBR이 0.5배 이하라도 주가가 오르지 않는 가치 함정에 빠질 수 있습니다.',
    accent: 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-900/50 dark:bg-emerald-950/20',
    badge: 'bg-emerald-600',
  },
  {
    code: 'ROE',
    name: '자기자본이익률 (Return On Equity)',
    formula: '당기순이익 ÷ 자기자본 × 100',
    meaning: '주주의 돈(자기자본)을 굴려 1년에 몇 %의 이익을 냈는지 보여주는 수익성 지표입니다.',
    guideline: '최소 시중 예금 금리보다 높아야 하며, 꾸준히 10~15% 이상을 유지하면 돈을 잘 버는 우량 기업으로 평가받습니다.',
    caution: '빚(부채)을 과도하게 끌어다 써도 자기자본이 작아져 ROE가 높게 나올 수 있으므로 부채비율과 함께 봐야 합니다.',
    accent: 'border-amber-200 bg-amber-50/60 dark:border-amber-900/50 dark:bg-amber-950/20',
    badge: 'bg-amber-600',
  },
  {
    code: '배당수익률',
    name: '배당수익률 (Dividend Yield)',
    formula: '주당배당금 ÷ 현재 주가 × 100',
    meaning: '현재 주가로 주식을 샀을 때 1년 동안 배당금으로 돌려받는 현금 수익률입니다.',
    guideline: '금융주·통신주·리츠 등 배당주는 보통 4~6%대 이상을 보이며, 예금 금리와 비교해 투자 매력을 판단합니다.',
    caution: '배당수익률이 유독 높다면 배당을 많이 줘서가 아니라 주가가 급락해서일 수도 있으니 배당 지속 가능성을 확인하세요.',
    accent: 'border-rose-200 bg-rose-50/60 dark:border-rose-900/50 dark:bg-rose-950/20',
    badge: 'bg-rose-600',
  },
];

const EXAMPLE_CASES = [
  {
    type: '전통 가치주 (예: 은행·자동차)',
    per: '6~8배',
    pbr: '0.5~0.8배',
    roe: '8~11%',
    dividend: '4.5~6.0%',
    summary: '이익과 자산 대비 주가가 싸고 배당이 두둑하지만, 폭발적인 주가 성장보다는 안정적인 현금흐름에 초점이 맞춰집니다.',
  },
  {
    type: '고성장 기술주 (예: AI·소프트웨어)',
    per: '30~50배+',
    pbr: '5~10배+',
    roe: '18~25%',
    dividend: '0~0.5%',
    summary: '당장의 순이익보다 미래 시장 지배력과 높은 성장률에 프리미엄이 붙어 PER·PBR이 높게 형성됩니다.',
  },
  {
    type: '경기민감주 (예: 반도체·해운)',
    per: '호황기 5배 / 불황기 적자',
    pbr: '1.0~2.0배',
    roe: '변동폭 큼',
    dividend: '1~3%',
    summary: '실적이 정점일 때 오히려 PER이 가장 낮아 보이므로, 경기 사이클에서는 PER보다 PBR 밴드를 보는 편이 정확합니다.',
  },
];

export const StockMetricsPage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="경제 / 주식" title="주식 재무지표(PER·PBR·ROE)" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              STOCK VALUATION &amp; FUNDAMENTAL BASICS • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              주식 재무지표(PER·PBR·ROE) 완벽 정리
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              기업의 주가가 지금 싼지 비싼지 판단할 때 가장 먼저 확인해야 하는 4가지 핵심 재무지표의 뜻, 해석 기준, 그리고 초보자가 자주 빠지는 함정까지 알기 쉽게 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 핵심 지표 4가지 정리 */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 꼭 알아야 할 주식 기초 지표 4가지
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {METRICS.map((item) => (
              <div key={item.code} className={`rounded-2xl border p-5 space-y-3 ${item.accent}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold text-white ${item.badge}`}>
                    {item.code}
                  </span>
                  <code className="text-[11px] font-mono text-slate-600 dark:text-slate-300">
                    {item.formula}
                  </code>
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.name}</h3>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{item.meaning}</p>
                <div className="rounded-xl bg-white/80 dark:bg-slate-900/70 p-3 space-y-1.5 text-xs">
                  <p className="text-slate-700 dark:text-slate-200">
                    <strong className="text-slate-900 dark:text-white">해석 기준:</strong> {item.guideline}
                  </p>
                  <p className="text-rose-700 dark:text-rose-300">
                    <strong>주의할 함정:</strong> {item.caution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. 업종·유형별 수치 예시 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 기업 유형별 지표는 이렇게 다르게 나타납니다
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            절대적인 숫자 하나만 보고 판단하기보다, 같은 업종 내 경쟁사 평균이나 해당 기업의 과거 3~5년 평균과 비교하는 것이 핵심입니다.
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3 font-bold">기업 유형</th>
                  <th className="px-4 py-3 font-bold">PER</th>
                  <th className="px-4 py-3 font-bold">PBR</th>
                  <th className="px-4 py-3 font-bold">ROE</th>
                  <th className="px-4 py-3 font-bold">배당수익률</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {EXAMPLE_CASES.map((row) => (
                  <tr key={row.type} className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">
                      <div>{row.type}</div>
                      <p className="mt-1 text-[11px] font-normal text-slate-500 dark:text-slate-400">
                        {row.summary}
                      </p>
                    </td>
                    <td className="px-4 py-3 font-mono text-indigo-600 dark:text-indigo-400 whitespace-nowrap">
                      {row.per}
                    </td>
                    <td className="px-4 py-3 font-mono text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                      {row.pbr}
                    </td>
                    <td className="px-4 py-3 font-mono text-amber-600 dark:text-amber-400 whitespace-nowrap">
                      {row.roe}
                    </td>
                    <td className="px-4 py-3 font-mono text-rose-600 dark:text-rose-400 whitespace-nowrap">
                      {row.dividend}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. 실전 읽는 순서 */}
        <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-2.5">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            💡 초보자를 위한 재무지표 3단계 확인 순서
          </h2>
          <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <li>
              <strong>ROE가 10% 이상 꾸준히 유지되는지</strong> 먼저 확인해 돈을 잘 버는 기업인지 거릅니다.
            </li>
            <li>
              <strong>같은 업종 평균 PER과 비교</strong>해 현재 주가에 기대감이 과도하게 반영되지 않았는지 봅니다.
            </li>
            <li>
              <strong>PBR과 부채비율</strong>을 함께 확인해 재무적으로 튼튼한지 점검한 뒤 투자 판단을 내립니다.
            </li>
          </ol>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="stock-metrics" />
    </div>
  );
};
