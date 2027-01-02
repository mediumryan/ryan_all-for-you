import { useState } from 'react';
import { AdBanner } from '../../components/common/AdBanner';

type TabKey = 'discount' | 'unit';
type TaxMode = 'included' | 'excluded10' | 'excluded8';
type DiscountType = 'percent' | 'amount';
type CouponType = 'none' | 'percent' | 'amount';
type PointBase = 'after' | 'before';
type UnitKey = 'g' | 'ml' | 'ko' | 'mai';

interface ProductInput {
  name: string;
  price: number;
  qty: number;
  unit: UnitKey;
  pointRate: number;
}

const TAX_STD = 0.1;
const TAX_REDUCED = 0.08;

const TAX_MODES: { key: TaxMode; label: string; note: string }[] = [
  { key: 'included', label: '税込', note: '表示どおりの価格' },
  { key: 'excluded10', label: '税抜 10%', note: '標準税率を加算' },
  { key: 'excluded8', label: '税抜 8%', note: '軽減税率を加算' },
];

const PRICE_PRESETS = [980, 1980, 2980, 4980, 9800];
const DISCOUNT_RATE_PRESETS = [10, 20, 30, 50];
const POINT_RATE_PRESETS = [0.5, 1, 3, 5, 10];

const UNITS: { key: UnitKey; label: string }[] = [
  { key: 'g', label: 'g（グラム）' },
  { key: 'ml', label: 'ml（ミリリットル）' },
  { key: 'ko', label: '個' },
  { key: 'mai', label: '枚' },
];

function unitShort(unit: UnitKey): string {
  switch (unit) {
    case 'g':
      return 'g';
    case 'ml':
      return 'ml';
    case 'ko':
      return '個';
    case 'mai':
      return '枚';
  }
}

interface ProductCalc {
  points: number;
  effectivePrice: number;
  unitPrice: number;
  effUnitPrice: number;
  per100: number;
  per100Normal: number;
  valid: boolean;
}

function calcProduct(p: ProductInput): ProductCalc {
  const price = Math.max(0, Math.floor(p.price) || 0);
  const qty = Math.max(0, Number(p.qty) || 0);
  const rate = Math.max(0, Number(p.pointRate) || 0);
  const points = Math.floor((price * rate) / 100);
  const effectivePrice = Math.max(0, price - points);
  if (qty <= 0) {
    return { points, effectivePrice, unitPrice: NaN, effUnitPrice: NaN, per100: NaN, per100Normal: NaN, valid: false };
  }
  const unitPrice = price / qty;
  const effUnitPrice = effectivePrice / qty;
  return {
    points,
    effectivePrice,
    unitPrice,
    effUnitPrice,
    per100: effUnitPrice * 100,
    per100Normal: unitPrice * 100,
    valid: true,
  };
}

const fmtYen = (n: number) => `¥${Math.round(n).toLocaleString('ja-JP')}`;
const fmtUnitPrice = (n: number) =>
  n >= 100 ? `¥${Math.round(n).toLocaleString('ja-JP')}` : n >= 10 ? `¥${n.toFixed(1)}` : `¥${n.toFixed(3)}`;
const fmtPer100 = (n: number) => `¥${n.toLocaleString('ja-JP', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}`;

export const PointDiscountPage = () => {
  const [tab, setTab] = useState<TabKey>('discount');

  // ---- タブ1：割引＆ポイント還元 ----
  const [price, setPrice] = useState<number>(1980);
  const [taxMode, setTaxMode] = useState<TaxMode>('included');
  const [discountType, setDiscountType] = useState<DiscountType>('percent');
  const [discountValue, setDiscountValue] = useState<number>(20);
  const [couponType, setCouponType] = useState<CouponType>('none');
  const [couponValue, setCouponValue] = useState<number>(0);
  const [pointRate, setPointRate] = useState<number>(1);
  const [usePoints, setUsePoints] = useState<number>(0);
  const [pointBase, setPointBase] = useState<PointBase>('after');

  // ---- タブ2：単価比較 ----
  const [productA, setProductA] = useState<ProductInput>({
    name: '商品A',
    price: 298,
    qty: 500,
    unit: 'ml',
    pointRate: 1,
  });
  const [productB, setProductB] = useState<ProductInput>({
    name: '商品B',
    price: 248,
    qty: 400,
    unit: 'ml',
    pointRate: 1,
  });

  // -- タブ1の計算 --
  const priceBase = Math.max(0, Math.floor(price) || 0);
  const taxRate = taxMode === 'excluded8' ? TAX_REDUCED : TAX_STD;
  const taxIncluded =
    taxMode === 'included' ? priceBase : Math.floor(priceBase * (1 + taxRate));
  const taxExcludedBase = taxMode === 'included' ? Math.floor(priceBase / (1 + TAX_STD)) : priceBase;
  const taxAmount = taxIncluded - taxExcludedBase;

  const discountRateClamped = Math.min(100, Math.max(0, discountValue));
  const discountAmount =
    discountType === 'percent'
      ? Math.floor((taxIncluded * discountRateClamped) / 100)
      : Math.min(taxIncluded, Math.max(0, Math.floor(discountValue) || 0));
  const afterDiscount = Math.max(0, taxIncluded - discountAmount);

  const couponRateClamped = Math.min(100, Math.max(0, couponValue));
  const couponAmount =
    couponType === 'none'
      ? 0
      : couponType === 'percent'
        ? Math.floor((afterDiscount * couponRateClamped) / 100)
        : Math.min(afterDiscount, Math.max(0, Math.floor(couponValue) || 0));
  const afterCoupon = Math.max(0, afterDiscount - couponAmount);

  const pointsUsed = Math.min(afterCoupon, Math.max(0, Math.floor(usePoints) || 0));
  const cashPay = afterCoupon - pointsUsed;
  const earnBase = pointBase === 'after' ? afterCoupon : taxIncluded;
  const earnedPoints = Math.floor((Math.max(0, earnBase) * Math.max(0, pointRate)) / 100);
  const netCost = Math.max(0, afterCoupon - earnedPoints);
  const netOffRate = taxIncluded > 0 ? (1 - netCost / taxIncluded) * 100 : 0;
  const totalSaving = taxIncluded - netCost;

  const discountLabel = discountType === 'percent' ? `${discountRateClamped}%OFF` : `${fmtYen(discountAmount)}引き`;
  const couponLabel =
    couponType === 'percent' ? `${couponRateClamped}%OFF` : couponType === 'amount' ? `${fmtYen(couponAmount)}引き` : '';

  // -- タブ2の計算 --
  const calcA = calcProduct(productA);
  const calcB = calcProduct(productB);
  const sameUnit = productA.unit === productB.unit;
  const comparable = calcA.valid && calcB.valid && sameUnit;

  let cheaper: 'a' | 'b' | 'tie' = 'tie';
  if (comparable) {
    if (calcA.effUnitPrice < calcB.effUnitPrice) cheaper = 'a';
    else if (calcB.effUnitPrice < calcA.effUnitPrice) cheaper = 'b';
  }
  const diffPer100 = comparable ? Math.abs(calcA.per100 - calcB.per100) : 0;
  const diffPercent = comparable
    ? cheaper === 'a'
      ? (1 - calcA.effUnitPrice / calcB.effUnitPrice) * 100
      : cheaper === 'b'
        ? (1 - calcB.effUnitPrice / calcA.effUnitPrice) * 100
        : 0
    : 0;

  const winnerName = cheaper === 'a' ? productA.name : cheaper === 'b' ? productB.name : '';
  const winnerQty = cheaper === 'a' ? productA.qty : productB.qty;
  const winnerEffPrice = cheaper === 'a' ? calcA.effectivePrice : calcB.effectivePrice;
  const loserEffUnit = cheaper === 'a' ? calcB.effUnitPrice : calcA.effUnitPrice;
  const loserSameQtyCost = comparable && cheaper !== 'tie' ? loserEffUnit * winnerQty : 0;
  const loserExtra = loserSameQtyCost - winnerEffPrice;

  const updateProduct = (which: 'a' | 'b', patch: Partial<ProductInput>) => {
    if (which === 'a') setProductA((prev) => ({ ...prev, ...patch }));
    else setProductB((prev) => ({ ...prev, ...patch }));
  };

  const inputClass =
    'w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base font-mono font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white';
  const selectClass =
    'w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white';
  const labelClass = 'block text-xs font-bold text-slate-700 dark:text-slate-300';

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            DISCOUNT · POINT REWARD · UNIT PRICE COMPARISON
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            割引・ポイント還元・単価比較計算機
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            割引・クーポン・ポイント還元を重ねたときの支払額と実質負担額（実質価格）を計算し、2つの商品の容量あたり実質単価も比較できます。
          </p>
        </div>

        {/* タブ切替 */}
        <div
          className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-800"
          role="tablist"
          aria-label="計算モード"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'discount'}
            onClick={() => setTab('discount')}
            className={`min-h-[44px] rounded-xl text-xs font-bold transition sm:text-sm ${
              tab === 'discount'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            割引＆ポイント還元
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'unit'}
            onClick={() => setTab('unit')}
            className={`min-h-[44px] rounded-xl text-xs font-bold transition sm:text-sm ${
              tab === 'unit'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            単価比較（A vs B）
          </button>
        </div>

        {tab === 'discount' ? (
          <div className="mt-6 space-y-6">
            {/* 価格と税区分 */}
            <div className="space-y-3">
              <label htmlFor="pd-price" className={labelClass}>
                価格
              </label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="flex items-center gap-2">
                  <input
                    id="pd-price"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={100}
                    value={price || ''}
                    onChange={(e) => setPrice(Math.max(0, Number(e.target.value)))}
                    className={inputClass}
                  />
                  <span className="shrink-0 text-sm font-bold text-slate-600 dark:text-slate-300">円</span>
                </div>
                <div
                  className="grid grid-cols-3 gap-1 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800 sm:col-span-2"
                  role="group"
                  aria-label="税区分"
                >
                  {TAX_MODES.map((m) => (
                    <button
                      key={m.key}
                      type="button"
                      aria-pressed={taxMode === m.key}
                      onClick={() => setTaxMode(m.key)}
                      className={`min-h-[44px] rounded-xl px-1 text-center transition ${
                        taxMode === m.key
                          ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <span className="block text-xs font-bold">{m.label}</span>
                      <span
                        className={`block text-[10px] leading-tight ${
                          taxMode === m.key ? 'text-indigo-500 dark:text-indigo-300' : 'text-slate-400'
                        }`}
                      >
                        {m.note}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PRICE_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setPrice(preset)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                      price === preset
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {preset.toLocaleString('ja-JP')}円
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                税込 {fmtYen(taxIncluded)}（税抜 {fmtYen(taxExcludedBase)}・消費税 {fmtYen(taxAmount)}
                {taxMode === 'included' ? '／税込価格は10%として内訳を表示' : ''}）
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* 割引 */}
              <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="flex items-center justify-between gap-2">
                  <span className={labelClass}>① 割引</span>
                  <div className="inline-flex rounded-lg bg-slate-200/70 p-0.5 text-[11px] dark:bg-slate-700" role="group" aria-label="割引の種類">
                    <button
                      type="button"
                      aria-pressed={discountType === 'percent'}
                      onClick={() => {
                        setDiscountType('percent');
                        setDiscountValue(20);
                      }}
                      className={`rounded-md px-2.5 py-1 font-bold transition ${
                        discountType === 'percent'
                          ? 'bg-white text-indigo-600 dark:bg-slate-900 dark:text-indigo-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      %OFF
                    </button>
                    <button
                      type="button"
                      aria-pressed={discountType === 'amount'}
                      onClick={() => {
                        setDiscountType('amount');
                        setDiscountValue(300);
                      }}
                      className={`rounded-md px-2.5 py-1 font-bold transition ${
                        discountType === 'amount'
                          ? 'bg-white text-indigo-600 dark:bg-slate-900 dark:text-indigo-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      円引き
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    aria-label={discountType === 'percent' ? '割引率（%）' : '割引額（円）'}
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={discountType === 'percent' ? 100 : undefined}
                    step={discountType === 'percent' ? 5 : 100}
                    value={discountValue || ''}
                    onChange={(e) => setDiscountValue(Math.max(0, Number(e.target.value)))}
                    className={inputClass}
                  />
                  <span className="shrink-0 text-sm font-bold text-slate-600 dark:text-slate-300">
                    {discountType === 'percent' ? '%' : '円'}
                  </span>
                </div>
                {discountType === 'percent' && (
                  <div className="flex flex-wrap gap-1.5">
                    {DISCOUNT_RATE_PRESETS.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setDiscountValue(p)}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                          discountValue === p
                            ? 'bg-indigo-600 text-white'
                            : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {p}%OFF
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* クーポン・追加割引 */}
              <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                <label htmlFor="pd-coupon-type" className={labelClass}>
                  ② クーポン・追加割引（任意）
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    id="pd-coupon-type"
                    value={couponType}
                    onChange={(e) => {
                      const next = e.target.value as CouponType;
                      setCouponType(next);
                      if (next === 'percent' && couponValue === 0) setCouponValue(5);
                      if (next === 'amount' && couponValue === 0) setCouponValue(200);
                    }}
                    className={selectClass}
                  >
                    <option value="none">なし</option>
                    <option value="percent">%OFF</option>
                    <option value="amount">円引き</option>
                  </select>
                  <div className="flex items-center gap-2">
                    <input
                      aria-label="クーポンの割引率または割引額"
                      type="number"
                      inputMode="numeric"
                      min={0}
                      disabled={couponType === 'none'}
                      step={couponType === 'percent' ? 1 : 100}
                      value={couponType === 'none' ? '' : couponValue || ''}
                      onChange={(e) => setCouponValue(Math.max(0, Number(e.target.value)))}
                      className={`${inputClass} disabled:cursor-not-allowed disabled:opacity-50`}
                    />
                    <span className="shrink-0 text-sm font-bold text-slate-600 dark:text-slate-300">
                      {couponType === 'percent' ? '%' : '円'}
                    </span>
                  </div>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                  割引を引いた後の金額に対してクーポンを適用します（一般的な併用の順番）。
                </p>
              </div>

              {/* ポイント還元 */}
              <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                <label htmlFor="pd-point-rate" className={labelClass}>
                  ③ ポイント還元率（楽天・PayPayなどの還元率）
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="pd-point-rate"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step={0.5}
                    value={pointRate || ''}
                    onChange={(e) => setPointRate(Math.max(0, Number(e.target.value)))}
                    className={inputClass}
                  />
                  <span className="shrink-0 text-sm font-bold text-slate-600 dark:text-slate-300">%</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {POINT_RATE_PRESETS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPointRate(p)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                        pointRate === p
                          ? 'bg-indigo-600 text-white'
                          : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {p}%
                    </button>
                  ))}
                </div>
                <div className="space-y-1.5">
                  <span className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    ポイント還元の対象額
                  </span>
                  <div className="inline-flex rounded-lg bg-slate-200/70 p-0.5 text-[11px] dark:bg-slate-700" role="group" aria-label="ポイント還元の対象額">
                    <button
                      type="button"
                      aria-pressed={pointBase === 'after'}
                      onClick={() => setPointBase('after')}
                      className={`rounded-md px-2.5 py-1 font-bold transition ${
                        pointBase === 'after'
                          ? 'bg-white text-indigo-600 dark:bg-slate-900 dark:text-indigo-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      割引・クーポン後（一般的）
                    </button>
                    <button
                      type="button"
                      aria-pressed={pointBase === 'before'}
                      onClick={() => setPointBase('before')}
                      className={`rounded-md px-2.5 py-1 font-bold transition ${
                        pointBase === 'before'
                          ? 'bg-white text-indigo-600 dark:bg-slate-900 dark:text-indigo-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      割引前の価格
                    </button>
                  </div>
                </div>
              </div>

              {/* ポイント利用 */}
              <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                <label htmlFor="pd-use-points" className={labelClass}>
                  ④ ポイント利用（保有ポイントを支払いに使う・任意）
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="pd-use-points"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={100}
                    value={usePoints || ''}
                    onChange={(e) => setUsePoints(Math.max(0, Number(e.target.value)))}
                    className={inputClass}
                  />
                  <span className="shrink-0 text-sm font-bold text-slate-600 dark:text-slate-300">円分</span>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                  ポイントで払った分は現金の支払いが減りますが、実質負担額（合計 − 新たに獲得するポイント）は変わりません。ポイント利用分は還元の対象外として計算しています。
                </p>
              </div>
            </div>

            {/* 結果 */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 p-5 text-white shadow-md sm:col-span-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-indigo-100">実質負担額（実質価格）</span>
                  <span className="rounded-full bg-white/20 px-3 py-0.5 text-[11px] font-bold text-white">
                    実質 {netOffRate.toFixed(1)}%OFF 相当
                  </span>
                </div>
                <div className="mt-1 font-mono text-3xl font-black sm:text-4xl">{fmtYen(netCost)}</div>
                <div className="mt-1 text-xs text-indigo-100">
                  税込価格 {fmtYen(taxIncluded)} から {fmtYen(totalSaving)} お得（割引・クーポン・ポイント還元込み）
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">お支払い（現金・カード）</div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
                  {fmtYen(cashPay)}
                </div>
                <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  割引・クーポン後 {fmtYen(afterCoupon)}
                  {pointsUsed > 0 ? ` − ポイント利用 ${fmtYen(pointsUsed)}` : ''}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">獲得ポイント見込み</div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
                  +{fmtYen(earnedPoints)}
                </div>
                <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  還元率 {pointRate}% × {fmtYen(earnBase)}（1円未満切り捨て）
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">割引・還元の合計おトク額</div>
                <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
                  {fmtYen(totalSaving)}
                </div>
                <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  割引 {fmtYen(discountAmount)}
                  {couponAmount > 0 ? ` ／ クーポン ${fmtYen(couponAmount)}` : ''} ／ ポイント {fmtYen(earnedPoints)}
                </div>
              </div>
            </div>

            {/* 内訳 */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
                計算の内訳
              </div>
              <table className="w-full text-xs">
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                      税込価格{taxMode === 'included' ? '' : `（税抜 ${fmtYen(priceBase)} ＋ 消費税 ${taxMode === 'excluded8' ? '8%' : '10%'}）`}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                      {fmtYen(taxIncluded)}
                    </td>
                  </tr>
                  <tr className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                      割引（{discountLabel}）
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-rose-600 dark:text-rose-400">
                      −{fmtYen(discountAmount)}
                    </td>
                  </tr>
                  {couponAmount > 0 && (
                    <tr className="bg-white dark:bg-slate-900">
                      <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">クーポン・追加割引（{couponLabel}）</td>
                      <td className="px-4 py-2.5 text-right font-mono font-bold text-rose-600 dark:text-rose-400">
                        −{fmtYen(couponAmount)}
                      </td>
                    </tr>
                  )}
                  <tr className="bg-slate-50/70 dark:bg-slate-800/40">
                    <td className="px-4 py-2.5 font-bold text-slate-700 dark:text-slate-200">割引・クーポン後の価格</td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                      {fmtYen(afterCoupon)}
                    </td>
                  </tr>
                  {pointsUsed > 0 && (
                    <tr className="bg-white dark:bg-slate-900">
                      <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">ポイント利用</td>
                      <td className="px-4 py-2.5 text-right font-mono font-bold text-rose-600 dark:text-rose-400">
                        −{fmtYen(pointsUsed)}
                      </td>
                    </tr>
                  )}
                  <tr className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-2.5 font-bold text-slate-700 dark:text-slate-200">お支払い（現金・カード）</td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                      {fmtYen(cashPay)}
                    </td>
                  </tr>
                  <tr className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                      獲得ポイント（{pointRate}%・{pointBase === 'after' ? '割引後' : '割引前'}の価格が対象）
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      +{fmtYen(earnedPoints)}
                    </td>
                  </tr>
                  <tr className="bg-indigo-50/70 dark:bg-indigo-950/30">
                    <td className="px-4 py-2.5 font-bold text-indigo-800 dark:text-indigo-200">
                      実質負担額（割引・クーポン後 − 獲得ポイント）
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono font-extrabold text-indigo-700 dark:text-indigo-300">
                      {fmtYen(netCost)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              ※ 割引額・クーポン額・ポイントは1円未満を切り捨てています。ポイント還元率や還元の対象額（割引後か割引前か）はサービス・キャンペーン・支払方法によって異なります。
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            {/* 商品A・B入力 */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {(
                [
                  { which: 'a' as const, p: productA, color: 'indigo' },
                  { which: 'b' as const, p: productB, color: 'emerald' },
                ] as const
              ).map(({ which, p, color }) => (
                <div
                  key={which}
                  className={`space-y-3 rounded-2xl border p-4 ${
                    color === 'indigo'
                      ? 'border-indigo-200 bg-indigo-50/50 dark:border-indigo-900/50 dark:bg-indigo-950/20'
                      : 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/50 dark:bg-emerald-950/20'
                  }`}
                >
                  <div
                    className={`text-xs font-bold ${
                      color === 'indigo' ? 'text-indigo-700 dark:text-indigo-300' : 'text-emerald-700 dark:text-emerald-300'
                    }`}
                  >
                    {which === 'a' ? '商品A' : '商品B'}
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor={`pd-name-${which}`} className={labelClass}>
                      商品名（メモ）
                    </label>
                    <input
                      id={`pd-name-${which}`}
                      type="text"
                      value={p.name}
                      maxLength={30}
                      onChange={(e) => updateProduct(which, { name: e.target.value })}
                      className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label htmlFor={`pd-price-${which}`} className={labelClass}>
                        価格（税込・円）
                      </label>
                      <input
                        id={`pd-price-${which}`}
                        type="number"
                        inputMode="numeric"
                        min={0}
                        step={10}
                        value={p.price || ''}
                        onChange={(e) => updateProduct(which, { price: Math.max(0, Number(e.target.value)) })}
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor={`pd-rate-${which}`} className={labelClass}>
                        ポイント還元率（%）
                      </label>
                      <input
                        id={`pd-rate-${which}`}
                        type="number"
                        inputMode="decimal"
                        min={0}
                        step={0.5}
                        value={p.pointRate || ''}
                        onChange={(e) => updateProduct(which, { pointRate: Math.max(0, Number(e.target.value)) })}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label htmlFor={`pd-qty-${which}`} className={labelClass}>
                        内容量・個数
                      </label>
                      <input
                        id={`pd-qty-${which}`}
                        type="number"
                        inputMode="decimal"
                        min={0}
                        step={1}
                        value={p.qty || ''}
                        onChange={(e) => updateProduct(which, { qty: Math.max(0, Number(e.target.value)) })}
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor={`pd-unit-${which}`} className={labelClass}>
                        単位
                      </label>
                      <select
                        id={`pd-unit-${which}`}
                        value={p.unit}
                        onChange={(e) => updateProduct(which, { unit: e.target.value as UnitKey })}
                        className={selectClass}
                      >
                        {UNITS.map((u) => (
                          <option key={u.key} value={u.key}>
                            {u.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {!sameUnit && (
              <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
                <strong>単位が異なるため単価を比較できません。</strong>
                商品Aは「{unitShort(productA.unit)}」、商品Bは「{unitShort(productB.unit)}」になっています。g同士・ml同士など同じ単位に揃えてください。
              </div>
            )}

            {(!calcA.valid || !calcB.valid) && (
              <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
                内容量（個数）を1以上で入力してください。
              </div>
            )}

            {comparable && (
              <div
                className={`rounded-2xl p-5 text-white shadow-md ${
                  cheaper === 'tie'
                    ? 'bg-gradient-to-br from-slate-600 to-slate-700'
                    : cheaper === 'a'
                      ? 'bg-gradient-to-br from-indigo-600 to-blue-700'
                      : 'bg-gradient-to-br from-emerald-600 to-teal-700'
                }`}
              >
                {cheaper === 'tie' ? (
                  <div className="text-base font-extrabold">実質単価はほぼ同じです</div>
                ) : (
                  <>
                    <div className="text-xs font-semibold text-white/80">実質単価（ポイント還元込み）で比較</div>
                    <div className="mt-1 text-xl font-extrabold sm:text-2xl">
                      🏆 {winnerName || (cheaper === 'a' ? '商品A' : '商品B')} のほうがお得です
                    </div>
                    <div className="mt-2 text-xs leading-relaxed text-white/90">
                      100{unitShort(cheaper === 'a' ? productA.unit : productB.unit)}あたり{' '}
                      <strong className="font-mono">{fmtPer100(diffPer100)}</strong> 安い（
                      <strong className="font-mono">{diffPercent.toFixed(1)}%</strong> お得）／
                      {(winnerName || (cheaper === 'a' ? '商品A' : '商品B'))}と同じ内容量（
                      {winnerQty.toLocaleString('ja-JP')}
                      {unitShort(cheaper === 'a' ? productA.unit : productB.unit)}）を
                      {cheaper === 'a' ? '商品B' : '商品A'}で買うと 実質{' '}
                      <strong className="font-mono">{fmtYen(loserSameQtyCost)}</strong>（+
                      <strong className="font-mono">{fmtYen(loserExtra)}</strong>）かかります
                    </div>
                  </>
                )}
              </div>
            )}

            {/* 比較テーブル */}
            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-xs sm:text-sm">
                <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-3 text-left font-bold">項目</th>
                    <th className="px-4 py-3 text-right font-bold text-indigo-700 dark:text-indigo-400">
                      {productA.name || '商品A'}
                    </th>
                    <th className="px-4 py-3 text-right font-bold text-emerald-700 dark:text-emerald-400">
                      {productB.name || '商品B'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  <tr className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">価格（税込）</td>
                    <td className="px-4 py-2.5 text-right font-mono text-slate-800 dark:text-slate-200">
                      {fmtYen(Math.max(0, productA.price))}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-slate-800 dark:text-slate-200">
                      {fmtYen(Math.max(0, productB.price))}
                    </td>
                  </tr>
                  <tr className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">ポイント還元（{productA.pointRate}%／{productB.pointRate}%）</td>
                    <td className="px-4 py-2.5 text-right font-mono text-emerald-600 dark:text-emerald-400">
                      +{fmtYen(calcA.points)}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-emerald-600 dark:text-emerald-400">
                      +{fmtYen(calcB.points)}
                    </td>
                  </tr>
                  <tr className="bg-slate-50/70 dark:bg-slate-800/40">
                    <td className="px-4 py-2.5 font-bold text-slate-700 dark:text-slate-200">実質価格（価格 − ポイント）</td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                      {fmtYen(calcA.effectivePrice)}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-slate-900 dark:text-white">
                      {fmtYen(calcB.effectivePrice)}
                    </td>
                  </tr>
                  <tr className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">内容量</td>
                    <td className="px-4 py-2.5 text-right font-mono text-slate-800 dark:text-slate-200">
                      {productA.qty.toLocaleString('ja-JP')}
                      {unitShort(productA.unit)}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-slate-800 dark:text-slate-200">
                      {productB.qty.toLocaleString('ja-JP')}
                      {unitShort(productB.unit)}
                    </td>
                  </tr>
                  <tr className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">1{unitShort(productA.unit)}あたり（実質）</td>
                    <td className="px-4 py-2.5 text-right font-mono text-slate-800 dark:text-slate-200">
                      {calcA.valid ? `${fmtUnitPrice(calcA.effUnitPrice)}/${unitShort(productA.unit)}` : '—'}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-slate-800 dark:text-slate-200">
                      {calcB.valid ? `${fmtUnitPrice(calcB.effUnitPrice)}/${unitShort(productB.unit)}` : '—'}
                    </td>
                  </tr>
                  <tr className="bg-indigo-50/70 dark:bg-indigo-950/30">
                    <td className="px-4 py-2.5 font-bold text-indigo-800 dark:text-indigo-200">
                      100{unitShort(productA.unit)}あたり（実質）
                    </td>
                    <td
                      className={`px-4 py-2.5 text-right font-mono font-extrabold ${
                        comparable && cheaper === 'a' ? 'text-indigo-700 dark:text-indigo-300' : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {calcA.valid ? `${fmtPer100(calcA.per100)}/${unitShort(productA.unit)}` : '—'}
                    </td>
                    <td
                      className={`px-4 py-2.5 text-right font-mono font-extrabold ${
                        comparable && cheaper === 'b' ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {calcB.valid ? `${fmtPer100(calcB.per100)}/${unitShort(productB.unit)}` : '—'}
                    </td>
                  </tr>
                  <tr className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                      100{unitShort(productA.unit)}あたり（ポイント還元前）
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-slate-600 dark:text-slate-400">
                      {calcA.valid ? `${fmtPer100(calcA.per100Normal)}/${unitShort(productA.unit)}` : '—'}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-slate-600 dark:text-slate-400">
                      {calcB.valid ? `${fmtPer100(calcB.per100Normal)}/${unitShort(productB.unit)}` : '—'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {!sameUnit && (
              <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                ※ 単価の行は、それぞれ入力された単位（商品A：{unitShort(productA.unit)}／商品B：{unitShort(productB.unit)}）ごとの値です。単位が異なるため大小の比較はできません。
              </p>
            )}
            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              ※ 価格は税込で入力してください（税抜の場合は税込に直してから入力）。実質単価＝（価格 − ポイント）÷ 内容量。100{unitShort(productA.unit)}あたりは、1{unitShort(productA.unit)}あたりの実質単価×100です。ポイントは1円未満を切り捨てています。
            </p>
          </div>
        )}
      </div>

      <AdBanner slotId="ja-point-discount-footer" />

      {/* 解説記事 */}
      <article className="rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-7 text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 sm:p-8 space-y-5">
        <header className="border-b border-slate-100 pb-4 dark:border-slate-800">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            割引・ポイント還元・単価比較のポイント
          </h2>
        </header>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">1. 「%OFF」と「%ポイント還元」は別物</h3>
          <p>
            10%OFFは支払う金額そのものが10%減ります。一方、10%ポイント還元は
            <strong>支払った金額の10%がポイントで戻ってくる</strong>だけなので、実質的な負担は 100 − 10 = 90%、
            つまり約9.1%OFFにとどまります。20%ポイント還元でも実質16.7%OFF（1 − 1 ÷ 1.2）です。
            同じ「20%」なら、20%OFFクーポンのほうが20%ポイント還元よりお得です（ただしポイントは有効期限や利用条件があります）。
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">2. 実質負担額（実質価格）の考え方</h3>
          <p>
            実質価格＝税込価格 − 割引 − クーポン − 獲得ポイントで計算します。
            ポイントで支払った分は現金の支出が減るだけで、保有ポイントという資産を使っているため実質負担は変わりません。
            このページでは「実質負担額＝割引・クーポン後の価格 − 新たに獲得するポイント」として計算し、現金・カードのお支払いとは別に表示しています。
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">3. 割引・クーポン・ポイントの重ね掛け</h3>
          <p>
            ネット通販では「商品の割引 → クーポン → ポイント還元」の順に適用するのが一般的です。
            ポイント還元の対象額は<strong>クーポン・割引後の金額</strong>になることが多いので、このページもその順番で計算しています。
            ただし、サービスによっては割引前の金額が還元の対象になったり、ポイント利用分は還元の対象外になったりします。
            実際の付与ポイントは、各サービスの注文確認画面で確認しましょう。
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">4. 単価比較は「単位を揃えて100あたり」で</h3>
          <p>
            スーパーやドラッグストアでは大容量のほうが割安に見えても、ポイント還元率が高いほうが実質単価で逆転することがあります。
            比べる単位はg同士・ml同士などに揃え、<strong>実質単価＝（価格 − ポイント）÷ 内容量</strong>で比較しましょう。
            100g・100mlあたりに換算すると、桁が揃ってパッと比べやすくなります。
            個数や枚数で売っている商品は「1個あたり」の単価で比べると分かりやすいです（異なる単位のままでは比較できません）。
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">5. 注意点</h3>
          <ul className="list-disc space-y-1 pl-5 text-xs sm:text-sm">
            <li>端数は1円未満を切り捨てた概算です。実際の割引額・付与ポイントは店舗やサービスの計算方法で変わります。</li>
            <li>税込・税抜が混在しないようにしてください（税抜の場合は税込に直してから入力）。</li>
            <li>ポイント還元率は会員ランク・支払方法・キャンペーンで変動します。還元率の数値は各サービスの公式情報を確認してください。</li>
            <li>ポイントは現金ではないため、使う予定が無い・有効期限が近い場合は、還元率ではなく「実際に支払う金額」で比較することも大切です。</li>
          </ul>
        </section>
      </article>
    </div>
  );
};
