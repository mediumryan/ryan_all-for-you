import { useState } from 'react';
import { AdBanner } from '../../components/common/AdBanner';

/* -------------------------------------------------------------------------- */
/*  雇用保険（基本手当）の法定数値                                             */
/*  出典：厚生労働省「雇用保険の基本手当日額の変更」（令和8年7月31日）         */
/*       厚生労働省「基本手当日額の計算式及び金額（令和8年8月1日〜）」         */
/*  適用期間：2026年（令和8年）8月1日 〜 2027年（令和9年）7月31日             */
/*  ※ 次回改定は2027年8月1日予定（毎年8月1日に平均給与額の変動で改定）        */
/* -------------------------------------------------------------------------- */
const WAGE_DAILY_MIN = 3203; // 賃金日額の下限（全年齢共通）
const BENEFIT_DAILY_MIN = 2562; // 基本手当日額の下限（全年齢共通）
const RATE_80_LIMIT = 5480; // 5,480円未満は給付率80%固定
const RATE_50_BREAK_UNDER60 = 13490; // 60歳未満：5,480〜13,490円は80%→50%の逓減、超は50%
const RATE_45_BREAK_60 = 12120; // 60〜64歳：5,480〜12,120円は80%→45%の逓減、超は45%
const BENEFIT_APPLY_FROM = '2026年8月1日';
const BENEFIT_APPLY_UNTIL = '2027年7月31日';

type AgeKey = 'under30' | '30to34' | '35to44' | '45to59' | '60to64';
type ReasonKey = 'jiko' | 'jiko3' | 'kaisha' | 'keiyaku' | 'teinen';
type PeriodKey = 'lt1' | '1to5' | '5to10' | '10to20' | '20plus';
type WageMode = 'monthly' | 'total';

interface AgeBand {
  key: AgeKey;
  label: string;
  /** 基本手当日額の給付率の区分。30〜44歳は同じ式・同じ上限額 */
  rateGroup: 'under60' | '60to64';
  /** 賃金日額の上限額 */
  wageMax: number;
  /** 基本手当日額の上限額（最高額） */
  benefitMax: number;
}

const AGE_BANDS: AgeBand[] = [
  { key: 'under30', label: '29歳以下', rateGroup: 'under60', wageMax: 14900, benefitMax: 7450 },
  { key: '30to34', label: '30〜34歳', rateGroup: 'under60', wageMax: 16540, benefitMax: 8270 },
  { key: '35to44', label: '35〜44歳', rateGroup: 'under60', wageMax: 16540, benefitMax: 8270 },
  { key: '45to59', label: '45〜59歳', rateGroup: 'under60', wageMax: 18220, benefitMax: 9110 },
  { key: '60to64', label: '60〜64歳', rateGroup: '60to64', wageMax: 17400, benefitMax: 7830 },
];

interface ReasonInfo {
  key: ReasonKey;
  label: string;
  note: string;
  /** 給付制限の月数（0＝なし） */
  restrictionMonths: 0 | 1 | 3;
  /** 特定受給資格者（または暫定措置で同じ日数になる特定理由離職者）の日数表を使うか */
  specific: boolean;
}

const REASONS: ReasonInfo[] = [
  {
    key: 'jiko',
    label: '自己都合（正当な理由のない退職）',
    note: '給付制限は原則1か月（待期7日の後）',
    restrictionMonths: 1,
    specific: false,
  },
  {
    key: 'jiko3',
    label: '自己都合（5年以内に3回目以上）',
    note: '5年間に2回を超える自己都合退職・受給資格決定があった場合は給付制限3か月',
    restrictionMonths: 3,
    specific: false,
  },
  {
    key: 'kaisha',
    label: '会社都合（倒産・解雇など）',
    note: '特定受給資格者：給付制限なし・所定給付日数が多め',
    restrictionMonths: 0,
    specific: true,
  },
  {
    key: 'keiyaku',
    label: '契約期間満了（更新なし）',
    note: '特定理由離職者：令和9年3月31日までの離職は暫定的に特定受給資格者と同じ日数・給付制限なし',
    restrictionMonths: 0,
    specific: true,
  },
  {
    key: 'teinen',
    label: '定年・その他（自己都合以外）',
    note: '給付制限なし・一般の所定給付日数',
    restrictionMonths: 0,
    specific: false,
  },
];

const PERIODS: { key: PeriodKey; label: string }[] = [
  { key: 'lt1', label: '1年未満' },
  { key: '1to5', label: '1年以上5年未満' },
  { key: '5to10', label: '5年以上10年未満' },
  { key: '10to20', label: '10年以上20年未満' },
  { key: '20plus', label: '20年以上' },
];

/** 一般の受給資格者（自己都合・定年など）の所定給付日数（雇用保険法第22条第1項） */
const GENERAL_DAYS: Record<PeriodKey, number> = {
  lt1: 0, // 受給資格要件（離職前2年間に被保険者期間12か月以上）を満たさない
  '1to5': 90,
  '5to10': 90,
  '10to20': 120,
  '20plus': 150,
};

/**
 * 特定受給資格者（倒産・解雇など）の所定給付日数（雇用保険法第23条第1項）
 * 30歳未満には20年以上の区分がないため、10年以上と同じ180日として扱う。
 */
const SPECIFIC_DAYS: Record<AgeKey, Record<PeriodKey, number>> = {
  under30: { lt1: 90, '1to5': 90, '5to10': 120, '10to20': 180, '20plus': 180 },
  '30to34': { lt1: 90, '1to5': 120, '5to10': 180, '10to20': 210, '20plus': 240 },
  '35to44': { lt1: 90, '1to5': 150, '5to10': 180, '10to20': 240, '20plus': 270 },
  '45to59': { lt1: 90, '1to5': 180, '5to10': 240, '10to20': 270, '20plus': 330 },
  '60to64': { lt1: 90, '1to5': 150, '5to10': 180, '10to20': 210, '20plus': 240 },
};

const QUICK_WAGES = [4000, 6000, 8000, 10000, 12000, 14000, 16000, 18000, 20000];
const MONTHLY_PRESETS = [200000, 250000, 300000, 400000, 500000];
const QUICK_AGE_BANDS = ['under30', '30to34', '45to59', '60to64'] as AgeKey[];

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

/**
 * 基本手当日額を計算する（1円未満は切り捨て）
 * 賃金日額 w を上限・下限で丸めたうえで、年齢区分ごとの給付率を掛ける。
 */
function calcBenefit(
  wageDailyRaw: number,
  band: AgeBand
): { wageDaily: number; benefitDaily: number; ratePercent: number; capped: 'min' | 'max' | null } {
  const capped: 'min' | 'max' | null =
    wageDailyRaw < WAGE_DAILY_MIN ? 'min' : wageDailyRaw > band.wageMax ? 'max' : null;
  const w = Math.min(Math.max(wageDailyRaw, WAGE_DAILY_MIN), band.wageMax);

  let y: number;
  if (w < RATE_80_LIMIT) {
    y = 0.8 * w;
  } else if (band.rateGroup === 'under60') {
    if (w <= RATE_50_BREAK_UNDER60) {
      y = 0.8 * w - 0.3 * ((w - RATE_80_LIMIT) / (RATE_50_BREAK_UNDER60 - RATE_80_LIMIT)) * w;
    } else {
      y = 0.5 * w;
    }
  } else {
    if (w <= RATE_45_BREAK_60) {
      const declining = 0.8 * w - 0.35 * ((w - RATE_80_LIMIT) / (RATE_45_BREAK_60 - RATE_80_LIMIT)) * w;
      const flat = 0.05 * w + 12120 * 0.4; // 0.05w + 4,848 のいずれか低い方
      y = Math.min(declining, flat);
    } else {
      y = 0.45 * w;
    }
  }

  const benefitDaily = Math.min(Math.max(Math.floor(y), BENEFIT_DAILY_MIN), band.benefitMax);
  return { wageDaily: w, benefitDaily, ratePercent: (benefitDaily / w) * 100, capped };
}

function parseDateInput(value: string): Date | null {
  const parts = value.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return null;
  const [y, m, d] = parts;
  if (y < 2000 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return null;
  const date = new Date(y, m - 1, d);
  return date.getMonth() === m - 1 && date.getDate() === d ? date : null;
}

function addDays(date: Date, n: number): Date {
  const r = new Date(date);
  r.setDate(r.getDate() + n);
  return r;
}

function addMonths(date: Date, n: number): Date {
  const r = new Date(date);
  r.setMonth(r.getMonth() + n);
  return r;
}

function formatJaDate(date: Date): string {
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日（${WEEKDAYS[date.getDay()]}）`;
}

export const UnemploymentBenefitPage = () => {
  const [today] = useState(() => new Date());
  const [wageMode, setWageMode] = useState<WageMode>('monthly');
  const [monthlyWage, setMonthlyWage] = useState<number>(300000);
  const [totalWage, setTotalWage] = useState<number>(1800000);
  const [ageKey, setAgeKey] = useState<AgeKey>('30to34');
  const [reasonKey, setReasonKey] = useState<ReasonKey>('jiko');
  const [periodKey, setPeriodKey] = useState<PeriodKey>('5to10');
  const [procedureDate, setProcedureDate] = useState<string>(
    () =>
      `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  );

  const band = AGE_BANDS.find((b) => b.key === ageKey) ?? AGE_BANDS[0];
  const reason = REASONS.find((r) => r.key === reasonKey) ?? REASONS[0];

  const totalWage6m = wageMode === 'monthly' ? Math.max(0, monthlyWage) * 6 : Math.max(0, totalWage);
  const wageDailyRaw = Math.floor(totalWage6m / 180);
  const calc = calcBenefit(wageDailyRaw, band);

  const dayCount = reason.specific ? SPECIFIC_DAYS[band.key][periodKey] : GENERAL_DAYS[periodKey];
  const eligible = dayCount > 0;
  const totalBenefit = eligible ? calc.benefitDaily * dayCount : null;
  const per28Days = calc.benefitDaily * 28;

  // 支給開始までの目安（待期7日＋給付制限）
  const procDate = parseDateInput(procedureDate) ?? today;
  const waitingEnd = addDays(procDate, 7); // 手続き日から7日間の待期期間の満了日
  const restrictionStart = addDays(waitingEnd, 1); // 給付制限は待期満了の翌日から
  const benefitEligibleFrom =
    reason.restrictionMonths > 0 ? addMonths(restrictionStart, reason.restrictionMonths) : restrictionStart;
  const restrictionEnd = addDays(benefitEligibleFrom, -1);

  const fmtYen = (n: number) => `¥${Math.round(n).toLocaleString('ja-JP')}`;

  const selectClass =
    'w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white';

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            EMPLOYMENT INSURANCE BENEFIT SIMULATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            失業保険（雇用保険・基本手当）給付額シミュレーター
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            退職前の賃金・離職時の年齢・離職理由・被保険者期間から、基本手当日額・所定給付日数・受給総額の目安と、給付制限・支給開始のタイミングを計算します。
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
              令和8年8月1日〜令和9年7月31日 適用の料率
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              厚生労働省の計算式・上限額に対応
            </span>
          </div>
        </div>

        {/* 賃金入力 */}
        <div className="mt-6">
          <div
            className="grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-800"
            role="tablist"
            aria-label="賃金の入力方法"
          >
            <button
              type="button"
              role="tab"
              aria-selected={wageMode === 'monthly'}
              onClick={() => setWageMode('monthly')}
              className={`min-h-[44px] rounded-xl text-xs font-bold transition sm:text-sm ${
                wageMode === 'monthly'
                  ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
              }`}
            >
              月給（平均）から計算
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={wageMode === 'total'}
              onClick={() => setWageMode('total')}
              className={`min-h-[44px] rounded-xl text-xs font-bold transition sm:text-sm ${
                wageMode === 'total'
                  ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
              }`}
            >
              6か月の合計から計算
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              {wageMode === 'monthly' ? (
                <>
                  <label htmlFor="ub-monthly" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    退職前6か月の平均月給（毎月決まって支払われた賃金・税込）
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="ub-monthly"
                      type="number"
                      inputMode="numeric"
                      min={0}
                      step={10000}
                      value={monthlyWage || ''}
                      onChange={(e) => setMonthlyWage(Math.max(0, Number(e.target.value)))}
                      className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-lg font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                    <span className="shrink-0 text-sm font-bold text-slate-600 dark:text-slate-300">円</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {MONTHLY_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setMonthlyWage(preset)}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                          monthlyWage === preset
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {preset.toLocaleString('ja-JP')}円
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <label htmlFor="ub-total" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    退職前6か月に支払われた賃金の合計（税込）
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="ub-total"
                      type="number"
                      inputMode="numeric"
                      min={0}
                      step={10000}
                      value={totalWage || ''}
                      onChange={(e) => setTotalWage(Math.max(0, Number(e.target.value)))}
                      className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-lg font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                    <span className="shrink-0 text-sm font-bold text-slate-600 dark:text-slate-300">円</span>
                  </div>
                </>
              )}
              <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                賞与・退職金は含めません。基本給のほか、残業代・通勤手当・住宅手当など毎月決まって支払われた賃金を含めます。
                月給の場合は「月給 × 6 ÷ 180」＝「月給 ÷ 30」が賃金日額の目安です。
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="ub-age" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  離職時の年齢
                </label>
                <select id="ub-age" value={ageKey} onChange={(e) => setAgeKey(e.target.value as AgeKey)} className={selectClass}>
                  {AGE_BANDS.map((b) => (
                    <option key={b.key} value={b.key}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="ub-period" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  被保険者期間（算定基礎期間）
                </label>
                <select
                  id="ub-period"
                  value={periodKey}
                  onChange={(e) => setPeriodKey(e.target.value as PeriodKey)}
                  className={selectClass}
                >
                  {PERIODS.map((p) => (
                    <option key={p.key} value={p.key}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <label htmlFor="ub-reason" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  離職理由
                </label>
                <select
                  id="ub-reason"
                  value={reasonKey}
                  onChange={(e) => setReasonKey(e.target.value as ReasonKey)}
                  className={selectClass}
                >
                  {REASONS.map((r) => (
                    <option key={r.key} value={r.key}>
                      {r.label}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">※ {reason.note}</p>
              </div>
            </div>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            ※ 30〜44歳は基本手当日額の計算式・上限額が同じです（所定給付日数は30〜34歳と35〜44歳で異なるため分けています）。
            被保険者期間は、直近の同じ事業主で雇用保険に入っていた期間（算定基礎期間）です。
          </p>
        </div>

        {/* 受給資格の注意 */}
        {!eligible && (
          <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
            <strong>受給資格の要件を満たさない可能性があります。</strong>
            自己都合・定年などで離職した場合、基本手当を受けるには離職前2年間に被保険者期間が通算12か月以上必要です。
            会社都合（倒産・解雇など）の場合は離職前1年間に通算6か月以上で対象になります。
          </div>
        )}

        {/* 計算結果 */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 p-5 text-white shadow-md sm:col-span-2">
            <div className="text-xs font-semibold text-indigo-100">基本手当日額（1日あたり・1円未満切り捨て）</div>
            <div className="mt-1 font-mono text-3xl font-black sm:text-4xl">
              {fmtYen(calc.benefitDaily)}
              <span className="ml-1 text-base font-bold text-indigo-100">/ 日</span>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-3 border-t border-white/20 pt-3 text-xs sm:grid-cols-3">
              <div>
                <span className="text-indigo-200">賃金日額</span>
                <div className="mt-0.5 font-mono text-sm font-bold">{fmtYen(calc.wageDaily)}</div>
              </div>
              <div>
                <span className="text-indigo-200">給付率（基本手当日額 ÷ 賃金日額）</span>
                <div className="mt-0.5 font-mono text-sm font-bold text-amber-200">{calc.ratePercent.toFixed(1)}%</div>
              </div>
              <div>
                <span className="text-indigo-200">4週間（28日）ごとの認定で</span>
                <div className="mt-0.5 font-mono text-sm font-bold">約 {fmtYen(per28Days)}</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">賃金日額（退職前6か月の賃金 ÷ 180）</div>
            <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
              {fmtYen(calc.wageDaily)}
            </div>
            <div className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {wageMode === 'monthly'
                ? `${Math.round(monthlyWage).toLocaleString('ja-JP')}円 × 6 ÷ 180 ≒ ${wageDailyRaw.toLocaleString('ja-JP')}円`
                : `${Math.round(totalWage).toLocaleString('ja-JP')}円 ÷ 180 ≒ ${wageDailyRaw.toLocaleString('ja-JP')}円`}
              <br />
              {calc.capped === 'max' && (
                <span className="font-bold text-amber-700 dark:text-amber-300">
                  上限額（{band.label}：{band.wageMax.toLocaleString('ja-JP')}円）を適用
                </span>
              )}
              {calc.capped === 'min' && (
                <span className="font-bold text-amber-700 dark:text-amber-300">
                  下限額（{WAGE_DAILY_MIN.toLocaleString('ja-JP')}円）を適用
                </span>
              )}
              {calc.capped === null && <>上限・下限の範囲内（{band.label}の上限 {band.wageMax.toLocaleString('ja-JP')}円）</>}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">所定給付日数</div>
            <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
              {eligible ? `${dayCount}日` : '—'}
            </div>
            <div className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {reason.specific ? '特定受給資格者（会社都合など）の日数表' : '一般の受給資格者（自己都合・定年など）の日数表'}
              <br />
              {band.label}・被保険者期間 {PERIODS.find((p) => p.key === periodKey)?.label}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 sm:col-span-2">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              受給総額の目安（基本手当日額 × 所定給付日数）
            </div>
            <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-white">
              {totalBenefit !== null ? fmtYen(totalBenefit) : '—'}
            </div>
            <div className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              {totalBenefit !== null
                ? `${fmtYen(calc.benefitDaily)} × ${dayCount}日 ＝ ${fmtYen(totalBenefit)}（全期間を失業の状態で受け取った場合の目安）`
                : '所定給付日数の要件を満たさないため計算できません'}
            </div>
          </div>
        </div>

        {/* 支給開始のタイミング */}
        <div className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              ⏱ 支給開始までのタイミング（待期7日＋給付制限）
            </h2>
            <div className="space-y-1">
              <label htmlFor="ub-proc" className="block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                受給手続き日（ハローワークでの初回手続き・目安）
              </label>
              <input
                id="ub-proc"
                type="date"
                value={procedureDate}
                onChange={(e) => setProcedureDate(e.target.value)}
                className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
          </div>

          <ol className="space-y-2.5 text-xs">
            <li className="flex items-start gap-2.5 rounded-xl bg-white p-3 dark:bg-slate-900">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-bold text-white">
                1
              </span>
              <div>
                <div className="font-bold text-slate-900 dark:text-white">受給手続き（受給資格決定）</div>
                <div className="mt-0.5 text-slate-600 dark:text-slate-300">
                  {formatJaDate(procDate)} — 離職の翌日から1年以内に、住所地のハローワークで手続きします（離職票・身分証明書など）。
                </div>
              </div>
            </li>
            <li className="flex items-start gap-2.5 rounded-xl bg-white p-3 dark:bg-slate-900">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-bold text-white">
                2
              </span>
              <div>
                <div className="font-bold text-slate-900 dark:text-white">待期期間：7日間（この間は支給なし）</div>
                <div className="mt-0.5 text-slate-600 dark:text-slate-300">
                  手続き日から7日間 → 待期満了は {formatJaDate(waitingEnd)}
                </div>
              </div>
            </li>
            <li className="flex items-start gap-2.5 rounded-xl bg-white p-3 dark:bg-slate-900">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-bold text-white">
                3
              </span>
              <div>
                <div className="font-bold text-slate-900 dark:text-white">
                  給付制限：{reason.restrictionMonths > 0 ? `${reason.restrictionMonths}か月` : 'なし'}
                </div>
                <div className="mt-0.5 text-slate-600 dark:text-slate-300">
                  {reason.restrictionMonths > 0 ? (
                    <>
                      待期満了の翌日から{reason.restrictionMonths}か月間（{formatJaDate(restrictionStart)}〜
                      {formatJaDate(restrictionEnd)}）→ 明けは {formatJaDate(benefitEligibleFrom)}
                    </>
                  ) : (
                    <>自己都合以外（会社都合・定年・契約期間満了など）は給付制限がありません。</>
                  )}
                </div>
              </div>
            </li>
            <li className="flex items-start gap-2.5 rounded-xl bg-white p-3 dark:bg-slate-900">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-bold text-white">
                4
              </span>
              <div>
                <div className="font-bold text-slate-900 dark:text-white">失業認定（4週間に1回）→ 支給</div>
                <div className="mt-0.5 text-slate-600 dark:text-slate-300">
                  支給対象は <strong>{formatJaDate(benefitEligibleFrom)}</strong> 以降。実際の支給は、この日以降の最初の認定日（ハローワークが指定）から始まり、原則4週間に1回・直前28日分が振り込まれます。
                </div>
              </div>
            </li>
          </ol>

          <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            ※ 日付は手続き日から単純計算した目安です。実際の待期・給付制限の数え方や認定日は、ハローワークの案内に従ってください。
            受給期間は離職の日の翌日から1年で、この期間内に所定給付日数分を受け取れなかった分は失われます（再就職が早ければ再就職手当の対象になる場合があります）。
          </p>
        </div>

        {/* 基本手当日額 早見表 */}
        <div className="mt-8 space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              基本手当日額 早見表（{BENEFIT_APPLY_FROM}〜{BENEFIT_APPLY_UNTIL}適用）
            </h2>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">単位：円／1日・1円未満切り捨て</span>
          </div>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <tr>
                  <th className="px-3 py-2.5 font-bold">賃金日額</th>
                  {QUICK_AGE_BANDS.map((key) => {
                    const b = AGE_BANDS.find((x) => x.key === key) ?? AGE_BANDS[0];
                    return (
                      <th key={key} className="px-3 py-2.5 text-right font-bold">
                        {b.label}
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {QUICK_WAGES.map((row) => {
                  const isCurrent = row === calc.wageDaily;
                  return (
                    <tr
                      key={row}
                      className={isCurrent ? 'bg-indigo-50/70 dark:bg-indigo-950/30' : 'bg-white dark:bg-slate-900'}
                    >
                      <td className="px-3 py-2 font-mono font-bold text-slate-900 dark:text-white">
                        {row.toLocaleString('ja-JP')}円
                      </td>
                      {QUICK_AGE_BANDS.map((key) => {
                        const b = AGE_BANDS.find((x) => x.key === key) ?? AGE_BANDS[0];
                        return (
                          <td
                            key={key}
                            className="px-3 py-2 text-right font-mono text-slate-700 dark:text-slate-300"
                          >
                            {calcBenefit(row, b).benefitDaily.toLocaleString('ja-JP')}円
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            ※ 賃金日額が上限額を超える場合は上限額（29歳以下 14,900円／30〜44歳 16,540円／45〜59歳 18,220円／60〜64歳 17,400円）を、
            下限額（3,203円）を下回る場合は下限額を適用します。基本手当日額の上限は 7,450円／8,270円／9,110円／7,830円、下限は全年齢共通で 2,562円です。
          </p>
        </div>

        {/* 所定給付日数 早見表 */}
        <div className="mt-8 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">所定給付日数 早見表</h2>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs">
              <caption className="bg-slate-50 px-3 py-2 text-left text-[11px] font-bold text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                ① 一般の受給資格者（自己都合・定年など）— 年齢を問わず同じ日数
              </caption>
              <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <tr>
                  {PERIODS.filter((p) => p.key !== 'lt1').map((p) => (
                    <th key={p.key} className="px-3 py-2 text-right font-bold">
                      {p.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-slate-900">
                <tr>
                  {PERIODS.filter((p) => p.key !== 'lt1').map((p) => (
                    <td
                      key={p.key}
                      className={`px-3 py-2 text-right font-mono font-bold ${
                        !reason.specific && periodKey === p.key
                          ? 'text-indigo-700 dark:text-indigo-300'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {GENERAL_DAYS[p.key]}日
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs">
              <caption className="bg-slate-50 px-3 py-2 text-left text-[11px] font-bold text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                ② 特定受給資格者（倒産・解雇など）／特定理由離職者（契約期間満了・更新なし：令和9年3月31日離職分まで）
              </caption>
              <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <tr>
                  <th className="px-3 py-2 font-bold">離職時の年齢</th>
                  {PERIODS.map((p) => (
                    <th key={p.key} className="px-2 py-2 text-right font-bold whitespace-nowrap">
                      {p.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {AGE_BANDS.map((b) => (
                  <tr
                    key={b.key}
                    className={
                      b.key === band.key && reason.specific
                        ? 'bg-indigo-50/70 dark:bg-indigo-950/30'
                        : 'bg-white dark:bg-slate-900'
                    }
                  >
                    <td className="px-3 py-2 font-bold text-slate-900 dark:text-white">{b.label}</td>
                    {PERIODS.map((p) => (
                      <td
                        key={p.key}
                        className={`px-2 py-2 text-right font-mono ${
                          b.key === band.key && periodKey === p.key && reason.specific
                            ? 'font-bold text-indigo-700 dark:text-indigo-300'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {SPECIFIC_DAYS[b.key][p.key]}日
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            ※ 特定受給資格者の所定給付日数は、離職日の年齢と算定基礎期間で決まります（雇用保険法第23条）。30歳未満には20年以上の区分がないため、10年以上と同じ日数として表示しています。
            一定の障害がある方（就職困難者）は別の日数表になります（45歳未満：最大300日、45歳以上65歳未満：最大360日）。
          </p>
        </div>
      </div>

      <AdBanner slotId="ja-unemployment-benefit-footer" />

      {/* 解説記事 */}
      <article className="rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-7 text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 sm:p-8 space-y-5">
        <header className="border-b border-slate-100 pb-4 dark:border-slate-800">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            失業保険（基本手当）の計算方法と注意点
          </h2>
        </header>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">1. 基本手当の計算の流れ</h3>
          <p>
            雇用保険の失業給付（基本手当）は、
            <strong>①賃金日額 → ②給付率 → ③基本手当日額 → ④所定給付日数</strong>
            の順に計算します。賃金日額は「離職前6か月に毎月決まって支払われた賃金の合計 ÷ 180」で求め、1円未満を切り捨てます。
            そこに年齢区分ごとの給付率（80%〜45%）を掛けたものが基本手当日額で、1円未満は切り捨て。
            さらに賃金日額・基本手当日額には上限額と下限額があり、実際の支給額はハローワークが離職票などで決定します。
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            2. 令和8年8月1日〜令和9年7月31日適用の上限・下限（2026年8月改定）
          </h3>
          <p>
            基本手当日額の算定基礎は毎年8月1日に改定されます。2026年（令和8年）8月1日からの主な数値は次のとおりです（厚生労働省公表資料より）。
          </p>
          <ul className="list-disc space-y-1 pl-5 text-xs sm:text-sm">
            <li>賃金日額の上限：29歳以下 14,900円／30〜44歳 16,540円／45〜59歳 18,220円／60〜64歳 17,400円</li>
            <li>基本手当日額の上限：7,450円／8,270円／9,110円／7,830円</li>
            <li>賃金日額の下限：3,203円／基本手当日額の下限：2,562円（全年齢共通）</li>
            <li>給付率：5,480円未満は80%、60歳未満は5,480〜13,490円で80%→50%、13,490円超は50%。60〜64歳は5,480〜12,120円で80%→45%、12,120円超は45%。</li>
          </ul>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            ※ 次の改定は2027年（令和9年）8月1日予定です。2026年8月1日以降に離職した人の基本手当日額は、この改定後の数値で計算されます。
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">3. 所定給付日数と離職理由</h3>
          <p>
            自己都合・定年などの一般の受給資格者は、被保険者期間10年未満で90日、10年以上20年未満で120日、20年以上で150日です。
            倒産・解雇などの特定受給資格者は年齢と被保険者期間に応じて90〜330日と長く、受給に必要な被保険者期間も
            「離職前1年間に6か月以上」と緩和されます。また、有期契約の更新を希望したのに更新されなかった場合などは
            <strong>特定理由離職者</strong>となり、令和9年3月31日までの離職分は暫定的に特定受給資格者と同じ日数が適用されます。
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">4. 給付制限と支給開始まで（2025年4月以降のルール）</h3>
          <p>
            正当な理由なく自己都合で退職した場合、受給手続きから7日間の待期期間の後に給付制限があります。
            2025年（令和7年）4月1日以降の離職では<strong>給付制限は原則1か月</strong>に短縮されました（それ以前の離職は原則2か月）。
            ただし、退職日から遡って5年間に2回を超えて自己都合退職・受給資格決定があった場合と、重責解雇の場合は3か月です。
            会社都合などの特定受給資格者・特定理由離職者は給付制限がありません。
            また、リ・スキリングのための教育訓練（教育訓練給付の対象講座など）を受ける場合は給付制限が解除されます。
          </p>
          <p>
            基本手当は失業認定日ごとに支給され、認定日は原則4週間に1回・ハローワークが指定します。受給期間は離職の日の翌日から1年です。
            早期に再就職した場合は、要件を満たすと残日数に応じた再就職手当を受けられることがあります。
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">5. 使うときの注意点</h3>
          <ul className="list-disc space-y-1 pl-5 text-xs sm:text-sm">
            <li>表示は概算の目安で、実際の支給額・日数はハローワークが離職票・被保険者期間・離職理由を審査して決定します。</li>
            <li>賞与・退職金・臨時に支払われた賃金は、賃金日額の計算に含めません。</li>
            <li>65歳以上で離職した場合は基本手当ではなく、高年齢求職者給付金（一時金）の対象になります。</li>
            <li>給付制限中や受給中のアルバイトは収入の申告が必要です。就職（雇用保険の一般被保険者になる就職）をした場合は受給が止まります。</li>
            <li>このページの計算結果をそのまま提出書類に使わず、必ずハローワークや雇用保険受給資格者証で確認してください。</li>
          </ul>
        </section>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300 space-y-1.5">
          <div className="font-bold text-slate-800 dark:text-slate-100">出典（厚生労働省）</div>
          <ul className="space-y-1">
            <li>
              ・
              <a
                href="https://www.mhlw.go.jp/stf/newpage_74837.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 underline dark:text-indigo-400"
              >
                雇用保険の基本手当日額の変更（令和8年7月31日）
              </a>
              — 上限・下限額、給付率の変更内容
            </li>
            <li>
              ・
              <a
                href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000160564_00050.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 underline dark:text-indigo-400"
              >
                令和8年8月1日からの基本手当日額等の適用について
              </a>
              — リーフレット・計算式（
              <a
                href="https://www.mhlw.go.jp/content/001726936.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 underline dark:text-indigo-400"
              >
                基本手当日額の計算式及び金額
              </a>
              ）
            </li>
            <li>
              ・
              <a
                href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000139508.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 underline dark:text-indigo-400"
              >
                Q&amp;A〜労働者の皆様へ（基本手当、再就職手当）〜
              </a>
              — 待期・給付制限・認定日の取扱い
            </li>
            <li>・雇用保険法 第16条・第17条（給付率・賃金日額）、第22条・第23条（所定給付日数）、第20条（支給期間）</li>
          </ul>
        </div>
      </article>
    </div>
  );
};
