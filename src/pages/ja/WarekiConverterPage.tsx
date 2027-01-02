import { useMemo, useState } from 'react';
import { AdBanner } from '../../components/common/AdBanner';

type EraKey = 'reiwa' | 'heisei' | 'showa' | 'taisho' | 'meiji';

interface EraInfo {
  key: EraKey;
  label: string;
  startYear: number;
  maxYear: number;
  period: string;
}

const ERAS: EraInfo[] = [
  { key: 'reiwa', label: '令和', startYear: 2019, maxYear: 50, period: '2019年5月1日〜' },
  { key: 'heisei', label: '平成', startYear: 1989, maxYear: 31, period: '1989年1月8日〜2019年4月30日' },
  { key: 'showa', label: '昭和', startYear: 1926, maxYear: 64, period: '1926年12月25日〜1989年1月7日' },
  { key: 'taisho', label: '大正', startYear: 1912, maxYear: 15, period: '1912年7月30日〜1926年12月25日' },
  { key: 'meiji', label: '明治', startYear: 1868, maxYear: 45, period: '1868年1月25日〜1912年7月30日' },
];

const ETO = ['子（ね）', '丑（うし）', '寅（とら）', '卯（う）', '辰（たつ）', '巳（み）', '午（うま）', '未（ひつじ）', '申（さる）', '酉（とり）', '戌（いぬ）', '亥（い）'];

const YEAR_PRESETS = [1975, 1985, 1990, 1995, 2000, 2005, 2027];

function toWarekiLabel(year: number): string {
  if (year >= 2019) {
    const n = year - 2018;
    return `令和${n === 1 ? '元' : n}年`;
  }
  if (year >= 1989) {
    const n = year - 1988;
    return `平成${n === 1 ? '元' : n}年`;
  }
  if (year >= 1926) {
    const n = year - 1925;
    return `昭和${n === 1 ? '元' : n}年`;
  }
  if (year >= 1912) {
    const n = year - 1911;
    return `大正${n === 1 ? '元' : n}年`;
  }
  if (year >= 1868) {
    const n = year - 1867;
    return `明治${n === 1 ? '元' : n}年`;
  }
  return `西暦${year}年`;
}

function getEto(year: number): string {
  // 西暦4年が子（ね）
  const idx = ((year - 4) % 12 + 12) % 12;
  return ETO[idx];
}

export const WarekiConverterPage = () => {
  const currentYear = new Date().getFullYear();
  const [seireki, setSeireki] = useState<number>(1995);
  const [eraKey, setEraKey] = useState<EraKey>('heisei');
  const [eraYear, setEraYear] = useState<number>(7);
  const [birthMonth, setBirthMonth] = useState<number>(5);
  const [birthDay, setBirthDay] = useState<number>(15);

  const clampedSeireki = Math.min(2100, Math.max(1868, seireki));
  const warekiText = toWarekiLabel(clampedSeireki);
  const etoText = getEto(clampedSeireki);

  const handleSeirekiChange = (nextYear: number) => {
    const safe = Math.min(2100, Math.max(1868, nextYear));
    setSeireki(safe);
    const matchedEra = ERAS.find((e) => safe >= e.startYear) ?? ERAS[0];
    setEraKey(matchedEra.key);
    setEraYear(safe - matchedEra.startYear + 1);
  };

  const handleEraChange = (nextEra: EraKey, nextEraYear: number) => {
    const era = ERAS.find((e) => e.key === nextEra) ?? ERAS[0];
    const safeEraYear = Math.min(era.maxYear, Math.max(1, nextEraYear));
    setEraKey(nextEra);
    setEraYear(safeEraYear);
    setSeireki(era.startYear + safeEraYear - 1);
  };

  // 年齢計算（現在日付基準）
  const ageInfo = useMemo(() => {
    const today = new Date();
    const y = today.getFullYear();
    const m = today.getMonth() + 1;
    const d = today.getDate();
    const turnAge = y - clampedSeireki;
    const hadBirthday = m > birthMonth || (m === birthMonth && d >= birthDay);
    const currentAge = Math.max(0, hadBirthday ? turnAge : turnAge - 1);
    return {
      currentAge,
      turnAge: Math.max(0, turnAge),
      referenceYear: y,
    };
  }, [clampedSeireki, birthMonth, birthDay]);

  // 日本の学校制度（4月2日〜翌4月1日生まれが同学年）に基づく入学・卒業年
  const schoolTimeline = useMemo(() => {
    const isHayaumare = birthMonth < 4 || (birthMonth === 4 && birthDay === 1);
    const elemEnter = clampedSeireki + (isHayaumare ? 6 : 7);
    const elemGrad = elemEnter + 6;
    const juniorEnter = elemGrad;
    const juniorGrad = juniorEnter + 3;
    const highEnter = juniorGrad;
    const highGrad = highEnter + 3;
    const univEnter = highGrad;
    const univGrad = univEnter + 4;

    return {
      isHayaumare,
      rows: [
        { label: '小学校 入学', year: elemEnter, month: 4 },
        { label: '小学校 卒業', year: elemGrad, month: 3 },
        { label: '中学校 入学', year: juniorEnter, month: 4 },
        { label: '中学校 卒業', year: juniorGrad, month: 3 },
        { label: '高校 入学', year: highEnter, month: 4 },
        { label: '高校 卒業', year: highGrad, month: 3 },
        { label: '大学（4年制） 入学', year: univEnter, month: 4 },
        { label: '大学（4年制） 卒業', year: univGrad, month: 3 },
      ],
    };
  }, [clampedSeireki, birthMonth, birthDay]);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            WAREKI &amp; SEIREKI CONVERTER
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            和暦・西暦・年齢・学歴早見変換ツール
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            西暦と和暦（令和・平成・昭和・大正・明治）を双方向で瞬時に変換。満年齢・干支・履歴書用の入学／卒業年もまとめて確認できます。
          </p>
        </div>

        {/* よく使う年のプリセット */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">クイック選択：</span>
          {YEAR_PRESETS.map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => handleSeirekiChange(yr)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                clampedSeireki === yr
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {yr}年 ({toWarekiLabel(yr)})
            </button>
          ))}
        </div>

        {/* 双方向入力 */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40 space-y-3">
            <label htmlFor="seireki-input" className="block text-xs font-bold text-slate-700 dark:text-slate-200">
              西暦から変換（1868〜2100年）
            </label>
            <div className="flex items-center gap-2">
              <input
                id="seireki-input"
                type="number"
                inputMode="numeric"
                min={1868}
                max={2100}
                value={seireki}
                onChange={(e) => handleSeirekiChange(Number(e.target.value) || 1868)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-lg font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              <span className="text-sm font-bold text-slate-600 dark:text-slate-300">年</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40 space-y-3">
            <span className="block text-xs font-bold text-slate-700 dark:text-slate-200">
              和暦から変換（元号・年を選択）
            </span>
            <div className="flex items-center gap-2">
              <select
                aria-label="元号"
                value={eraKey}
                onChange={(e) => handleEraChange(e.target.value as EraKey, eraYear)}
                className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                {ERAS.map((era) => (
                  <option key={era.key} value={era.key}>
                    {era.label}
                  </option>
                ))}
              </select>
              <input
                aria-label="和暦の年"
                type="number"
                inputMode="numeric"
                min={1}
                max={64}
                value={eraYear}
                onChange={(e) => handleEraChange(eraKey, Number(e.target.value) || 1)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-lg font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              <span className="text-sm font-bold text-slate-600 dark:text-slate-300">年</span>
            </div>
          </div>
        </div>

        {/* 誕生日（早生まれ判定用） */}
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-800/40">
          <span className="font-bold text-slate-700 dark:text-slate-200">誕生月日（年齢・早生まれ判定）：</span>
          <div className="flex items-center gap-1.5">
            <select
              aria-label="誕生月"
              value={birthMonth}
              onChange={(e) => setBirthMonth(Number(e.target.value))}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                <option key={m} value={m}>
                  {m}月
                </option>
              ))}
            </select>
            <select
              aria-label="誕生日"
              value={birthDay}
              onChange={(e) => setBirthDay(Number(e.target.value))}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                <option key={d} value={d}>
                  {d}日
                </option>
              ))}
            </select>
          </div>
          {schoolTimeline.isHayaumare && (
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
              早生まれ（1月1日〜4月1日）適用中
            </span>
          )}
        </div>

        {/* 変換結果カード */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 p-5 text-white shadow-md">
            <div className="text-xs font-semibold text-indigo-100">変換結果</div>
            <div className="mt-1 text-2xl font-extrabold">{warekiText}</div>
            <div className="mt-1 text-xs text-indigo-100">西暦 {clampedSeireki}年</div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              現在の満年齢（{ageInfo.referenceYear}年時点）
            </div>
            <div className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              {clampedSeireki > currentYear ? '—' : `${ageInfo.currentAge}歳`}
            </div>
            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {clampedSeireki > currentYear
                ? '未来の年が選択されています'
                : `${ageInfo.referenceYear}年の誕生日に${ageInfo.turnAge}歳`}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">干支（えと）</div>
            <div className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">{etoText}</div>
            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">十二支による年の干支</div>
          </div>
        </div>

        {/* 履歴書用 学歴早見表 */}
        <div className="mt-8 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              🎓 履歴書用 入学・卒業年 早見表（ストレート進学の場合）
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {clampedSeireki}年{birthMonth}月{birthDay}日生まれ基準
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3 font-bold">学校・区分</th>
                  <th className="px-4 py-3 font-bold">西暦</th>
                  <th className="px-4 py-3 font-bold text-indigo-700 dark:text-indigo-400">和暦</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {schoolTimeline.rows.map((row) => (
                  <tr key={row.label} className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-2.5 font-bold text-slate-900 dark:text-white">{row.label}</td>
                    <td className="px-4 py-2.5 font-mono text-slate-700 dark:text-slate-300">
                      {row.year}年{row.month}月
                    </td>
                    <td className="px-4 py-2.5 font-bold text-indigo-600 dark:text-indigo-400">
                      {toWarekiLabel(row.year)}
                      {row.month}月
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <AdBanner slotId="ja-wareki-footer" />

      {/* 解説記事 */}
      <article className="rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-7 text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 sm:p-8 space-y-5">
        <header className="border-b border-slate-100 pb-4 dark:border-slate-800">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            和暦・西暦の変換と履歴書作成のポイント
          </h2>
        </header>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">1. 主な元号の始まりと覚え方</h3>
          <p>
            日本の公的書類や履歴書では和暦を使う場面が多く、西暦との対応を迷うことがよくあります。
            簡単な計算式として、<strong>令和は「西暦 − 2018」</strong>（例：2027年 − 2018 = 令和9年）、
            <strong>平成は「西暦 − 1988」</strong>、<strong>昭和は「西暦 − 1925」</strong>と覚えておくと暗算しやすくなります。
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">2. 「早生まれ」の学歴計算に注意</h3>
          <p>
            日本の学校教育法では、4月2日から翌年4月1日までに生まれた人が同じ学年になります。
            そのため<strong>1月1日〜4月1日生まれ（早生まれ）</strong>の方は、同じ西暦年の4月2日以降に生まれた人より1年早く小学校へ入学し、入学・卒業年も1年早くなります。
            履歴書を書く際は必ず西暦・和暦のどちらかに表記を統一しましょう。
          </p>
        </section>
      </article>
    </div>
  );
};
