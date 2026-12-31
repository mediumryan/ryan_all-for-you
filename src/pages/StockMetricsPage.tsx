import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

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
              STOCK VALUATION &amp; FUNDAMENTAL BASICS • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              주식 재무지표(PER·PBR·ROE) 완벽 정리: 싼 주식을 고르는 눈 기르기
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-7">
              주식을 처음 시작할 때 가장 많이 듣는 조언 중 하나가 “좋은 기업을 싸게 사라”는 말입니다. 하지만 막상 증권사 앱을 열어보면 주가가 1만 원인 종목이 10만 원인 종목보다 싼 것인지, 아니면 반대로 10만 원짜리가 오히려 저평가된 것인지 감이 잡히지 않습니다. 주가라는 숫자 하나만으로는 기업의 진짜 덩치와 수익력을 알 수 없기 때문입니다. 이때 기업의 실적과 자산, 수익성을 한눈에 비교해 주는 나침반이 바로 PER, PBR, ROE, 배당수익률 같은 재무지표입니다.
            </p>
          </header>
        </div>

        {/* 1. PER과 PBR */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 이익 대비 가격(PER)과 자산 대비 가격(PBR)의 진짜 의미
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            가장 먼저 살펴볼 <strong>PER(주가수익비율)</strong>은 ‘현재 주가 ÷ 주당순이익(EPS)’으로 계산하며, 회사가 1년에 벌어들이는 순이익에 비해 주가가 몇 배로 거래되고 있는지를 보여줍니다. 쉽게 비유하자면 1년에 순이익 1억 원을 내는 동네 카페를 10억 원에 인수한다면 PER은 10배가 됩니다. 투자한 원금을 순이익만으로 회수하는 데 10년이 걸린다는 뜻이죠. 일반적으로 PER이 10배 이하라면 시장에서 저평가되었다고 보기도 하지만, AI나 바이오처럼 앞으로 이익이 폭발적으로 커질 것으로 기대되는 성장 산업은 미래 수익이 미리 반영되어 PER 30배 이상에서도 활발히 거래됩니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            반면 <strong>PBR(주가순자산비율)</strong>은 ‘현재 주가 ÷ 주당순자산(BPS)’으로, 회사가 당장 영업을 멈추고 모든 빚을 갚은 뒤 남는 순수한 자산(청산가치)과 비교해 주가가 몇 배인지 측정합니다. PBR이 1배 미만이라는 것은 회사가 보유한 건물, 현금, 설비 등을 모두 팔아 나눈 가치보다도 주식시장에서 평가받는 시가총액이 더 낮다는 의미입니다. 그래서 전통적으로 PBR 1배 미만은 대표적인 저평가 신호로 꼽히곤 합니다.
          </p>
        </section>

        {/* 2. ROE와 배당수익률 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 자본 효율성(ROE)과 현금 보상(배당수익률)을 함께 봐야 하는 이유
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            아무리 PER과 PBR이 낮아 보여도 회사 자체가 돈을 효율적으로 굴리지 못한다면 주가는 좀처럼 오르지 않습니다. 이를 확인하는 핵심 지표가 바로 <strong>ROE(자기자본이익률)</strong>입니다. ROE는 ‘당기순이익 ÷ 자기자본 × 100’으로 계산하며, 주주가 맡긴 자본을 활용해 기업이 1년 동안 몇 %의 이익을 냈는지 보여줍니다. 시중 예금 금리가 연 3%대인데 어떤 기업의 ROE가 2%에 불과하다면, 주주 입장에서는 그 기업에 돈을 맡기는 것보다 은행에 넣어두는 편이 나은 셈입니다. 따라서 최소한 시중 금리를 웃돌고, 꾸준히 10~15% 이상의 ROE를 유지하는 기업이 자본 효율성이 뛰어난 우량주로 평가받습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            여기에 <strong>배당수익률(주당배당금 ÷ 현재 주가 × 100)</strong>까지 더하면 기업이 주주에게 현금을 얼마나 성실히 돌려주는지 가늠할 수 있습니다. 은행주나 통신주, 리츠(REITs)처럼 성장은 완만하지만 현금흐름이 탄탄한 기업들은 배당수익률이 4~6%대에 달해 예금 금리와 비교하며 투자 매력을 따지기에 좋습니다.
          </p>
        </section>

        {/* 3. 업종별 수치 비교표 & 흔한 함정 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 숫자만 보고 투자했다가 빠지기 쉬운 ‘가짜 저평가’ 함정
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            초보 투자자가 가장 많이 하는 실수는 “PER 5배, PBR 0.4배니까 무조건 싸다”며 섣불리 매수 버튼을 누르는 것입니다. 예를 들어 어떤 제조 기업이 본업에서 돈을 번 것이 아니라 보유하던 사옥이나 공장을 매각해 일회성 처분이익이 크게 잡혔다면, 그해 PER은 비정상적으로 낮아 보입니다. 또한 반도체나 해운 같은 경기민감주는 업황이 최고조에 달해 이익이 정점을 찍을 때 오히려 PER이 가장 낮게 나타나는데, 이때 싸 보인다고 들어갔다가 업황이 꺾이면서 주가 하락을 맞는 경우도 흔합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            PBR 역시 마찬가지입니다. 사양 산업에 속해 매년 적자가 쌓이거나 ROE가 계속 떨어지는 기업은 PBR이 0.5배 이하라도 주가가 제자리를 맴도는 이른바 ‘가치 함정’에 빠지기 쉽습니다. 배당수익률 또한 배당금을 늘려서 높아진 것이 아니라 주가가 반토막 나면서 분모가 작아져 높아 보이는 착시가 있을 수 있으므로, 반드시 최근 3~5년간의 실적 추이와 부채비율을 함께 점검해야 합니다.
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

        {/* 4. 실전 요약 */}
        <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-800/40 space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            4. 실전 종목 분석, 이 순서대로만 확인해 보세요
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            재무지표는 어느 하나만 떼어놓고 볼 때보다 서로 맞물려 해석할 때 비로소 빛을 발합니다. 관심 있는 종목을 발견했다면 먼저 최근 3년 이상 <strong>ROE가 10% 안팎으로 꾸준히 유지</strong>되고 있는지 확인해 본업의 경쟁력을 검증하세요. 그다음 <strong>같은 업종 내 경쟁사 평균 PER 및 해당 기업의 과거 5년 PER 밴드</strong>와 비교해 현재 주가에 과도한 거품이 끼지 않았는지 살펴봅니다. 마지막으로 <strong>PBR과 부채비율</strong>을 함께 점검해 빚에 의존한 수익이 아닌지 확인한다면, 단기 테마에 흔들리지 않는 훨씬 단단한 투자 기준을 세울 수 있습니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="stock-metrics" />
    </div>
  );
};
