import { useMemo, useState } from 'react';
import { AdBanner } from '../../components/common/AdBanner';

type RepaymentMethod = 'ganri' | 'gankin';

const LOAN_PRESETS = [2000, 3000, 4000, 5000, 7000];
const RATE_PRESETS = [0.5, 0.8, 1.5, 1.8, 2.5];

interface LoanSummary {
  firstMonthly: number;
  lastMonthly: number;
  totalPayment: number;
  totalInterest: number;
}

function calcLoan(principalYen: number, years: number, annualRatePct: number, method: RepaymentMethod): LoanSummary {
  const months = Math.max(1, Math.round(years * 12));
  const monthlyRate = Math.max(0, annualRatePct) / 100 / 12;

  if (principalYen <= 0) {
    return { firstMonthly: 0, lastMonthly: 0, totalPayment: 0, totalInterest: 0 };
  }

  if (monthlyRate === 0) {
    const monthly = principalYen / months;
    return {
      firstMonthly: monthly,
      lastMonthly: monthly,
      totalPayment: principalYen,
      totalInterest: 0,
    };
  }

  if (method === 'ganri') {
    const factor = Math.pow(1 + monthlyRate, months);
    const monthly = (principalYen * monthlyRate * factor) / (factor - 1);
    const totalPayment = monthly * months;
    return {
      firstMonthly: monthly,
      lastMonthly: monthly,
      totalPayment,
      totalInterest: totalPayment - principalYen,
    };
  }

  // 元金均等返済
  const monthlyPrincipal = principalYen / months;
  const firstMonthly = monthlyPrincipal + principalYen * monthlyRate;
  const lastMonthly = monthlyPrincipal + monthlyPrincipal * monthlyRate;
  // 총 이자 = sum_{k=0}^{n-1} (P - k*P/n)*r = P*r*(n+1)/2
  const totalInterest = (principalYen * monthlyRate * (months + 1)) / 2;
  const totalPayment = principalYen + totalInterest;

  return {
    firstMonthly,
    lastMonthly,
    totalPayment,
    totalInterest,
  };
}

export const MortgageLoanPage = () => {
  const [amountMan, setAmountMan] = useState<number>(4000);
  const [years, setYears] = useState<number>(35);
  const [ratePct, setRatePct] = useState<number>(0.8);
  const [method, setMethod] = useState<RepaymentMethod>('ganri');

  const principalYen = Math.max(0, amountMan) * 10000;

  const current = useMemo(
    () => calcLoan(principalYen, years, ratePct, method),
    [principalYen, years, ratePct, method]
  );

  const ganriCompare = useMemo(
    () => calcLoan(principalYen, years, ratePct, 'ganri'),
    [principalYen, years, ratePct]
  );

  const gankinCompare = useMemo(
    () => calcLoan(principalYen, years, ratePct, 'gankin'),
    [principalYen, years, ratePct]
  );

  const stressScenarios = useMemo(() => {
    return [0, 0.5, 1.0, 1.5].map((delta) => {
      const r = Number((ratePct + delta).toFixed(2));
      const res = calcLoan(principalYen, years, r, method);
      return {
        delta,
        rate: r,
        monthly: res.firstMonthly,
        diffMonthly: res.firstMonthly - current.firstMonthly,
        totalInterest: res.totalInterest,
      };
    });
  }, [principalYen, years, ratePct, method, current.firstMonthly]);

  const fmtYen = (n: number) => `${Math.round(n).toLocaleString('ja-JP')}円`;
  const fmtMan = (n: number) => `${Math.round(n / 10000).toLocaleString('ja-JP')}万円`;

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            MORTGAGE LOAN SIMULATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            住宅ローン返済額シミュレーター（元利均等・元金均等）
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            借入額・返済期間・年利を入力すると、毎月返済額・総返済額・利息総額と、金利上昇時の負担増を瞬時に試算できます。
          </p>
        </div>

        {/* 返済方式 */}
        <div
          className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-800"
          role="tablist"
          aria-label="返済方式"
        >
          <button
            type="button"
            role="tab"
            aria-selected={method === 'ganri'}
            onClick={() => setMethod('ganri')}
            className={`min-h-[44px] rounded-xl text-xs font-bold transition sm:text-sm ${
              method === 'ganri'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            元利均等返済（毎月一定額）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={method === 'gankin'}
            onClick={() => setMethod('gankin')}
            className={`min-h-[44px] rounded-xl text-xs font-bold transition sm:text-sm ${
              method === 'gankin'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            元金均等返済（利息が少なくなる）
          </button>
        </div>

        {/* 入力フォーム */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="space-y-2">
            <label htmlFor="loan-amount" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              借入額（万円）
            </label>
            <input
              id="loan-amount"
              type="number"
              inputMode="numeric"
              min={100}
              max={30000}
              step={100}
              value={amountMan || ''}
              onChange={(e) => setAmountMan(Math.max(0, Number(e.target.value)))}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <div className="flex flex-wrap gap-1.5">
              {LOAN_PRESETS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setAmountMan(p)}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                    amountMan === p
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {p.toLocaleString()}万
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="loan-years" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              返済期間（年）：<span className="text-indigo-600 dark:text-indigo-400">{years}年</span>
            </label>
            <input
              id="loan-years"
              type="number"
              inputMode="numeric"
              min={1}
              max={50}
              value={years || ''}
              onChange={(e) => setYears(Math.min(50, Math.max(1, Number(e.target.value) || 1)))}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <input
              aria-label="返済期間スライダー"
              type="range"
              min={5}
              max={35}
              step={5}
              value={Math.min(35, years)}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="loan-rate" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              年利（%）
            </label>
            <input
              id="loan-rate"
              type="number"
              inputMode="decimal"
              min={0}
              max={15}
              step={0.05}
              value={ratePct}
              onChange={(e) => setRatePct(Math.max(0, Number(e.target.value)))}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <div className="flex flex-wrap gap-1.5">
              {RATE_PRESETS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRatePct(r)}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                    ratePct === r
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {r}%
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 計算結果カード */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 p-5 text-white shadow-md">
            <div className="text-xs font-semibold text-indigo-100">
              {method === 'ganri' ? '毎月の返済額（ずっと一定）' : '初回の毎月返済額（徐々に減少）'}
            </div>
            <div className="mt-1 text-2xl font-extrabold font-mono">{fmtYen(current.firstMonthly)}</div>
            {method === 'gankin' && (
              <div className="mt-1 text-xs text-indigo-100">最終回：{fmtYen(current.lastMonthly)}</div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">総返済額</div>
            <div className="mt-1 text-2xl font-extrabold font-mono text-slate-900 dark:text-white">
              {fmtMan(current.totalPayment)}
            </div>
            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              元本 {amountMan.toLocaleString()}万円 含む
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">利息総額</div>
            <div className="mt-1 text-2xl font-extrabold font-mono text-rose-600 dark:text-rose-400">
              {fmtMan(current.totalInterest)}
            </div>
            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              元本に対する利息：{principalYen > 0 ? ((current.totalInterest / principalYen) * 100).toFixed(1) : '0.0'}%
            </div>
          </div>
        </div>

        {/* 元利均等 vs 元金均等 比較 */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/30">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            📊 同じ条件での「元利均等」vs「元金均等」比較
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-xl bg-white p-3.5 border border-slate-200 dark:bg-slate-900 dark:border-slate-700 space-y-1">
              <div className="font-bold text-indigo-600 dark:text-indigo-400">元利均等返済</div>
              <div>毎月返済額：{fmtYen(ganriCompare.firstMonthly)}</div>
              <div>利息総額：{fmtMan(ganriCompare.totalInterest)}</div>
            </div>
            <div className="rounded-xl bg-white p-3.5 border border-slate-200 dark:bg-slate-900 dark:border-slate-700 space-y-1">
              <div className="font-bold text-emerald-600 dark:text-emerald-400">元金均等返済</div>
              <div>初回返済額：{fmtYen(gankinCompare.firstMonthly)}（最終：{fmtYen(gankinCompare.lastMonthly)}）</div>
              <div>
                利息総額：{fmtMan(gankinCompare.totalInterest)}（
                <strong className="text-emerald-600 dark:text-emerald-400">
                  {fmtMan(Math.max(0, ganriCompare.totalInterest - gankinCompare.totalInterest))}お得
                </strong>
                ）
              </div>
            </div>
          </div>
        </div>

        {/* 金利上昇シミュレーション */}
        <div className="mt-6 space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            📈 金利上昇時の返済額シミュレーション（変動金利リスク確認）
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3 font-bold">金利シナリオ</th>
                  <th className="px-4 py-3 font-bold">毎月返済額</th>
                  <th className="px-4 py-3 font-bold">現在との差額（月額）</th>
                  <th className="px-4 py-3 font-bold">利息総額</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {stressScenarios.map((sc) => (
                  <tr key={sc.delta} className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-2.5 font-bold text-slate-900 dark:text-white">
                      {sc.delta === 0 ? `現在 (${sc.rate}%)` : `+${sc.delta}% (${sc.rate}%)`}
                    </td>
                    <td className="px-4 py-2.5 font-mono">{fmtYen(sc.monthly)}</td>
                    <td className="px-4 py-2.5 font-mono text-rose-600 dark:text-rose-400">
                      {sc.delta === 0 ? '—' : `+${fmtYen(sc.diffMonthly)}/月`}
                    </td>
                    <td className="px-4 py-2.5 font-mono text-slate-600 dark:text-slate-300">
                      {fmtMan(sc.totalInterest)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <AdBanner slotId="ja-mortgage-footer" />

      {/* 解説記事 */}
      <article className="rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-7 text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 sm:p-8 space-y-5">
        <header className="border-b border-slate-100 pb-4 dark:border-slate-800">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            無理のない住宅ローンを組むための3つのポイント
          </h2>
        </header>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">1. 返済負担率は手取り年収の20〜25%以内が目安</h3>
          <p>
            金融機関の審査では額面年収の30〜35%まで借りられるケースもありますが、実際の生活費や教育費・固定資産税・修繕積立金などを考慮すると、
            <strong>年間返済額は「手取り年収」の20〜25%以内</strong>に収めるのが安心です。
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">2. 元利均等と元金均等の選び方</h3>
          <p>
            毎月の家計管理がしやすいのは返済額が一定の<strong>元利均等返済</strong>です。一方、初期の返済額が高くても総利息を抑えたい場合は<strong>元金均等返済</strong>が有利になります。変動金利を選ぶ場合は、将来の金利上昇（+1.0%程度）に耐えられるかもあわせて確認しておきましょう。
          </p>
        </section>
      </article>
    </div>
  );
};
