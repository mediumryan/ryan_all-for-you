import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const SAMPLE_PRESETS = [
  { label: '저평가 가치주 예시', price: 50000, eps: 6500, bps: 72000, dividend: 1800 },
  { label: '고성장 기술주 예시', price: 120000, eps: 4000, bps: 25000, dividend: 300 },
  { label: '고배당 금융주 예시', price: 64000, eps: 9200, bps: 110000, dividend: 3600 },
];

export const StockMetricsPage = () => {
  const [price, setPrice] = useState<number>(65000);
  const [eps, setEps] = useState<number>(5200); // 주당순이익
  const [bps, setBps] = useState<number>(58000); // 주당순자산
  const [dividend, setDividend] = useState<number>(1500); // 주당배당금

  const per = eps > 0 ? price / eps : null;
  const pbr = bps > 0 ? price / bps : null;
  const roe = bps > 0 ? (eps / bps) * 100 : null;
  const dividendYield = price > 0 ? (dividend / price) * 100 : 0;

  const getPerComment = (val: number | null) => {
    if (val === null) return { badge: '적자 기업', color: 'text-rose-600 dark:text-rose-400', desc: 'EPS가 0 이하인 적자 상태라 PER 산출이 어렵습니다.' };
    if (val < 10) return { badge: '이익 대비 저평가 구간', color: 'text-emerald-600 dark:text-emerald-400', desc: '순이익 대비 주가가 낮은 편입니다. 일회성 이익인지 업종 평균과 비교해 보세요.' };
    if (val <= 20) return { badge: '적정·평균 구간', color: 'text-blue-600 dark:text-blue-400', desc: '일반적인 제조·우량 기업에서 자주 보이는 균형 잡힌 구간입니다.' };
    return { badge: '고평가 / 성장 기대 반영', color: 'text-amber-600 dark:text-amber-400', desc: '미래 성장 기대감이 크게 반영된 구간입니다. 높은 ROE·매출 성장률이 뒷받침되는지 확인하세요.' };
  };

  const getPbrComment = (val: number | null) => {
    if (val === null) return '자본잠식 등 BPS 확인 필요';
    if (val < 1) return '청산가치(순자산)보다 낮은 가격에 거래 중';
    if (val <= 2) return '순자산 대비 무난한 밸류에이션';
    return '무형자산·브랜드·성장성이 높게 평가되는 구간';
  };

  const perInfo = getPerComment(per);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <KnowledgeBreadcrumb subCategory="경제 / 주식" title="주식 재무지표(PER·PBR·ROE)" />
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            STOCK VALUATION &amp; FUNDAMENTAL BASICS
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            주식 재무지표(PER·PBR·ROE) 계산 &amp; 해석기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            현재 주가와 EPS·BPS·배당금을 입력하면 핵심 가치평가 지표를 계산하고 초보자 눈높이에서 해석해 드립니다.
          </p>
        </div>

        {/* 예시 프리셋 */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">빠른 예시 적용:</span>
          {SAMPLE_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setPrice(preset.price);
                setEps(preset.eps);
                setBps(preset.bps);
                setDividend(preset.dividend);
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 transition"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* 입력 폼 */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="stock-price" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              현재 주가 (원)
            </label>
            <input
              id="stock-price"
              type="number"
              inputMode="numeric"
              value={price || ''}
              onChange={(e) => setPrice(Math.max(0, Number(e.target.value)))}
              step={1000}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base sm:text-sm font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="stock-eps" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              EPS 주당순이익 (원)
            </label>
            <input
              id="stock-eps"
              type="number"
              inputMode="numeric"
              value={eps}
              onChange={(e) => setEps(Number(e.target.value))}
              step={500}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base sm:text-sm font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="stock-bps" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              BPS 주당순자산 (원)
            </label>
            <input
              id="stock-bps"
              type="number"
              inputMode="numeric"
              value={bps}
              onChange={(e) => setBps(Number(e.target.value))}
              step={1000}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base sm:text-sm font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="stock-dividend" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              연간 주당배당금 (원)
            </label>
            <input
              id="stock-dividend"
              type="number"
              inputMode="numeric"
              value={dividend || ''}
              onChange={(e) => setDividend(Math.max(0, Number(e.target.value)))}
              step={100}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base sm:text-sm font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>

        {/* 4대 지표 결과 카드 */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <span className="text-xs font-semibold text-slate-500">PER (주가수익비율)</span>
            <div className="mt-1 text-2xl font-black font-mono text-slate-900 dark:text-white">
              {per !== null ? `${per.toFixed(2)}배` : 'N/A (적자)'}
            </div>
            <div className={`mt-1 text-xs font-bold ${perInfo.color}`}>{perInfo.badge}</div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <span className="text-xs font-semibold text-slate-500">PBR (주가순자산비율)</span>
            <div className="mt-1 text-2xl font-black font-mono text-slate-900 dark:text-white">
              {pbr !== null ? `${pbr.toFixed(2)}배` : 'N/A'}
            </div>
            <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{getPbrComment(pbr)}</div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <span className="text-xs font-semibold text-slate-500">ROE (자기자본이익률)</span>
            <div className="mt-1 text-2xl font-black font-mono text-indigo-600 dark:text-indigo-400">
              {roe !== null ? `${roe.toFixed(2)}%` : 'N/A'}
            </div>
            <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              {roe !== null && roe >= 10 ? '자본 효율이 양호한 수준 (10%↑)' : '수익성 개선 여부 확인 필요'}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <span className="text-xs font-semibold text-slate-500">배당수익률</span>
            <div className="mt-1 text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
              {dividendYield.toFixed(2)}%
            </div>
            <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              1,000만원 투자 시 세전 연 {Math.round(10_000_000 * (dividendYield / 100)).toLocaleString()}원
            </div>
          </div>
        </div>

        {/* 종합 해석 및 업종별 참고 기준표 */}
        <div className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4 text-xs text-indigo-950 dark:border-indigo-900/50 dark:bg-indigo-950/30 dark:text-indigo-200">
          <strong>📊 입력값 요약 해석:</strong> {perInfo.desc}
        </div>

        <section className="mt-8">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-3">
            📘 한눈에 보는 재무지표 공식 &amp; 체크 기준표
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                <tr>
                  <th scope="col" className="px-4 py-3 font-bold">지표</th>
                  <th scope="col" className="px-4 py-3 font-bold">계산식</th>
                  <th scope="col" className="px-4 py-3 font-bold">핵심 의미</th>
                  <th scope="col" className="px-4 py-3 font-bold">참고 기준</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">PER</td>
                  <td className="px-4 py-3 font-mono">주가 ÷ EPS</td>
                  <td className="px-4 py-3">순이익으로 본전 회수 기간(년)</td>
                  <td className="px-4 py-3">동종 업계 평균 대비 낮을수록 유리</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">PBR</td>
                  <td className="px-4 py-3 font-mono">주가 ÷ BPS</td>
                  <td className="px-4 py-3">보유 순자산 대비 주가 수준</td>
                  <td className="px-4 py-3">1.0배 미만이면 자산가치 이하</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">ROE</td>
                  <td className="px-4 py-3 font-mono">EPS ÷ BPS × 100</td>
                  <td className="px-4 py-3">자기자본 대비 이익 창출 능력</td>
                  <td className="px-4 py-3">시중 금리보다 높은 10~15% 이상 선호</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">배당수익률</td>
                  <td className="px-4 py-3 font-mono">배당금 ÷ 주가 × 100</td>
                  <td className="px-4 py-3">주가 대비 연간 현금 배당 비율</td>
                  <td className="px-4 py-3">배당성향(과도한 배당 여부) 함께 확인</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <ToolGuideArticle toolId="stock-metrics" />
      <AdBanner slotId="stock-metrics-footer" />
    </div>
  );
};
