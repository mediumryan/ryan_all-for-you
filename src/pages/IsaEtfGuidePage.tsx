import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

type IsaType = 'general' | 'lowIncome';

export const IsaEtfGuidePage = () => {
  const [isaType, setIsaType] = useState<IsaType>('general');
  const [totalGainMan, setTotalGainMan] = useState<number>(600); // 3년간 순이익 600만원 가정
  const [lossOffsetMan, setLossOffsetMan] = useState<number>(150); // 다른 종목 손실 150만원

  // 일반 계좌는 손익통산이 안 되므로 수익 난 금액(totalGainMan + lossOffsetMan) 전체에 15.4% 과세
  const grossProfitWon = (totalGainMan + lossOffsetMan) * 10000;
  const normalAccountTax = Math.floor(grossProfitWon * 0.154);

  // 중개형 ISA는 손익통산 후 순이익(totalGainMan) 기준으로 비과세 한도 차감, 초과분 9.9% 분리과세
  const netProfitWon = Math.max(0, totalGainMan * 10000);
  const taxFreeLimitWon = isaType === 'lowIncome' ? 4_000_000 : 2_000_000;
  const taxableIsaWon = Math.max(0, netProfitWon - taxFreeLimitWon);
  const isaAccountTax = Math.floor(taxableIsaWon * 0.099);

  const savedTax = Math.max(0, normalAccountTax - isaAccountTax);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <KnowledgeBreadcrumb subCategory="경제 / 주식" title="ISA 계좌 & ETF 절세 가이드" />
        <div>
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            ISA &amp; ETF TAX-SAVING GUIDE
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            사회초년생 ISA 계좌 &amp; ETF 절세 가이드
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            일반 주식 계좌와 중개형 ISA 계좌의 세금 차이를 직접 시뮬레이션하고, 국내·미국 지수 ETF 투자 기초를 확인하세요.
          </p>
        </div>

        {/* ISA 절세 시뮬레이터 */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/30 space-y-5">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            🧮 일반 계좌 vs 중개형 ISA 예상 세금 비교 시뮬레이터
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                ISA 가입 유형
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setIsaType('general')}
                  aria-pressed={isaType === 'general'}
                  className={`min-h-[42px] rounded-xl text-xs font-bold border transition ${
                    isaType === 'general'
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  일반형 (200만)
                </button>
                <button
                  type="button"
                  onClick={() => setIsaType('lowIncome')}
                  aria-pressed={isaType === 'lowIncome'}
                  className={`min-h-[42px] rounded-xl text-xs font-bold border transition ${
                    isaType === 'lowIncome'
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  서민형 (400만)
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="isa-net-gain" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                3년간 과세 대상 순이익 (만원)
              </label>
              <input
                id="isa-net-gain"
                type="number"
                inputMode="numeric"
                value={totalGainMan || ''}
                onChange={(e) => setTotalGainMan(Math.max(0, Number(e.target.value)))}
                step={50}
                className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label htmlFor="isa-loss-offset" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                타 종목·펀드 손실 상계액 (만원)
              </label>
              <input
                id="isa-loss-offset"
                type="number"
                inputMode="numeric"
                value={lossOffsetMan || ''}
                onChange={(e) => setLossOffsetMan(Math.max(0, Number(e.target.value)))}
                step={50}
                className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-white p-4 border border-slate-200 dark:bg-slate-900 dark:border-slate-700">
              <span className="text-xs text-slate-500">일반 계좌 예상 세금 (15.4%)</span>
              <div className="mt-1 text-2xl font-black font-mono text-rose-600 dark:text-rose-400">
                {normalAccountTax.toLocaleString()}원
              </div>
              <p className="mt-1 text-[11px] text-slate-400">손실 상계 불가 · 이익분 전체 과세</p>
            </div>

            <div className="rounded-2xl bg-white p-4 border border-slate-200 dark:bg-slate-900 dark:border-slate-700">
              <span className="text-xs text-slate-500">중개형 ISA 예상 세금 (9.9%)</span>
              <div className="mt-1 text-2xl font-black font-mono text-blue-600 dark:text-blue-400">
                {isaAccountTax.toLocaleString()}원
              </div>
              <p className="mt-1 text-[11px] text-slate-400">
                {(taxFreeLimitWon / 10000).toLocaleString()}만원 비과세 + 손익통산 적용
              </p>
            </div>

            <div className="rounded-2xl bg-emerald-600 p-4 text-white shadow-md">
              <span className="text-xs text-emerald-100">ISA 활용 절세 금액</span>
              <div className="mt-1 text-2xl font-black font-mono">
                +{savedTax.toLocaleString()}원 절약
              </div>
              <p className="mt-1 text-[11px] text-emerald-100">의무가입기간 3년 유지 해지 기준</p>
            </div>
          </div>
        </section>

        {/* 비교표 */}
        <section className="mt-8 space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            📋 일반 계좌 vs 중개형 ISA 핵심 비교
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                <tr>
                  <th scope="col" className="px-4 py-3 font-bold">비교 항목</th>
                  <th scope="col" className="px-4 py-3 font-bold">일반 위탁 계좌</th>
                  <th scope="col" className="px-4 py-3 font-bold">중개형 ISA 계좌</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">배당 · 국내상장 해외ETF 과세</td>
                  <td className="px-4 py-3">15.4% 원천징수</td>
                  <td className="px-4 py-3 font-semibold text-emerald-600 dark:text-emerald-400">200~400만원 비과세 후 9.9% 분리과세</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">손익통산 여부</td>
                  <td className="px-4 py-3">불가 (이익 난 종목만 과세)</td>
                  <td className="px-4 py-3 font-semibold text-emerald-600 dark:text-emerald-400">가능 (전체 순이익 기준 과세)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">서민형 가입 요건</td>
                  <td className="px-4 py-3">제한 없음</td>
                  <td className="px-4 py-3">직전 연도 총급여 5,000만원 이하 (종합소득 3,800만원 이하)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">납입 한도 &amp; 의무 기간</td>
                  <td className="px-4 py-3">제한 없음</td>
                  <td className="px-4 py-3">연 2,000만원 (최대 1억원) · 최소 3년 유지</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">추천 투자 상품</td>
                  <td className="px-4 py-3">미국 직투 주식·ETF</td>
                  <td className="px-4 py-3">국내 상장 미국 S&amp;P500·나스닥100 ETF, 고배당주</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <ToolGuideArticle toolId="isa-etf-guide" />
      <AdBanner slotId="isa-etf-footer" />
    </div>
  );
};
