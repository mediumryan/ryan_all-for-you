import { useState } from 'react';
import { AdBanner } from '../../components/common/AdBanner';
import { calcSalaryNet } from '../../utils/jaTax';

type InputMode = 'annual' | 'monthly';

const ANNUAL_PRESETS = [300, 400, 500, 600, 700, 800, 1000];
const MONTHLY_PRESETS = [20, 25, 30, 40, 50];

export const SalaryNetPage = () => {
  const [mode, setMode] = useState<InputMode>('annual');
  const [annualMan, setAnnualMan] = useState<number>(500);
  const [monthlyMan, setMonthlyMan] = useState<number>(30);
  const [age40Plus, setAge40Plus] = useState<boolean>(false);
  const [hasSocialInsurance, setHasSocialInsurance] = useState<boolean>(true);

  const annualIncome =
    mode === 'annual'
      ? Math.round(Math.max(0, annualMan) * 10000)
      : Math.round(Math.max(0, monthlyMan) * 10000 * 12);

  const result = calcSalaryNet({ annualIncome, age40Plus, hasSocialInsurance });

  const fmt = (n: number) => `${Math.round(n).toLocaleString('ja-JP')}円`;
  const pct = (n: number) => `${(n * 100).toFixed(1)}%`;
  const share = (n: number) => (annualIncome > 0 ? `${Math.min(100, (n / annualIncome) * 100)}%` : '0%');

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            JAPANESE TAKE-HOME PAY CALCULATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            手取り計算ツール（年収・月給シミュレーション）
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            年収または月給から、社会保険料・所得税・住民税を差し引いた手取り額を概算します。
          </p>
        </div>

        {/* モード切替 */}
        <div
          className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-800"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'annual'}
            onClick={() => setMode('annual')}
            className={`min-h-[44px] rounded-xl text-xs font-bold transition sm:text-sm ${
              mode === 'annual'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            💼 年収から計算
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'monthly'}
            onClick={() => setMode('monthly')}
            className={`min-h-[44px] rounded-xl text-xs font-bold transition sm:text-sm ${
              mode === 'monthly'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            📅 月給から計算
          </button>
        </div>

        {mode === 'annual' ? (
          <div className="mt-6">
            <label
              htmlFor="salary-annual"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              年収（額面・賞与込み）
            </label>
            <div className="flex items-center gap-2">
              <input
                id="salary-annual"
                type="number"
                inputMode="numeric"
                min={0}
                step={10}
                value={annualMan || ''}
                onChange={(e) => setAnnualMan(Math.max(0, Number(e.target.value)))}
                className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-base font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <span className="shrink-0 text-sm font-bold text-slate-600 dark:text-slate-300">万円</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {ANNUAL_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAnnualMan(preset)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    annualMan === preset
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {preset}万円
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-6">
            <label
              htmlFor="salary-monthly"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              月給（額面・賞与なし）
            </label>
            <div className="flex items-center gap-2">
              <input
                id="salary-monthly"
                type="number"
                inputMode="numeric"
                min={0}
                step={1}
                value={monthlyMan || ''}
                onChange={(e) => setMonthlyMan(Math.max(0, Number(e.target.value)))}
                className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-base font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <span className="shrink-0 text-sm font-bold text-slate-600 dark:text-slate-300">万円</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {MONTHLY_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setMonthlyMan(preset)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    monthlyMan === preset
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  月{preset}万円
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
              年収換算：{fmt(annualIncome)}（月給×12か月）
            </p>
          </div>
        )}

        {/* 条件チェック */}
        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            <input
              type="checkbox"
              checked={age40Plus}
              onChange={(e) => setAge40Plus(e.target.checked)}
              className="h-4 w-4 accent-indigo-600"
            />
            <span>
              40歳以上（介護保険に加入）
              <span className="mt-0.5 block text-[10px] font-normal text-slate-500 dark:text-slate-400">
                40〜64歳は介護保険料率1.62%（本人折半）を加算
              </span>
            </span>
          </label>
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            <input
              type="checkbox"
              checked={hasSocialInsurance}
              onChange={(e) => setHasSocialInsurance(e.target.checked)}
              className="h-4 w-4 accent-indigo-600"
            />
            <span>
              会社の社会保険に加入している
              <span className="mt-0.5 block text-[10px] font-normal text-slate-500 dark:text-slate-400">
                健康保険・厚生年金・雇用保険を計算（未加入なら社会保険料0円）
              </span>
            </span>
          </label>
        </div>

        {/* 結果カード */}
        <div className="mt-7 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 p-5 text-white shadow-lg sm:p-6">
          <div className="flex flex-col justify-between gap-3 border-b border-white/20 pb-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs text-indigo-100">手取り（月額の目安）</span>
              <div className="mt-1 font-mono text-3xl font-black sm:text-4xl">
                {fmt(result.takeHomeMonthly)}
              </div>
              <div className="mt-1 text-xs text-indigo-100">
                年額 <span className="font-mono font-bold text-white">{fmt(result.takeHomeAnnual)}</span>
              </div>
            </div>
            <div className="rounded-xl bg-white/15 px-4 py-2 text-center backdrop-blur-sm">
              <div className="text-[10px] text-indigo-100">手取り率</div>
              <div className="font-mono text-2xl font-black">{pct(result.takeHomeRate)}</div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
            <div>
              <span className="text-indigo-200">額面（年収）</span>
              <div className="mt-0.5 font-mono text-sm font-bold">{fmt(result.annualIncome)}</div>
            </div>
            <div>
              <span className="text-indigo-200">社会保険料</span>
              <div className="mt-0.5 font-mono text-sm font-bold text-amber-200">
                −{fmt(result.socialInsuranceTotal)}
              </div>
            </div>
            <div>
              <span className="text-indigo-200">所得税（特別所得税込）</span>
              <div className="mt-0.5 font-mono text-sm font-bold text-rose-200">
                −{fmt(result.incomeTax.total)}
              </div>
            </div>
            <div>
              <span className="text-indigo-200">住民税</span>
              <div className="mt-0.5 font-mono text-sm font-bold text-rose-200">
                −{fmt(result.residentTaxTotal)}
              </div>
            </div>
          </div>
        </div>

        {/* 控除の内訳バー */}
        <div className="mt-6 space-y-3">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">控除の内訳（年額）</h2>
          <div>
            <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
              <span>手取り</span>
              <span className="font-mono font-bold text-slate-900 dark:text-white">
                {fmt(result.takeHomeAnnual)}（{pct(result.takeHomeRate)}）
              </span>
            </div>
            <div className="mt-1.5 flex h-4 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="h-full bg-emerald-500" style={{ width: share(result.takeHomeAnnual) }} />
              <div className="h-full bg-amber-400" style={{ width: share(result.socialInsuranceTotal) }} />
              <div className="h-full bg-rose-500" style={{ width: share(result.incomeTax.total) }} />
              <div className="h-full bg-indigo-500" style={{ width: share(result.residentTaxTotal) }} />
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" /> 手取り {pct(result.takeHomeRate)}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block h-2 w-2 rounded-full bg-amber-400" /> 社会保険料{' '}
                {pct(result.annualIncome > 0 ? result.socialInsuranceTotal / result.annualIncome : 0)}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block h-2 w-2 rounded-full bg-rose-500" /> 所得税{' '}
                {pct(result.annualIncome > 0 ? result.incomeTax.total / result.annualIncome : 0)}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block h-2 w-2 rounded-full bg-indigo-500" /> 住民税{' '}
                {pct(result.annualIncome > 0 ? result.residentTaxTotal / result.annualIncome : 0)}
              </span>
            </div>
          </div>
        </div>

        {/* 詳細テーブル */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
            計算の内訳（年額・概算）
          </div>
          <table className="w-full text-left text-xs">
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                  健康保険料（{(9.9).toFixed(2)}%）
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                  {fmt(result.healthInsurance)}
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                  子ども・子育て支援金（0.23%）
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                  {fmt(result.childSupport)}
                </td>
              </tr>
              {age40Plus && (
                <tr>
                  <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                    介護保険料（1.62%・40〜64歳）
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                    {fmt(result.nursingCare)}
                  </td>
                </tr>
              )}
              <tr>
                <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                  厚生年金保険料（18.3%）
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                  {fmt(result.employeesPension)}
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                  雇用保険料（労働者負担 0.5%）
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                  {fmt(result.employmentInsurance)}
                </td>
              </tr>
              <tr className="bg-slate-50 dark:bg-slate-800/40">
                <td className="px-4 py-2.5 font-bold text-slate-800 dark:text-slate-100">
                  社会保険料 合計
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                  {fmt(result.socialInsuranceTotal)}
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                  給与所得（収入 − 給与所得控除）
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                  {fmt(result.salaryIncome)}
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                  所得税の課税所得（基礎控除 {fmt(result.kisoKojo)} など）
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                  {fmt(result.incomeTaxable)}
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                  所得税（税率 {pct(result.incomeTax.rate)}）
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  {fmt(result.incomeTax.incomeTax)}
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                  復興特別所得税1.1%＋防衛特別所得税1.0%
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  {fmt(result.incomeTax.surcharge)}
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                  住民税 所得割（課税所得 {fmt(result.residentTaxable)} × 10%）
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  {fmt(result.residentIncomeLevy)}
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                  住民税 均等割4,000円＋森林環境税1,000円
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  {fmt(result.residentPerCapita)}
                </td>
              </tr>
              <tr className="bg-slate-50 dark:bg-slate-800/40">
                <td className="px-4 py-2.5 font-bold text-slate-800 dark:text-slate-100">
                  手取り（年額）／手取り（月額）
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  {fmt(result.takeHomeAnnual)} ／ {fmt(result.takeHomeMonthly)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 解説 */}
        <article className="mt-8 space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-800/30 dark:text-slate-300">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            💡 概算シミュレーションの前提（2027年1月時点）
          </h2>
          <p>
            •{' '}
            <strong className="text-slate-800 dark:text-slate-100">社会保険料率</strong>
            ：健康保険9.90%（協会けんぽ令和8年度の全国平均。都道府県別は9.21%〜10.55%）、子ども・子育て支援金0.23%（令和8年4月分から）、介護保険1.62%（40〜64歳）、厚生年金18.3%、雇用保険1.35%のうち労働者負担0.5%。健康保険・厚生年金・支援金・介護保険は会社と半分ずつ負担します。
          </p>
          <p>
            • 標準報酬月額は月収をそのまま当てはめて簡易計算しています（健康保険の上限139万円/月、厚生年金の上限65万円/月。厚生年金の上限は2027年9月から68万円に上がる予定です）。賞与は含みません。
          </p>
          <p>
            •{' '}
            <strong className="text-slate-800 dark:text-slate-100">所得税（令和9年分）</strong>
            ：給与所得控除は最低74万円、基礎控除は最大104万円（合計所得489万円以下）。税率は課税所得に応じて5%〜45%。復興特別所得税1.1%と防衛特別所得税1.0%（合計2.1%）を加算しています。
          </p>
          <p>
            •{' '}
            <strong className="text-slate-800 dark:text-slate-100">住民税（令和9年度）</strong>
            ：給与所得控除は最低74万円、基礎控除は43万円のまま（所得税と別基準）、所得割10%＋均等割4,000円＋森林環境税1,000円。調整控除や自治体独自の非課税基準は考慮していません。
          </p>
          <p>
            • 生命保険料控除・ふるさと納税・住宅ローン控除などの各種控除、iDeCo、サイドジョブの所得は含みません。実際の手取り額は勤務先の給与明細や住民税の決定通知でご確認ください。
          </p>
        </article>
      </div>

      <AdBanner slotId="ja-salary-net" />
    </div>
  );
};
