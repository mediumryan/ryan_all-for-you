import { useMemo, useState } from 'react';
import { AdBanner } from '../../components/common/AdBanner';

type SplitMode = 'equal' | 'weighted';
type RoundUnit = 1 | 100 | 500 | 1000;
type RoundMethod = 'ceil' | 'round' | 'floor';

const AMOUNT_PRESETS = [12000, 24000, 35000, 50000, 80000];

function applyRound(value: number, unit: RoundUnit, method: RoundMethod): number {
  if (unit === 1) return Math.round(value);
  if (method === 'ceil') return Math.ceil(value / unit) * unit;
  if (method === 'floor') return Math.floor(value / unit) * unit;
  return Math.round(value / unit) * unit;
}

export const WarikanPage = () => {
  const [totalAmount, setTotalAmount] = useState<number>(36000);
  const [mode, setMode] = useState<SplitMode>('weighted');
  const [equalPeople, setEqualPeople] = useState<number>(6);

  // 傾斜配分（多め・普通・少なめ）
  const [highCount, setHighCount] = useState<number>(2);
  const [midCount, setMidCount] = useState<number>(3);
  const [lowCount, setLowCount] = useState<number>(1);
  const [highRatio, setHighRatio] = useState<number>(1.3);
  const [lowRatio, setLowRatio] = useState<number>(0.7);

  const [roundUnit, setRoundUnit] = useState<RoundUnit>(500);
  const [roundMethod, setRoundMethod] = useState<RoundMethod>('ceil');
  const [copied, setCopied] = useState<boolean>(false);

  const result = useMemo(() => {
    const safeTotal = Math.max(0, totalAmount);

    if (mode === 'equal') {
      const people = Math.max(1, equalPeople);
      const rawPer = safeTotal / people;
      const perPerson = applyRound(rawPer, roundUnit, roundMethod);
      const collected = perPerson * people;
      return {
        totalPeople: people,
        perPerson,
        highPay: perPerson,
        midPay: perPerson,
        lowPay: perPerson,
        collected,
        diff: collected - safeTotal,
      };
    }

    const totalPeople = Math.max(1, highCount + midCount + lowCount);
    const weightSum = highCount * highRatio + midCount * 1.0 + lowCount * lowRatio;
    const baseUnitPay = weightSum > 0 ? safeTotal / weightSum : 0;

    const highPay = highCount > 0 ? applyRound(baseUnitPay * highRatio, roundUnit, roundMethod) : 0;
    const midPay = midCount > 0 ? applyRound(baseUnitPay * 1.0, roundUnit, roundMethod) : 0;
    const lowPay = lowCount > 0 ? applyRound(baseUnitPay * lowRatio, roundUnit, roundMethod) : 0;

    const collected = highPay * highCount + midPay * midCount + lowPay * lowCount;
    return {
      totalPeople,
      perPerson: midPay,
      highPay,
      midPay,
      lowPay,
      collected,
      diff: collected - safeTotal,
    };
  }, [totalAmount, mode, equalPeople, highCount, midCount, lowCount, highRatio, lowRatio, roundUnit, roundMethod]);

  const fmt = (n: number) => `${Math.round(n).toLocaleString('ja-JP')}円`;

  const shareText = useMemo(() => {
    const lines = [
      `【飲み会 精算のご案内】`,
      `合計金額：${fmt(totalAmount)}（${result.totalPeople}名）`,
      '',
    ];
    if (mode === 'equal') {
      lines.push(`・お一人様：${fmt(result.perPerson)}`);
    } else {
      if (highCount > 0) lines.push(`・多め（${highCount}名）：${fmt(result.highPay)} / 人`);
      if (midCount > 0) lines.push(`・普通（${midCount}名）：${fmt(result.midPay)} / 人`);
      if (lowCount > 0) lines.push(`・少なめ（${lowCount}名）：${fmt(result.lowPay)} / 人`);
    }
    if (result.diff > 0) {
      lines.push('', `※端数調整による余り（+${fmt(result.diff)}）は二次会費・チップ等に充当します。`);
    }
    lines.push('', 'ご確認のほどよろしくお願いいたします！');
    return lines.join('\n');
  }, [totalAmount, result, mode, highCount, midCount, lowCount]);

  const handleCopy = () => {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            WARIKAN &amp; PARTY BILL SPLITTER
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            割り勘・飲み会精算ツール（傾斜配分・端数調整）
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            均等割りだけでなく、上司・お酒を飲まない人などの傾斜配分や、100円・500円単位の端数調整、LINE用メッセージ作成まで一発で行えます。
          </p>
        </div>

        {/* モード切替 */}
        <div
          className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-800"
          role="tablist"
          aria-label="割り勘モード"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'equal'}
            onClick={() => setMode('equal')}
            className={`min-h-[44px] rounded-xl text-xs font-bold transition sm:text-sm ${
              mode === 'equal'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            均等割り（全員同じ金額）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'weighted'}
            onClick={() => setMode('weighted')}
            className={`min-h-[44px] rounded-xl text-xs font-bold transition sm:text-sm ${
              mode === 'weighted'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            傾斜配分（多め・普通・少なめ）
          </button>
        </div>

        {/* 合計金額 & 端数設定 */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="warikan-total" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              合計金額（円）
            </label>
            <input
              id="warikan-total"
              type="number"
              inputMode="numeric"
              min={0}
              step={500}
              value={totalAmount || ''}
              onChange={(e) => setTotalAmount(Math.max(0, Number(e.target.value)))}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-lg font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <div className="flex flex-wrap gap-1.5">
              {AMOUNT_PRESETS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setTotalAmount(amt)}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                    totalAmount === amt
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {amt.toLocaleString()}円
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <label htmlFor="round-unit" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                端数単位
              </label>
              <select
                id="round-unit"
                value={roundUnit}
                onChange={(e) => setRoundUnit(Number(e.target.value) as RoundUnit)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value={1}>1円単位</option>
                <option value={100}>100円単位</option>
                <option value={500}>500円単位</option>
                <option value={1000}>1,000円単位</option>
              </select>
            </div>
            <div className="space-y-2">
              <label htmlFor="round-method" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                端数処理
              </label>
              <select
                id="round-method"
                value={roundMethod}
                onChange={(e) => setRoundMethod(e.target.value as RoundMethod)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="ceil">切り上げ（幹事不足なし）</option>
                <option value="round">四捨五入</option>
                <option value="floor">切り捨て</option>
              </select>
            </div>
          </div>
        </div>

        {/* 人数入力 */}
        {mode === 'equal' ? (
          <div className="mt-5 max-w-xs space-y-2">
            <label htmlFor="equal-people" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              参加人数（名）
            </label>
            <input
              id="equal-people"
              type="number"
              inputMode="numeric"
              min={1}
              max={100}
              value={equalPeople}
              onChange={(e) => setEqualPeople(Math.max(1, Number(e.target.value) || 1))}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/20 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-indigo-700 dark:text-indigo-300">
                <span>多め（上司・先輩）</span>
                <span>倍率 {highRatio}x</span>
              </div>
              <input
                aria-label="多めグループの人数"
                type="number"
                min={0}
                max={50}
                value={highCount}
                onChange={(e) => setHighCount(Math.max(0, Number(e.target.value) || 0))}
                className="w-full min-h-[40px] rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              <input
                aria-label="多め倍率"
                type="range"
                min={1.1}
                max={2.0}
                step={0.1}
                value={highRatio}
                onChange={(e) => setHighRatio(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
                <span>普通（標準）</span>
                <span>倍率 1.0x</span>
              </div>
              <input
                aria-label="普通グループの人数"
                type="number"
                min={0}
                max={50}
                value={midCount}
                onChange={(e) => setMidCount(Math.max(0, Number(e.target.value) || 0))}
                className="w-full min-h-[40px] rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              <p className="text-[11px] text-slate-500 dark:text-slate-400">基準となる1人あたりの金額</p>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-700 dark:text-emerald-300">
                <span>少なめ（ノンアル・遅刻）</span>
                <span>倍率 {lowRatio}x</span>
              </div>
              <input
                aria-label="少なめグループの人数"
                type="number"
                min={0}
                max={50}
                value={lowCount}
                onChange={(e) => setLowCount(Math.max(0, Number(e.target.value) || 0))}
                className="w-full min-h-[40px] rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              <input
                aria-label="少なめ倍率"
                type="range"
                min={0.3}
                max={0.9}
                step={0.1}
                value={lowRatio}
                onChange={(e) => setLowRatio(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </div>
          </div>
        )}

        {/* 計算結果 */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {mode === 'equal' ? (
            <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 p-5 text-white shadow-md sm:col-span-2">
              <div className="text-xs font-semibold text-indigo-100">1人あたりの支払額（{result.totalPeople}名）</div>
              <div className="mt-1 text-3xl font-extrabold font-mono">{fmt(result.perPerson)}</div>
            </div>
          ) : (
            <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 p-5 text-white shadow-md sm:col-span-2 space-y-2">
              <div className="text-xs font-semibold text-indigo-100">グループ別 1人あたりの支払額</div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-white/15 p-2.5">
                  <div className="text-[11px] text-indigo-100">多め ({highCount}名)</div>
                  <div className="mt-0.5 text-base sm:text-lg font-extrabold font-mono">{fmt(result.highPay)}</div>
                </div>
                <div className="rounded-xl bg-white/15 p-2.5">
                  <div className="text-[11px] text-indigo-100">普通 ({midCount}名)</div>
                  <div className="mt-0.5 text-base sm:text-lg font-extrabold font-mono">{fmt(result.midPay)}</div>
                </div>
                <div className="rounded-xl bg-white/15 p-2.5">
                  <div className="text-[11px] text-indigo-100">少なめ ({lowCount}名)</div>
                  <div className="mt-0.5 text-base sm:text-lg font-extrabold font-mono">{fmt(result.lowPay)}</div>
                </div>
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">回収合計 &amp; 幹事の過不足</div>
            <div className="mt-1 text-xl font-extrabold font-mono text-slate-900 dark:text-white">
              {fmt(result.collected)}
            </div>
            <div
              className={`mt-1 text-xs font-bold ${
                result.diff >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {result.diff >= 0 ? `余り +${fmt(result.diff)}` : `不足 ${fmt(result.diff)}`}
            </div>
          </div>
        </div>

        {/* LINE用メッセージコピー */}
        <div className="mt-6 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              💬 LINE・チャット用 精算案内メッセージ
            </h2>
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-indigo-700 transition"
            >
              {copied ? '✓ コピーしました' : '案内文をコピー'}
            </button>
          </div>
          <pre className="whitespace-pre-wrap rounded-2xl border border-slate-200 bg-slate-50 p-4 font-sans text-xs sm:text-sm leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-200">
            {shareText}
          </pre>
        </div>
      </div>

      <AdBanner slotId="ja-warikan-footer" />

      {/* 解説記事 */}
      <article className="rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-7 text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 sm:p-8 space-y-4">
        <header className="border-b border-slate-100 pb-4 dark:border-slate-800">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            幹事がスマートに精算を済ませるコツ
          </h2>
        </header>
        <p>
          飲み会や歓送迎会では、全員均等ではなく「お酒を飲まない人・途中参加の人」を少なめに設定したり、
          100円・500円単位で<strong>切り上げ</strong>にしてお釣りのやり取りを減らすと精算がスムーズになります。
          PayPayなどのキャッシュレス送金を使う場合でも、端数を整えて案内文をグループLINEに貼っておくと未回収を防げます。
        </p>
      </article>
    </div>
  );
};
