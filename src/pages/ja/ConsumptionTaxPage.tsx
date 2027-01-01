import { useState } from 'react';
import { AdBanner } from '../../components/common/AdBanner';

type Direction = 'excluded-to-included' | 'included-to-excluded';
type TaxRateKey = '10' | '8' | '1';

const RATE_OPTIONS: { key: TaxRateKey; label: string; note: string }[] = [
  { key: '10', label: '10%', note: '標準税率' },
  { key: '8', label: '8%', note: '軽減税率（飲食料品・新聞）' },
  { key: '1', label: '1%', note: '2027年4月〜 飲食料品' },
];

const AMOUNT_PRESETS = [100, 500, 1000, 3000, 5000, 10000];
const FOOD_PRESETS = [30000, 50000, 60000, 80000, 100000];

/** 飲食料品の消費税率引下げ（8% → 1%）による節約率 = 1 − 1.01 / 1.08 */
const FOOD_SAVING_RATIO = 1 - 1.01 / 1.08;

export const ConsumptionTaxPage = () => {
  const [direction, setDirection] = useState<Direction>('excluded-to-included');
  const [rateKey, setRateKey] = useState<TaxRateKey>('10');
  const [amount, setAmount] = useState<number>(1000);
  const [monthlyFood, setMonthlyFood] = useState<number>(60000);

  const rate = Number(rateKey) / 100;
  const base = Math.max(0, amount);

  let taxExcluded: number;
  let taxAmount: number;
  let taxIncluded: number;

  if (direction === 'excluded-to-included') {
    taxExcluded = base;
    taxAmount = Math.floor(base * rate);
    taxIncluded = base + taxAmount;
  } else {
    taxIncluded = base;
    taxExcluded = Math.floor(base / (1 + rate));
    taxAmount = base - taxExcluded;
  }

  const comparison = (['10', '8', '1'] as TaxRateKey[]).map((key) => {
    const r = Number(key) / 100;
    if (direction === 'excluded-to-included') {
      const tax = Math.floor(base * r);
      return { key, tax, total: base + tax };
    }
    const excluded = Math.floor(base / (1 + r));
    return { key, tax: base - excluded, total: base, excluded };
  });

  // 食費の節約額シミュレーション（税込価格が税率引下げに合わせて下がると仮定）
  const food = Math.max(0, monthlyFood);
  const monthlySaving = food * FOOD_SAVING_RATIO;
  const annualSaving = monthlySaving * 12;
  const twoYearSaving = monthlySaving * 24;

  const fmt = (n: number) => `${Math.round(n).toLocaleString('ja-JP')}円`;

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            CONSUMPTION TAX CALCULATOR (10% / 8% / 1%)
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            消費税計算（10%・8%・2027年4月食料品1%）
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            税抜⇔税込の変換と、2027年4月1日からの食料品消費税1%引下げによる節約額をシミュレーションできます。
          </p>
        </div>

        {/* 方向切替 */}
        <div
          className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-800"
          role="tablist"
          aria-label="計算方向"
        >
          <button
            type="button"
            role="tab"
            aria-selected={direction === 'excluded-to-included'}
            onClick={() => setDirection('excluded-to-included')}
            className={`min-h-[44px] rounded-xl text-xs font-bold transition sm:text-sm ${
              direction === 'excluded-to-included'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            税抜 → 税込
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={direction === 'included-to-excluded'}
            onClick={() => setDirection('included-to-excluded')}
            className={`min-h-[44px] rounded-xl text-xs font-bold transition sm:text-sm ${
              direction === 'included-to-excluded'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            税込 → 税抜
          </button>
        </div>

        {/* 税率選択 */}
        <div className="mt-5">
          <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
            税率
          </span>
          <div className="grid grid-cols-3 gap-2">
            {RATE_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setRateKey(opt.key)}
                aria-pressed={rateKey === opt.key}
                className={`min-h-[56px] rounded-xl border px-2 py-2 text-center transition ${
                  rateKey === opt.key
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <span className="block text-sm font-black">{opt.label}</span>
                <span
                  className={`mt-0.5 block text-[10px] leading-tight ${
                    rateKey === opt.key ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {opt.note}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 金額入力 */}
        <div className="mt-5">
          <label
            htmlFor="consumption-amount"
            className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            {direction === 'excluded-to-included' ? '税抜価格（税別の金額）' : '税込価格（税込みの金額）'}
          </label>
          <div className="flex items-center gap-2">
            <input
              id="consumption-amount"
              type="number"
              inputMode="numeric"
              min={0}
              step={10}
              value={amount || ''}
              onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
              className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-base font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <span className="shrink-0 text-sm font-bold text-slate-600 dark:text-slate-300">円</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {AMOUNT_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setAmount(preset)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  amount === preset
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {preset.toLocaleString('ja-JP')}円
              </button>
            ))}
          </div>
        </div>

        {/* 結果カード */}
        <div className="mt-7 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 p-5 text-white shadow-lg sm:p-6">
          <span className="text-xs text-indigo-100">
            {direction === 'excluded-to-included'
              ? `税込価格（税率${rateKey}%）`
              : `税抜価格（税率${rateKey}%を含む場合）`}
          </span>
          <div className="mt-1 font-mono text-3xl font-black sm:text-4xl">
            {fmt(direction === 'excluded-to-included' ? taxIncluded : taxExcluded)}
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/20 pt-4 text-xs">
            <div>
              <span className="text-indigo-200">税抜価格</span>
              <div className="mt-0.5 font-mono text-sm font-bold">{fmt(taxExcluded)}</div>
            </div>
            <div>
              <span className="text-indigo-200">消費税（{rateKey}%）</span>
              <div className="mt-0.5 font-mono text-sm font-bold text-amber-200">{fmt(taxAmount)}</div>
            </div>
            <div>
              <span className="text-indigo-200">税込価格</span>
              <div className="mt-0.5 font-mono text-sm font-bold">{fmt(taxIncluded)}</div>
            </div>
          </div>
        </div>

        {/* 税率別の比較 */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
            {direction === 'excluded-to-included'
              ? `${fmt(base)}（税抜）を税率ごとに計算した場合`
              : `${fmt(base)}（税込）を税率ごとに税抜へ戻した場合`}
          </div>
          <table className="w-full text-left text-xs">
            <thead className="text-[11px] text-slate-500 dark:text-slate-400">
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <th className="px-4 py-2 font-semibold">税率</th>
                <th className="px-4 py-2 text-right font-semibold">消費税</th>
                <th className="px-4 py-2 text-right font-semibold">
                  {direction === 'excluded-to-included' ? '税込価格' : '税抜価格'}
                </th>
                <th className="px-4 py-2 text-right font-semibold">
                  {direction === 'excluded-to-included' ? '税抜との差' : '税込との差'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {comparison.map((row) => {
                const isSelected = row.key === rateKey;
                const diff =
                  direction === 'excluded-to-included'
                    ? row.total - base
                    : base - (row.excluded ?? 0);
                return (
                  <tr
                    key={row.key}
                    className={
                      isSelected
                        ? 'bg-indigo-50/70 dark:bg-indigo-950/30'
                        : undefined
                    }
                  >
                    <td className="px-4 py-2.5 font-bold text-slate-800 dark:text-slate-100">
                      {row.key}%
                      {row.key === '1' && (
                        <span className="ml-1.5 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                          食料品
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                      {fmt(row.tax)}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                      {direction === 'excluded-to-included' ? fmt(row.total) : fmt(row.excluded ?? 0)}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-slate-600 dark:text-slate-300">
                      {fmt(diff)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* 食費の節約額シミュレーション */}
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 sm:p-6">
          <h2 className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
            🛒 2027年4月からの食料品1%引下げで、食費はどれだけ安くなる？
          </h2>
          <p className="mt-1 text-[11px] leading-relaxed text-emerald-800/90 dark:text-emerald-300/90">
            2027年（令和9年）4月1日〜2029年（令和11年）3月31日の2年間、酒類・外食を除く飲食料品の消費税率が8%から1%に引き下げられます。
          </p>

          <div className="mt-4">
            <label
              htmlFor="monthly-food"
              className="mb-1.5 block text-xs font-semibold text-emerald-900 dark:text-emerald-200"
            >
              スーパーなどでの食費（税込・月額）
            </label>
            <div className="flex items-center gap-2">
              <input
                id="monthly-food"
                type="number"
                inputMode="numeric"
                min={0}
                step={1000}
                value={monthlyFood || ''}
                onChange={(e) => setMonthlyFood(Math.max(0, Number(e.target.value)))}
                className="min-h-[48px] w-full rounded-xl border border-emerald-300 bg-white px-4 py-2.5 font-mono text-base font-bold text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-emerald-800 dark:bg-slate-900 dark:text-white"
              />
              <span className="shrink-0 text-sm font-bold text-emerald-900 dark:text-emerald-200">円</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {FOOD_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setMonthlyFood(preset)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    monthlyFood === preset
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white text-emerald-800 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-200'
                  }`}
                >
                  {preset.toLocaleString('ja-JP')}円
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-white p-4 dark:bg-slate-900">
              <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                月間の節約額
              </span>
              <div className="mt-1 font-mono text-2xl font-black text-emerald-700 dark:text-emerald-300">
                {fmt(monthlySaving)}
              </div>
            </div>
            <div className="rounded-xl bg-white p-4 dark:bg-slate-900">
              <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                年間の節約額
              </span>
              <div className="mt-1 font-mono text-2xl font-black text-emerald-700 dark:text-emerald-300">
                {fmt(annualSaving)}
              </div>
            </div>
            <div className="rounded-xl bg-white p-4 dark:bg-slate-900">
              <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                2年間の節約額（措置期間）
              </span>
              <div className="mt-1 font-mono text-2xl font-black text-emerald-700 dark:text-emerald-300">
                {fmt(twoYearSaving)}
              </div>
            </div>
          </div>

          <p className="mt-3 text-[11px] leading-relaxed text-emerald-800/90 dark:text-emerald-300/90">
            ※ 税抜価格が同じで、税率引下げ分がそのまま安くなると仮定した試算です（節約率 約{(FOOD_SAVING_RATIO * 100).toFixed(2)}%）。小売店が税込価格をどう設定するかや、対象外の商品（酒類・外食・医薬品など）によって実際の節約額は変わります。
          </p>
        </div>

        {/* 解説 */}
        <article className="mt-8 space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-800/30 dark:text-slate-300">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            💡 2027年4月からの食料品消費税1%とは？
          </h2>
          <p>
            •{' '}
            <strong className="text-slate-800 dark:text-slate-100">対象期間</strong>
            ：2027年（令和9年）4月1日から2029年（令和11年）3月31日までの2年間。2026年（令和8年）12月14日に成立した法律に基づく臨時的な引下げです。
          </p>
          <p>
            •{' '}
            <strong className="text-slate-800 dark:text-slate-100">税率</strong>
            ：8% → 1%（国税0.78%＋地方消費税0.22%）。対象は現在の軽減税率の対象となる飲食料品（酒類・外食を除く）と同じ範囲です。
          </p>
          <p>
            • 酒類、外食（店内飲食・ケータリングなど）、医薬品などは10%のまま。新聞の定期購読は8%のままです。テイクアウト・出前・宅配は1%の対象です。
          </p>
          <p>
            • 経過的な取扱い：2027年1月1日前に締結した一定の定期供給契約や、通信販売で2027年1月1日前に販売条件を提示して同年4月1日前に申し込まれたものは、4月1日以後の販売でも8%が適用されます。
          </p>
          <p>
            • 税率1%の適用は、事業者が飲食料品の引き渡しを行う時点で判定されます（契約や代金受領の時期ではありません）。2029年4月1日以後は8%に戻る予定です。
          </p>
          <p>
            • 計算結果の円未満は切り捨てています。税込→税抜は「税込価格 ÷（1＋税率）」で計算しています。
          </p>
        </article>
      </div>

      <AdBanner slotId="ja-consumption-tax" />
    </div>
  );
};
