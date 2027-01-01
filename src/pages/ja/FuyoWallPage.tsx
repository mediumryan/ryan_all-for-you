import { useState } from 'react';
import { AdBanner } from '../../components/common/AdBanner';
import { NENSHU_WALLS_2027, evaluateNenshuWalls } from '../../utils/jaTax';

type InputMode = 'hourly' | 'annual';
type CompanySize = 'large' | 'small';

const HOURLY_PRESETS = [1000, 1100, 1200, 1300, 1500];
const HOURS_PRESETS = [10, 15, 20, 25, 30, 40];
const ANNUAL_PRESETS = [100, 110, 120, 130, 150, 170, 180, 200];

/** ゲージの最大値（207万円の壁の少し上） */
const GAUGE_MAX = 2_200_000;

export const FuyoWallPage = () => {
  const [inputMode, setInputMode] = useState<InputMode>('hourly');
  const [hourlyWage, setHourlyWage] = useState<number>(1200);
  const [weeklyHours, setWeeklyHours] = useState<number>(20);
  const [annualMan, setAnnualMan] = useState<number>(150);
  const [companySize, setCompanySize] = useState<CompanySize>('large');

  const annualIncome =
    inputMode === 'hourly'
      ? Math.floor(Math.max(0, hourlyWage) * Math.max(0, weeklyHours) * 52)
      : Math.round(Math.max(0, annualMan) * 10000);

  const walls = evaluateNenshuWalls(annualIncome);
  const nextWall = walls.find((w) => !w.reached);
  const incomeAt20h = Math.floor(Math.max(0, hourlyWage) * 20 * 52);

  const joinsSocialInsurance =
    inputMode === 'hourly' ? weeklyHours >= 20 && companySize === 'large' : null;

  const fmt = (n: number) => `${Math.round(n).toLocaleString('ja-JP')}円`;
  const fmtMan = (n: number) => `${(n / 10000).toLocaleString('ja-JP', { maximumFractionDigits: 1 })}万円`;
  const gaugePct = Math.min(100, (annualIncome / GAUGE_MAX) * 100);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            INCOME WALL SIMULATOR (2026・2027)
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            扶養の壁・年収の壁シミュレーター
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            時給×週の労働時間、または年収から、119万・130万・136万・169万・178万・207万円の各「壁」まであとどのくらいかを確認できます。
          </p>
        </div>

        {/* 入力モード */}
        <div
          className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-800"
          role="tablist"
          aria-label="入力方法"
        >
          <button
            type="button"
            role="tab"
            aria-selected={inputMode === 'hourly'}
            onClick={() => setInputMode('hourly')}
            className={`min-h-[44px] rounded-xl text-xs font-bold transition sm:text-sm ${
              inputMode === 'hourly'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            ⏰ 時給×週の労働時間
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={inputMode === 'annual'}
            onClick={() => setInputMode('annual')}
            className={`min-h-[44px] rounded-xl text-xs font-bold transition sm:text-sm ${
              inputMode === 'annual'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            💰 年収を直接入力
          </button>
        </div>

        {inputMode === 'hourly' ? (
          <div className="mt-6 space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="wall-hourly"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  時給
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="wall-hourly"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={10}
                    value={hourlyWage || ''}
                    onChange={(e) => setHourlyWage(Math.max(0, Number(e.target.value)))}
                    className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-base font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                  <span className="shrink-0 text-sm font-bold text-slate-600 dark:text-slate-300">円</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {HOURLY_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setHourlyWage(preset)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                        hourlyWage === preset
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
                  htmlFor="wall-hours"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  週の所定労働時間
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="wall-hours"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={1}
                    value={weeklyHours || ''}
                    onChange={(e) => setWeeklyHours(Math.max(0, Number(e.target.value)))}
                    className="min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-base font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                  <span className="shrink-0 text-sm font-bold text-slate-600 dark:text-slate-300">時間</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {HOURS_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setWeeklyHours(preset)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                        weeklyHours === preset
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      週{preset}時間
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                勤務先の従業員数（厚生年金の被保険者数）
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setCompanySize('large')}
                  aria-pressed={companySize === 'large'}
                  className={`min-h-[48px] rounded-xl border px-3 py-2 text-left transition ${
                    companySize === 'large'
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                      : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <span className="block text-xs font-bold">51人以上</span>
                  <span
                    className={`mt-0.5 block text-[10px] ${
                      companySize === 'large' ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    2027年10月から36人以上
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setCompanySize('small')}
                  aria-pressed={companySize === 'small'}
                  className={`min-h-[48px] rounded-xl border px-3 py-2 text-left transition ${
                    companySize === 'small'
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                      : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <span className="block text-xs font-bold">50人以下</span>
                  <span
                    className={`mt-0.5 block text-[10px] ${
                      companySize === 'small' ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    要件を満たせば任意で加入可
                  </span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6">
            <label
              htmlFor="wall-annual"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              年収（給与収入）
            </label>
            <div className="flex items-center gap-2">
              <input
                id="wall-annual"
                type="number"
                inputMode="numeric"
                min={0}
                step={5}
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
        )}

        {/* 結果カード */}
        <div className="mt-7 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 p-5 text-white shadow-lg sm:p-6">
          <div className="flex flex-col justify-between gap-3 border-b border-white/20 pb-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs text-indigo-100">
                {inputMode === 'hourly' ? '年収の見込み（時給×週時間×52週）' : '年収（入力値）'}
              </span>
              <div className="mt-1 font-mono text-3xl font-black sm:text-4xl">{fmt(annualIncome)}</div>
              <div className="mt-1 text-xs text-indigo-100">
                月収の目安 <span className="font-mono font-bold text-white">{fmt(annualIncome / 12)}</span>
              </div>
            </div>
            {nextWall ? (
              <div className="rounded-xl bg-white/15 px-4 py-2.5 backdrop-blur-sm">
                <div className="text-[10px] text-indigo-100">次に意識する壁</div>
                <div className="text-sm font-black">{nextWall.label}</div>
                <div className="mt-0.5 font-mono text-lg font-black text-amber-200">
                  あと {fmt(nextWall.remaining)}
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-white/15 px-4 py-2.5 text-sm font-black backdrop-blur-sm">
                表示中のすべての壁を超えています
              </div>
            )}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
            <div>
              <span className="text-indigo-200">所得税（178万円）まで</span>
              <div className="mt-0.5 font-mono text-sm font-bold">
                {annualIncome > 1_780_000 ? '超過' : `あと ${fmt(1_780_000 - annualIncome)}`}
              </div>
            </div>
            <div>
              <span className="text-indigo-200">社会保険の扶養（130万円）まで</span>
              <div className="mt-0.5 font-mono text-sm font-bold">
                {annualIncome > 1_300_000 ? '超過' : `あと ${fmt(1_300_000 - annualIncome)}`}
              </div>
            </div>
          </div>
        </div>

        {/* ゲージ */}
        <div className="mt-6 rounded-2xl border border-slate-200 p-4 dark:border-slate-800 sm:p-5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
            <span>壁までの位置（0〜220万円）</span>
            <span className="font-mono text-indigo-600 dark:text-indigo-400">{fmtMan(annualIncome)}</span>
          </div>
          <div className="relative mt-8 mb-7 h-4 w-full rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-4 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all"
              style={{ width: `${gaugePct}%` }}
            />
            {NENSHU_WALLS_2027.map((wall) => {
              const left = Math.min(100, (wall.amount / GAUGE_MAX) * 100);
              const reached = annualIncome > wall.amount;
              return (
                <div
                  key={wall.id}
                  className="absolute top-0 h-4"
                  style={{ left: `${left}%`, transform: 'translateX(-50%)' }}
                  title={`${wall.label}（${fmtMan(wall.amount)}）`}
                >
                  <div
                    className={`mx-auto h-4 w-0.5 ${
                      reached ? 'bg-white/80' : 'bg-slate-400 dark:bg-slate-500'
                    }`}
                  />
                  <span className="absolute left-1/2 top-5 -translate-x-1/2 whitespace-nowrap text-[9px] font-bold text-slate-500 dark:text-slate-400">
                    {Math.round(wall.amount / 10000)}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            横軸の数字は各壁の金額（万円）。バーの伸び具合が現在の年収の位置です。
          </p>
        </div>

        {/* 各壁のカード */}
        <div className="mt-6 space-y-3">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">各「年収の壁」の判定</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {walls.map((wall) => (
              <div
                key={wall.id}
                className={`rounded-xl border p-4 ${
                  wall.reached
                    ? 'border-amber-200 bg-amber-50/70 dark:border-amber-900/50 dark:bg-amber-950/20'
                    : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-800/30'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    {wall.label}
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      wall.reached
                        ? 'bg-amber-200 text-amber-900 dark:bg-amber-900/60 dark:text-amber-200'
                        : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                    }`}
                  >
                    {wall.reached ? '超過' : `あと ${fmt(wall.remaining)}`}
                  </span>
                </div>
                <div className="mt-1 font-mono text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  基準額：{fmtMan(wall.amount)}
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                  {wall.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 週20時間・社会保険の判定 */}
        <div className="mt-6 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-5 text-xs leading-relaxed text-indigo-900 dark:border-indigo-900/50 dark:bg-indigo-950/30 dark:text-indigo-200">
          <h2 className="text-sm font-bold text-indigo-950 dark:text-indigo-100">
            🩺 勤務先の社会保険に加入する？しない？（106万円の壁は撤廃済み）
          </h2>
          {inputMode === 'hourly' ? (
            <div className="mt-2 space-y-1.5">
              <p>
                • あなたの時給{fmt(hourlyWage)}で週20時間働いた場合の年収目安：
                <strong className="font-mono">{fmt(incomeAt20h)}</strong>
              </p>
              {joinsSocialInsurance ? (
                <p>
                  •{' '}
                  <strong>
                    週20時間以上・従業員51人以上（学生以外）の条件を満たすため、年収に関係なく勤務先の健康保険・厚生年金に加入します。
                  </strong>
                  社会保険料が発生する代わりに、将来的な年金額が増えます。
                </p>
              ) : weeklyHours < 20 && companySize === 'large' ? (
                <p>
                  • 週20時間未満のため、勤務先の社会保険には加入しません。家族の扶養に入る場合は
                  <strong>130万円の壁</strong>に注意が必要です（超えると国民健康保険・国民年金に加入）。
                </p>
              ) : (
                <p>
                  • 勤務先が従業員50人以下のため、今は加入対象外です（週20時間以上・従業員51人以上の企業が対象）。ただし2027年10月から36人以上、2029年10月から21人以上、2032年10月から11人以上へと段階的に対象が広がります。
                </p>
              )}
            </div>
          ) : (
            <div className="mt-2 space-y-1.5">
              <p>
                • 短時間労働者が勤務先の健康保険・厚生年金に加入する条件は「週の所定労働時間20時間以上」「従業員51人以上（2027年10月から36人以上）」「学生ではない」などです（令和7年年金制度改正法）。
              </p>
              <p>
                • もともとあった「所定内賃金が月額8.8万円以上（年収約106万円）」の賃金要件は、
                <strong>2026年（令和8年）10月1日に撤廃</strong>されました。年収が106万円未満でも、条件を満たせば社会保険に加入します。
              </p>
              <p>
                • 一方で、家族の健康保険の扶養に入れる<strong>「130万円の壁」は残っています</strong>。130万円を超えると扶養から外れ、自分で社会保険に加入する必要があります。
              </p>
            </div>
          )}
        </div>

        {/* 解説 */}
        <article className="mt-8 space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-800/30 dark:text-slate-300">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            💡 2026・2027年の「年収の壁」の変更点まとめ
          </h2>
          <p>
            •{' '}
            <strong className="text-slate-800 dark:text-slate-100">所得税の壁：103万円 → 178万円</strong>
            ：令和8年分・令和9年分（2026・2027年分）の所得税は、給与所得控除の最低額が74万円、基礎控除が最大104万円（合計所得489万円以下）となり、給与だけ・ほかの所得控除がない場合は年収178万円まで所得税がかかりません（令和7年分は160万円）。
          </p>
          <p>
            •{' '}
            <strong className="text-slate-800 dark:text-slate-100">106万円の壁：2026年10月に撤廃</strong>
            ：勤め先の社会保険に入るための「月額8.8万円以上」の賃金要件がなくなりました。今は週20時間以上・従業員51人以上（2027年10月から36人以上）・学生ではない、などの条件で決まります。
          </p>
          <p>
            •{' '}
            <strong className="text-slate-800 dark:text-slate-100">130万円の壁：残る</strong>
            ：健康保険の被扶養者（第3号被保険者）の年収基準は130万円未満のまま。2026年4月からは、労働条件通知書など契約に書かれた賃金から見込んだ年収で判定されます（60歳以上・障害者は180万円、19〜23歳は150万円未満）。
          </p>
          <p>
            •{' '}
            <strong className="text-slate-800 dark:text-slate-100">配偶者控除の壁：136万円</strong>
            ：配偶者控除（最大38万円）の対象は年収136万円まで。136万円超〜207万円以下は配偶者特別控除になり、169万円を超えると控除額が減り始め、207万円を超えると適用されなくなります。
          </p>
          <p>
            •{' '}
            <strong className="text-slate-800 dark:text-slate-100">住民税の壁：119万円（目安）</strong>
            ：住民税の基礎控除は43万円のままで、所得税より低い年収からかかります。非課税の基準は自治体により異なります（例：名古屋市は119万円）。
          </p>
          <p>
            • 税の壁は1月〜12月の実績で判定され、社会保険（130万円）はこれから先1年の見込みで判定されます。繁忙期で一時的に130万円を超えても、事業主の証明で原則連続2回まで扶養に残れる特例があります。社会保険料控除などがある場合、所得税の壁は178万円より高くなります。
          </p>
          <p>
            • 時給×週の労働時間×52週で年収を概算しています（賞与・残業代・各種手当は含みません）。結果は目安ですので、実際の加入要件や手当の支給基準は勤務先・年金事務所・お住まいの自治体にご確認ください。
          </p>
        </article>
      </div>

      <AdBanner slotId="ja-fuyo-wall" />
    </div>
  );
};
