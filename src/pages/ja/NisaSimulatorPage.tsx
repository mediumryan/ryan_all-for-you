import { useState } from 'react';
import { AdBanner } from '../../components/common/AdBanner';
import {
  NISA_LIFETIME_LIMIT,
  NISA_SEICHO_ANNUAL_LIMIT,
  NISA_SEICHO_LIFETIME_LIMIT,
  NISA_TAX_RATE,
  NISA_TSUMITATE_ANNUAL_LIMIT,
  calcNisa,
} from '../../utils/jaTax';

const MONTHLY_PRESETS = [10000, 30000, 50000, 100000];
const YEARS_PRESETS = [5, 10, 15, 20, 30];
const RATE_PRESETS = [3, 5, 7];

export const NisaSimulatorPage = () => {
  const [monthly, setMonthly] = useState<number>(30000);
  const [years, setYears] = useState<number>(20);
  const [ratePct, setRatePct] = useState<number>(5);

  const result = calcNisa({
    monthlyAmount: monthly,
    years,
    annualReturnRate: ratePct,
  });

  const fmt = (n: number) => `${Math.round(n).toLocaleString('ja-JP')}円`;
  const fmtMan = (n: number) =>
    `${(n / 10000).toLocaleString('ja-JP', { maximumFractionDigits: 1 })}万円`;
  const principalPct = result.finalAmount > 0 ? result.principalShare * 100 : 0;
  const gainPct = result.finalAmount > 0 ? 100 - principalPct : 0;

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            NEW NISA TSUMITATE COMPOUND SIMULATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            新NISA つみたて複利シミュレーター
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            毎月の積立額・期間・想定利回りから、非課税運用の運用益と、課税口座との差（節税額20.315%）を計算します。
          </p>
        </div>

        {/* 入力 */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <label
              htmlFor="nisa-monthly"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              毎月の積立額
            </label>
            <div className="flex items-center gap-2">
              <input
                id="nisa-monthly"
                type="number"
                inputMode="numeric"
                min={0}
                step={1000}
                value={monthly || ''}
                onChange={(e) => setMonthly(Math.max(0, Number(e.target.value)))}
                className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-mono text-base font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <span className="shrink-0 text-sm font-bold text-slate-600 dark:text-slate-300">円</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {MONTHLY_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setMonthly(preset)}
                  className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                    monthly === preset
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {preset.toLocaleString('ja-JP')}円
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="nisa-years"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              積立期間
            </label>
            <div className="flex items-center gap-2">
              <input
                id="nisa-years"
                type="number"
                inputMode="numeric"
                min={1}
                max={50}
                step={1}
                value={years || ''}
                onChange={(e) => setYears(Math.min(50, Math.max(0, Number(e.target.value))))}
                className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-mono text-base font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <span className="shrink-0 text-sm font-bold text-slate-600 dark:text-slate-300">年</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {YEARS_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setYears(preset)}
                  className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                    years === preset
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {preset}年
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="nisa-rate"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              想定年率（期待リターン）
            </label>
            <div className="flex items-center gap-2">
              <input
                id="nisa-rate"
                type="number"
                inputMode="decimal"
                min={0}
                max={20}
                step={0.5}
                value={ratePct === 0 ? '' : ratePct}
                onChange={(e) => setRatePct(Math.min(20, Math.max(0, Number(e.target.value))))}
                className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-mono text-base font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <span className="shrink-0 text-sm font-bold text-slate-600 dark:text-slate-300">%</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {RATE_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setRatePct(preset)}
                  className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                    ratePct === preset
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  年{preset}%
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 結果カード */}
        <div className="mt-7 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 p-5 text-white shadow-lg sm:p-6">
          <span className="text-xs text-indigo-100">
            {years}年後の最終受取額（非課税・概算）
          </span>
          <div className="mt-1 font-mono text-3xl font-black sm:text-4xl">{fmt(result.finalAmount)}</div>
          <div className="mt-1 text-xs text-indigo-100">約 {fmtMan(result.finalAmount)}</div>

          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/20 pt-4 text-xs sm:grid-cols-4">
            <div>
              <span className="text-indigo-200">元本（積立合計）</span>
              <div className="mt-0.5 font-mono text-sm font-bold">{fmt(result.principal)}</div>
            </div>
            <div>
              <span className="text-indigo-200">運用益</span>
              <div className="mt-0.5 font-mono text-sm font-bold text-emerald-200">
                ＋{fmt(result.gain)}
              </div>
            </div>
            <div>
              <span className="text-indigo-200">非課税の節税額</span>
              <div className="mt-0.5 font-mono text-sm font-bold text-amber-200">
                ＋{fmt(result.taxSaving)}
              </div>
            </div>
            <div>
              <span className="text-indigo-200">課税口座なら…</span>
              <div className="mt-0.5 font-mono text-sm font-bold">{fmt(result.afterTaxAmount)}</div>
            </div>
          </div>
        </div>

        {/* 元本と運用益の内訳バー */}
        <div className="mt-6 space-y-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">最終受取額の内訳</h2>
          <div className="flex h-8 w-full overflow-hidden rounded-xl bg-slate-100 text-[11px] font-bold text-white dark:bg-slate-800">
            {result.finalAmount > 0 && (
              <>
                <div
                  className="flex h-full items-center justify-center bg-indigo-500"
                  style={{ width: `${principalPct}%` }}
                >
                  {principalPct >= 18 && `元本 ${principalPct.toFixed(1)}%`}
                </div>
                <div
                  className="flex h-full items-center justify-center bg-emerald-500"
                  style={{ width: `${gainPct}%` }}
                >
                  {gainPct >= 18 && `運用益 ${gainPct.toFixed(1)}%`}
                </div>
              </>
            )}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-2 w-2 rounded-full bg-indigo-500" /> 元本 {fmt(result.principal)}（
              {principalPct.toFixed(1)}%）
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" /> 運用益 {fmt(result.gain)}（
              {gainPct.toFixed(1)}%）
            </span>
          </div>
        </div>

        {/* 課税口座との比較 */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
            新NISA vs 一般の課税口座（運用益に20.315%課税）
          </div>
          <table className="w-full text-left text-xs">
            <thead className="text-[11px] text-slate-500 dark:text-slate-400">
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <th className="px-4 py-2 font-semibold">口座</th>
                <th className="px-4 py-2 text-right font-semibold">元本</th>
                <th className="px-4 py-2 text-right font-semibold">運用益</th>
                <th className="px-4 py-2 text-right font-semibold">税金</th>
                <th className="px-4 py-2 text-right font-semibold">受取額</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr className="bg-emerald-50/60 dark:bg-emerald-950/20">
                <td className="px-4 py-2.5 font-bold text-emerald-700 dark:text-emerald-300">新NISA</td>
                <td className="px-4 py-2.5 text-right font-mono text-slate-900 dark:text-white">
                  {fmt(result.principal)}
                </td>
                <td className="px-4 py-2.5 text-right font-mono text-slate-900 dark:text-white">
                  {fmt(result.gain)}
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  0円
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-bold text-emerald-700 dark:text-emerald-300">
                  {fmt(result.finalAmount)}
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-bold text-slate-700 dark:text-slate-200">課税口座</td>
                <td className="px-4 py-2.5 text-right font-mono text-slate-900 dark:text-white">
                  {fmt(result.principal)}
                </td>
                <td className="px-4 py-2.5 text-right font-mono text-slate-900 dark:text-white">
                  {fmt(result.gain)}
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-bold text-rose-600 dark:text-rose-400">
                  −{fmt(result.taxIfTaxed)}
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                  {fmt(result.afterTaxAmount)}
                </td>
              </tr>
              <tr className="bg-slate-50 dark:bg-slate-800/40">
                <td colSpan={4} className="px-4 py-2.5 font-bold text-slate-800 dark:text-slate-100">
                  新NISAの節税メリット（差額）
                </td>
                <td className="px-4 py-2.5 text-right font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  ＋{fmt(result.taxSaving)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 上限チェック */}
        {(result.exceedsTsumeateAnnual || result.exceedsLifetimeLimit) && (
          <div className="mt-4 space-y-2">
            {result.exceedsTsumeateAnnual && (
              <p className="rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs leading-relaxed text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
                ⚠️ 年間の積立額（{fmt(monthly * 12)}）が
                <strong>つみたて投資枠の年間上限（{fmt(NISA_TSUMITATE_ANNUAL_LIMIT)}）</strong>
                を超えています。超える分は成長投資枠（年{fmtMan(2_400_000)}・生涯{fmtMan(NISA_SEICHO_LIFETIME_LIMIT)}まで）や課税口座を検討してください。
              </p>
            )}
            {result.exceedsLifetimeLimit && (
              <p className="rounded-xl border border-rose-200 bg-rose-50/80 px-4 py-3 text-xs leading-relaxed text-rose-800 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-200">
                ⚠️ 元本の合計（{fmt(result.principal)}）が
                <strong>非課税保有限度額（生涯{fmtMan(NISA_LIFETIME_LIMIT)}）</strong>
                を超えています。新NISAで非課税で保有できるのは買付ベースで合計{fmtMan(NISA_LIFETIME_LIMIT)}までです。
              </p>
            )}
          </div>
        )}

        {/* 解説 */}
        <article className="mt-8 space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-800/30 dark:text-slate-300">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            💡 新NISAの制度と試算の前提（2027年1月時点）
          </h2>
          <p>
            •{' '}
            <strong className="text-slate-800 dark:text-slate-100">年間投資枠</strong>
            ：つみたて投資枠 {fmtMan(NISA_TSUMITATE_ANNUAL_LIMIT)}／年、成長投資枠 {fmtMan(NISA_SEICHO_ANNUAL_LIMIT)}／年
            （合計{fmtMan(NISA_TSUMITATE_ANNUAL_LIMIT + NISA_SEICHO_ANNUAL_LIMIT)}／年）。
          </p>
          <p>
            •{' '}
            <strong className="text-slate-800 dark:text-slate-100">非課税保有限度額</strong>
            ：生涯合計 {fmtMan(NISA_LIFETIME_LIMIT)}（うち成長投資枠は{fmtMan(NISA_SEICHO_LIFETIME_LIMIT)}まで）。
            売却すると買付額（簿価）分の枠が翌年以降に復活します。非課税保有期間は無期限です。
          </p>
          <p>
            •{' '}
            <strong className="text-slate-800 dark:text-slate-100">課税口座の税率</strong>
            ：上場株式・投資信託の運用益には{(NISA_TAX_RATE * 100).toFixed(3)}%（所得税15%＋復興特別所得税0.315%＋住民税5%）がかかります。新NISAならこの税金がかかりません。
          </p>
          <p>
            • 2027年1月からは0〜17歳もつみたて投資枠を使える「こどもNISA」（年60万円・生涯600万円）が始まりました。令和9年度税制改正大綱（2026年12月18日）では、大人の年間枠・生涯枠・20.315%の税率は変わらず、つみたて投資枠の対象ETF拡大や暗号資産ETFの除外などが示されています。
          </p>
          <p>
            • 試算の前提：毎月末に積立、年率を12で割った月次複利で計算し、手数料・税金（NISA口座は非課税）・価格変動は考慮していません。実際の運用成果は変動し、元本を下回る可能性があります。
          </p>
        </article>
      </div>

      <AdBanner slotId="ja-nisa-simulator" />
    </div>
  );
};
