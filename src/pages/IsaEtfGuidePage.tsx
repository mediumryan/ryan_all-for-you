import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const ACCOUNT_COMPARISON = [
  {
    item: '과세 방식',
    normal: '배당·매매차익 각각 15.4% 원천징수 (손익통산 불가)',
    isa: '만기·해지 시 순이익 합산 후 비과세 한도 초과분만 9.9% 분리과세',
  },
  {
    item: '비과세 한도',
    normal: '없음 (국내 상장 해외 ETF 매매차익도 15.4%)',
    isa: '일반형 200만원 / 서민형(총급여 5천만원 이하 등) 400만원',
  },
  {
    item: '손익통산',
    normal: '불가능 (A에서 300만원 벌고 B에서 200만원 잃어도 300만원에 과세)',
    isa: '가능 (순이익 100만원에 대해서만 비과세 한도 적용)',
  },
  {
    item: '납입 한도',
    normal: '제한 없음',
    isa: '연간 2,000만원 (최대 총 1억원, 미사용 한도 이월 가능)',
  },
  {
    item: '의무 가입기간',
    normal: '없음 (언제든 출금 가능)',
    isa: '최소 3년 (원금 범위 내 중도 인출은 가능)',
  },
];

const ETF_GUIDE = [
  {
    title: '국내 상장 해외지수 ETF (예: TIGER/KODEX 미국S&P500)',
    pros: '원화로 편하게 매수 가능하고, 중개형 ISA 계좌 안에서 매매차익·배당 모두 비과세/9.9% 저율과세 혜택을 받습니다.',
    fit: '절세 계좌(ISA·연금저축)를 활용해 장기 적립식 투자를 하는 사회초년생에게 가장 유리합니다.',
  },
  {
    title: '미국 직투 ETF (예: SPY, VOO, QQQ)',
    pros: '운용보수가 매우 낮고 거래량이 풍부하며, 연간 250만원까지 매매차익 양도소득세 기본공제가 적용됩니다.',
    fit: 'ISA 납입 한도를 이미 채웠거나 달러 자산을 직접 보유하고 싶은 투자자에게 적합합니다.',
  },
];

export const IsaEtfGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="경제 / 주식" title="ISA 계좌 & ETF 절세 가이드" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              ISA &amp; ETF TAX-SAVING GUIDE • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              사회초년생 ISA 계좌 &amp; ETF 절세 가이드
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              같은 주식과 ETF를 사더라도 어떤 계좌에 담느냐에 따라 세금이 크게 달라집니다. 중개형 ISA가 왜 필수 절세 통장으로 불리는지, 그리고 ETF는 어떻게 골라야 하는지 핵심만 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 일반 계좌 vs 중개형 ISA 비교 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 일반 주식 계좌 vs 중개형 ISA 핵심 차이
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3 font-bold w-32">구분</th>
                  <th className="px-4 py-3 font-bold">일반 위탁계좌</th>
                  <th className="px-4 py-3 font-bold text-emerald-700 dark:text-emerald-400">중개형 ISA 계좌</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {ACCOUNT_COMPARISON.map((row) => (
                  <tr key={row.item} className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">{row.item}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row.normal}</td>
                    <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-100">{row.isa}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 2. 실제 세금 차이 예시 */}
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-3">
          <h2 className="text-base font-bold text-emerald-900 dark:text-emerald-200">
            💡 숫자로 보는 손익통산과 절세 효과 예시
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            3년 동안 국내 상장 미국 ETF에서 <strong>750만원 수익</strong>을 내고, 다른 펀드에서 <strong>150만원 손실</strong>이 발생해 최종 순이익이 <strong>600만원</strong>이라고 가정해 보겠습니다.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-slate-200 dark:border-slate-700 space-y-1">
              <div className="font-bold text-slate-500">일반 계좌 세금</div>
              <div className="text-lg font-extrabold text-slate-900 dark:text-white font-mono">1,155,000원</div>
              <p className="text-xs text-slate-500">손실 상계 없이 수익 750만원 전체에 15.4% 과세</p>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-4 border border-emerald-300 dark:border-emerald-700 space-y-1">
              <div className="font-bold text-emerald-600 dark:text-emerald-400">중개형 ISA 세금 (서민형 기준)</div>
              <div className="text-lg font-extrabold text-emerald-700 dark:text-emerald-300 font-mono">198,000원</div>
              <p className="text-xs text-slate-500">순이익 600만원 중 400만원 비과세, 초과 200만원만 9.9% 과세</p>
            </div>
          </div>
        </section>

        {/* 3. ETF 투자 선택 기준 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 국내 상장 ETF vs 미국 직투 ETF, 어디에 담을까?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ETF_GUIDE.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-2"
              >
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong className="text-slate-800 dark:text-slate-100">장점:</strong> {item.pros}
                </p>
                <p className="text-xs text-emerald-700 dark:text-emerald-300 leading-relaxed">
                  <strong>추천 대상:</strong> {item.fit}
                </p>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            ※ 참고: 중개형 ISA에서는 미국 증시에 상장된 해외 직투 ETF(SPY, VOO 등)는 매수할 수 없으며, 국내 증시에 상장된 해외지수 추종 ETF와 국내 주식·채권형 ETF만 거래할 수 있습니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="isa-etf-guide" />
    </div>
  );
};
