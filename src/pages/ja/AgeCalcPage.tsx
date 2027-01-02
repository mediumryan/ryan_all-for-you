import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdBanner } from '../../components/common/AdBanner';

type EraKey = 'reiwa' | 'heisei' | 'showa' | 'taisho' | 'meiji';
type CourseKey = 'university' | 'junior';
type GenderKey = 'male' | 'female';

interface EraInfo {
  key: EraKey;
  label: string;
  startYear: number;
  startMonth: number;
  startDay: number;
  maxYear: number;
}

/** 新しい元号から順に並べる（日付から元号を判定するため） */
const ERAS: EraInfo[] = [
  { key: 'reiwa', label: '令和', startYear: 2019, startMonth: 5, startDay: 1, maxYear: 50 },
  { key: 'heisei', label: '平成', startYear: 1989, startMonth: 1, startDay: 8, maxYear: 31 },
  { key: 'showa', label: '昭和', startYear: 1926, startMonth: 12, startDay: 25, maxYear: 64 },
  { key: 'taisho', label: '大正', startYear: 1912, startMonth: 7, startDay: 30, maxYear: 15 },
  { key: 'meiji', label: '明治', startYear: 1868, startMonth: 1, startDay: 25, maxYear: 45 },
];

const MIN_BIRTH_YEAR = 1900;

const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const STEMS_YOMI = ['きのえ', 'きのと', 'ひのえ', 'ひのと', 'つちのえ', 'つちのと', 'かのえ', 'かのと', 'みずのえ', 'みずのと'];

const BRANCHES = [
  { kanji: '子', yomi: 'ね', animal: 'ねずみ' },
  { kanji: '丑', yomi: 'うし', animal: 'うし' },
  { kanji: '寅', yomi: 'とら', animal: 'とら' },
  { kanji: '卯', yomi: 'う', animal: 'うさぎ' },
  { kanji: '辰', yomi: 'たつ', animal: 'たつ（龍）' },
  { kanji: '巳', yomi: 'み', animal: 'へび' },
  { kanji: '午', yomi: 'うま', animal: 'うま' },
  { kanji: '未', yomi: 'ひつじ', animal: 'ひつじ' },
  { kanji: '申', yomi: 'さる', animal: 'さる' },
  { kanji: '酉', yomi: 'とり', animal: 'とり' },
  { kanji: '戌', yomi: 'いぬ', animal: 'いぬ' },
  { kanji: '亥', yomi: 'い', animal: 'いのしし' },
];

interface TimelineRow {
  key: string;
  label: string;
  seireki: string;
  wareki: string;
  copy: string;
  note?: string;
}

function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

function dateNumber(year: number, month: number, day: number): number {
  return year * 10000 + month * 100 + day;
}

function eraYearLabel(n: number): string {
  return n === 1 ? '元' : String(n);
}

/** 日付（西暦）から元号と元号年を判定する */
function getEraOfDate(year: number, month: number, day: number): { era: EraInfo; eraYear: number } {
  const target = dateNumber(year, month, day);
  const era =
    ERAS.find((e) => target >= dateNumber(e.startYear, e.startMonth, e.startDay)) ?? ERAS[ERAS.length - 1];
  return { era, eraYear: year - era.startYear + 1 };
}

function warekiDate(year: number, month: number, day: number): string {
  const { era, eraYear } = getEraOfDate(year, month, day);
  return `${era.label}${eraYearLabel(eraYear)}年${month}月${day}日`;
}

/** 年月の和暦表記（例：平成7年4月）。元号の切り替わりは月の初日で判定する */
function warekiYearMonth(year: number, month: number): string {
  const { era, eraYear } = getEraOfDate(year, month, 1);
  return `${era.label}${eraYearLabel(eraYear)}年${month}月`;
}

interface GradeInfo {
  label: string;
  detail: string;
}

/** 今年度（4月〜翌年3月）の学年。4年制大学・ストレート進学を前提にする */
function getGradeInfo(elemEnter: number, fiscalYear: number): GradeInfo {
  const offset = fiscalYear - elemEnter;
  if (offset < 0) return { label: '未就学', detail: `${elemEnter}年4月から小学校に入学予定` };
  if (offset <= 5) return { label: `小学校${offset + 1}年生`, detail: `${elemEnter}年4月入学` };
  if (offset <= 8) return { label: `中学校${offset - 5}年生`, detail: `${elemEnter + 6}年4月入学` };
  if (offset <= 11) return { label: `高校${offset - 8}年生`, detail: `${elemEnter + 9}年4月入学` };
  if (offset <= 15) {
    return { label: `大学${offset - 11}年生`, detail: '4年制・ストレート進学の場合' };
  }
  return { label: '大学卒業済み', detail: `${elemEnter + 16}年3月卒業（4年制・ストレートの場合）` };
}

/** 厄年（数え年・一般的な目安） */
function getYakudoshi(countAge: number, gender: GenderKey): { label: string; base: number } | null {
  const bases = gender === 'male' ? [25, 42, 61] : [19, 33, 37, 61];
  for (const base of bases) {
    if (countAge === base - 1) return { label: '前厄', base };
    if (countAge === base) return { label: '本厄', base };
    if (countAge === base + 1) return { label: '後厄', base };
  }
  return null;
}

export const AgeCalcPage = () => {
  const [today] = useState(() => new Date());
  const [birth, setBirth] = useState({ year: 1995, month: 5, day: 15 });
  const [course, setCourse] = useState<CourseKey>('university');
  const [ronin, setRonin] = useState<number>(0);
  const [repeat, setRepeat] = useState<number>(0);
  const [gender, setGender] = useState<GenderKey>('male');
  const [copied, setCopied] = useState<boolean>(false);

  const todayYear = today.getFullYear();
  const todayMonth = today.getMonth() + 1;
  const todayDay = today.getDate();

  const updateBirth = (year: number, month: number, day: number) => {
    const y = Math.min(todayYear, Math.max(MIN_BIRTH_YEAR, Math.floor(year) || MIN_BIRTH_YEAR));
    const m = Math.min(12, Math.max(1, Math.floor(month) || 1));
    const d = Math.min(daysInMonth(y, m), Math.max(1, Math.floor(day) || 1));
    setBirth({ year: y, month: m, day: d });
  };

  const { year: by, month: bm, day: bd } = birth;
  const { era: currentEra, eraYear: currentEraYear } = getEraOfDate(by, bm, bd);
  const maxEraYearOfCurrent = Math.min(currentEra.maxYear, todayYear - currentEra.startYear + 1);

  const handleEraChange = (key: EraKey) => {
    const target = ERAS.find((e) => e.key === key) ?? ERAS[0];
    const maxEraYear = Math.min(target.maxYear, todayYear - target.startYear + 1);
    const nextEraYear = Math.min(Math.max(1, currentEraYear), Math.max(1, maxEraYear));
    updateBirth(target.startYear + nextEraYear - 1, bm, bd);
  };

  const handleEraYearChange = (n: number) => {
    updateBirth(currentEra.startYear + n - 1, bm, bd);
  };

  // ---- 年齢 ----
  const isFuture = dateNumber(by, bm, bd) > dateNumber(todayYear, todayMonth, todayDay);
  const hadBirthday = todayMonth > bm || (todayMonth === bm && todayDay >= bd);
  const ageToday = todayYear - by - (hadBirthday ? 0 : 1);
  const ageBeforeBirthday = todayYear - by - 1;
  const ageAfterBirthday = todayYear - by;
  const countAge = todayYear - by + 1;

  const nextBirthday = hadBirthday ? new Date(todayYear + 1, bm - 1, bd) : new Date(todayYear, bm - 1, bd);
  const baseDay = new Date(todayYear, todayMonth - 1, todayDay);
  const daysToBirthday = Math.max(0, Math.round((nextBirthday.getTime() - baseDay.getTime()) / 86400000));

  // ---- 干支・十二支 ----
  const stemIdx = (((by - 4) % 10) + 10) % 10;
  const branchIdx = (((by - 4) % 12) + 12) % 12;
  const kanshi = `${STEMS[stemIdx]}${BRANCHES[branchIdx].kanji}`;
  const kanshiYomi = `${STEMS_YOMI[stemIdx]}${BRANCHES[branchIdx].yomi}`;
  const thisYearStem = (((todayYear - 4) % 10) + 10) % 10;
  const thisYearBranch = (((todayYear - 4) % 12) + 12) % 12;
  const thisYearKanshi = `${STEMS[thisYearStem]}${BRANCHES[thisYearBranch].kanji}`;
  const isToshidoshi = branchIdx === thisYearBranch;

  // ---- 早生まれ・学年 ----
  const isHayaumare = bm < 4 || (bm === 4 && bd === 1);
  const elemEnter = by + (isHayaumare ? 6 : 7);
  const fiscalYear = todayMonth >= 4 ? todayYear : todayYear - 1;
  const grade = getGradeInfo(elemEnter, fiscalYear);
  const fiscalEra = getEraOfDate(fiscalYear, 4, 1);
  const fiscalLabel = `${fiscalYear}年度（${fiscalEra.era.label}${eraYearLabel(fiscalEra.eraYear)}年度）`;

  // ---- 厄年 ----
  const yakudoshi = getYakudoshi(countAge, gender);

  // ---- 学歴早見 ----
  const elemGrad = elemEnter + 6;
  const junGrad = elemGrad + 3;
  const highGrad = junGrad + 3;
  const uniEnter = highGrad + ronin;
  const courseName = course === 'university' ? '大学（4年制）' : '短期大学（2年制）';
  const coursePlaceholder = course === 'university' ? '○○大学' : '○○短期大学';
  const courseDuration = course === 'university' ? 4 : 2;
  const uniGrad = uniEnter + courseDuration + repeat;

  const makeRow = (
    label: string,
    school: string,
    action: string,
    year: number,
    month: number,
    note?: string
  ): TimelineRow => {
    const wm = warekiYearMonth(year, month);
    return {
      key: `${label}-${year}-${month}`,
      label,
      seireki: `${year}年${month}月`,
      wareki: wm,
      copy: `${wm}\u3000${school} ${action}`,
      note,
    };
  };

  const rows: TimelineRow[] = [
    makeRow('小学校 入学', '○○小学校', '入学', elemEnter, 4),
    makeRow('小学校 卒業', '○○小学校', '卒業', elemGrad, 3),
    makeRow('中学校 入学', '○○中学校', '入学', elemGrad, 4),
    makeRow('中学校 卒業', '○○中学校', '卒業', junGrad, 3),
    makeRow('高校 入学', '○○高等学校', '入学', junGrad, 4),
    makeRow('高校 卒業', '○○高等学校', '卒業', highGrad, 3),
  ];

  if (ronin > 0) {
    const from = warekiYearMonth(highGrad, 4);
    const to = warekiYearMonth(uniEnter, 3);
    rows.push({
      key: 'ronin',
      label: '浪人（予備校など）',
      seireki: `${highGrad}年4月〜${uniEnter}年3月（${ronin}年）`,
      wareki: `${from}〜${to}`,
      copy: `${from}\u3000${to}\u3000浪人（予備校など）`,
      note: `${ronin}年`,
    });
  }

  rows.push(
    makeRow(`${courseName} 入学`, coursePlaceholder, '入学', uniEnter, 4),
    makeRow(
      `${courseName} 卒業`,
      coursePlaceholder,
      '卒業',
      uniGrad,
      3,
      repeat > 0 ? `留年${repeat}年を含む` : undefined
    )
  );

  const copyText = rows.map((r) => r.copy).join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const yearOptions: number[] = [];
  for (let y = todayYear; y >= MIN_BIRTH_YEAR; y -= 1) yearOptions.push(y);

  const monthOptions = Array.from({ length: 12 }, (_, i) => i + 1);
  const dayOptions = Array.from({ length: daysInMonth(by, bm) }, (_, i) => i + 1);

  const selectClass =
    'min-h-[44px] rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white';

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            AGE · KANSHI · RESUME HELPER
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            年齢・干支・履歴書（入学・卒業年）早見計算機
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            生年月日（西暦・和暦）から満年齢・干支・今年の学年を計算し、早生まれ・浪人・留年を反映した履歴書用の入学／卒業年を西暦と和暦で自動作成します。
          </p>
        </div>

        {/* 生年月日入力 */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <span className="block text-xs font-bold text-slate-700 dark:text-slate-200">
              西暦で入力（生年月日）
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <select
                aria-label="生まれた年（西暦）"
                value={by}
                onChange={(e) => updateBirth(Number(e.target.value), bm, bd)}
                className={`${selectClass} font-mono`}
              >
                {yearOptions.map((y) => (
                  <option key={y} value={y}>
                    {y}年
                  </option>
                ))}
              </select>
              <select
                aria-label="生まれた月"
                value={bm}
                onChange={(e) => updateBirth(by, Number(e.target.value), bd)}
                className={selectClass}
              >
                {monthOptions.map((m) => (
                  <option key={m} value={m}>
                    {m}月
                  </option>
                ))}
              </select>
              <select
                aria-label="生まれた日"
                value={bd}
                onChange={(e) => updateBirth(by, bm, Number(e.target.value))}
                className={selectClass}
              >
                {dayOptions.map((d) => (
                  <option key={d} value={d}>
                    {d}日
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <span className="block text-xs font-bold text-slate-700 dark:text-slate-200">
              和暦で入力（元号・年）
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <select
                aria-label="元号"
                value={currentEra.key}
                onChange={(e) => handleEraChange(e.target.value as EraKey)}
                className={selectClass}
              >
                {ERAS.map((era) => (
                  <option key={era.key} value={era.key}>
                    {era.label}
                  </option>
                ))}
              </select>
              <select
                aria-label="元号の年"
                value={Math.min(currentEraYear, maxEraYearOfCurrent)}
                onChange={(e) => handleEraYearChange(Number(e.target.value))}
                className={`${selectClass} font-mono`}
              >
                {Array.from({ length: maxEraYearOfCurrent }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {eraYearLabel(n)}年
                  </option>
                ))}
              </select>
              <select
                aria-label="生まれた月（和暦入力）"
                value={bm}
                onChange={(e) => updateBirth(by, Number(e.target.value), bd)}
                className={selectClass}
              >
                {monthOptions.map((m) => (
                  <option key={m} value={m}>
                    {m}月
                  </option>
                ))}
              </select>
              <select
                aria-label="生まれた日（和暦入力）"
                value={bd}
                onChange={(e) => updateBirth(by, bm, Number(e.target.value))}
                className={selectClass}
              >
                {dayOptions.map((d) => (
                  <option key={d} value={d}>
                    {d}日
                  </option>
                ))}
              </select>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              ※ 元号の切り替わり日（平成は1989年1月8日〜、令和は2019年5月1日〜）より前の日付は、自動的に前の元号として表示されます。
            </p>
          </div>
        </div>

        {/* 選択中の生年月日 */}
        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-800/40">
          <span className="font-bold text-slate-700 dark:text-slate-200">選択中：</span>
          <span className="font-mono font-bold text-slate-900 dark:text-white">
            {by}年{bm}月{bd}日
          </span>
          <span className="text-slate-500 dark:text-slate-400">（{warekiDate(by, bm, bd)}）生まれ</span>
          {isHayaumare && (
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
              早生まれ（1月1日〜4月1日）
            </span>
          )}
          {isFuture && (
            <span className="rounded-full bg-rose-100 px-2.5 py-0.5 font-bold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
              今日より後の日付です
            </span>
          )}
        </div>

        {/* 計算結果カード */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 p-5 text-white shadow-md">
            <div className="text-xs font-semibold text-indigo-100">
              満年齢（{todayYear}年{todayMonth}月{todayDay}日時点）
            </div>
            <div className="mt-1 text-3xl font-extrabold font-mono">{isFuture ? '—' : `${ageToday}歳`}</div>
            <div className="mt-1 text-xs text-indigo-100">
              {isFuture
                ? '生年月日が未来の日付になっています'
                : hadBirthday
                  ? `${todayYear}年の誕生日は過ぎています（${todayYear}年の誕生日で${ageAfterBirthday}歳）`
                  : `誕生日（${bm}月${bd}日）まであと${daysToBirthday}日・${todayYear}年の誕生日で${ageAfterBirthday}歳`}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              今年（{todayYear}年）の誕生日前後の年齢
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 text-center">
              <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">誕生日前</div>
                <div className="mt-0.5 font-mono text-lg font-extrabold text-slate-900 dark:text-white">
                  {ageBeforeBirthday}歳
                </div>
              </div>
              <div className="rounded-xl bg-white p-2.5 dark:bg-slate-900">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  誕生日（{bm}月{bd}日）以降
                </div>
                <div className="mt-0.5 font-mono text-lg font-extrabold text-slate-900 dark:text-white">
                  {ageAfterBirthday}歳
                </div>
              </div>
            </div>
            <div className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
              数え年：<strong className="text-slate-700 dark:text-slate-200">{countAge}歳</strong>
              （生まれた年を1歳と数える）
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">干支（十干十二支）・十二支</div>
            <div className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              {kanshi}
              <span className="ml-2 text-sm font-semibold text-slate-500 dark:text-slate-400">（{kanshiYomi}）</span>
            </div>
            <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              十二支：<strong>{BRANCHES[branchIdx].kanji}（{BRANCHES[branchIdx].animal}）</strong>
            </div>
            <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              {todayYear}年は{thisYearKanshi}年 —{' '}
              {isToshidoshi ? 'あなたは年男・年女です' : `${BRANCHES[thisYearBranch].kanji}年（年男・年女ではありません）`}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">今年度の学年</div>
            <div className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">{grade.label}</div>
            <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              {fiscalLabel}：{grade.detail}
            </div>
            <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              {isHayaumare ? '早生まれのため1年早く進学します' : '4月2日以降生まれ（早生まれではありません）'}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 sm:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                厄年（数え年：{countAge}歳）
              </div>
              <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-[11px] dark:bg-slate-800" role="group" aria-label="厄年の性別">
                {(['male', 'female'] as GenderKey[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    aria-pressed={gender === g}
                    onClick={() => setGender(g)}
                    className={`rounded-md px-2.5 py-1 font-bold transition ${
                      gender === g
                        ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {g === 'male' ? '男性' : '女性'}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-2 text-base font-extrabold text-slate-900 dark:text-white">
              {yakudoshi ? `${yakudoshi.label}（数え年${yakudoshi.base}歳）` : '今年は厄年にあたりません'}
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              ※ 男性は数え年25・42・61歳、女性は19・33・37・61歳が本厄とされる一般的な目安です（前厄・後厄を含む／数え方には諸説あります）。
            </p>
          </div>
        </div>

        {/* 履歴書用 学歴早見表 */}
        <div className="mt-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              🎓 履歴書用 入学・卒業年 早見表（ストレート進学の場合）
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {by}年{bm}月{bd}日生まれ基準
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label htmlFor="age-course" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                進路
              </label>
              <select
                id="age-course"
                value={course}
                onChange={(e) => setCourse(e.target.value as CourseKey)}
                className={`${selectClass} w-full`}
              >
                <option value="university">大学（4年制）</option>
                <option value="junior">短期大学（2年制）</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="age-ronin" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                浪人（高校卒業後）
              </label>
              <select
                id="age-ronin"
                value={ronin}
                onChange={(e) => setRonin(Number(e.target.value))}
                className={`${selectClass} w-full`}
              >
                {[0, 1, 2, 3].map((n) => (
                  <option key={n} value={n}>
                    {n === 0 ? 'なし' : `${n}年`}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="age-repeat" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                留年（大学・短大）
              </label>
              <select
                id="age-repeat"
                value={repeat}
                onChange={(e) => setRepeat(Number(e.target.value))}
                className={`${selectClass} w-full`}
              >
                {[0, 1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>
                    {n === 0 ? 'なし' : `${n}年`}
                  </option>
                ))}
              </select>
            </div>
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
                {rows.map((row) => (
                  <tr key={row.key} className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-2.5 font-bold text-slate-900 dark:text-white">
                      {row.label}
                      {row.note && (
                        <span className="ml-1.5 text-[11px] font-normal text-slate-500 dark:text-slate-400">
                          （{row.note}）
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2.5 font-mono text-slate-700 dark:text-slate-300">{row.seireki}</td>
                    <td className="px-4 py-2.5 font-bold text-indigo-600 dark:text-indigo-400">{row.wareki}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            ※ 4月入学・3月卒業、4年制大学（または2年制短大）へのストレート進学を前提にしています。学校名はコピー後に「○○」を書き換えてご利用ください。
          </p>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">📋 履歴書用 学歴テキスト</h3>
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-indigo-700 transition"
              >
                {copied ? '✓ コピーしました' : '学歴をコピー'}
              </button>
            </div>
            <pre className="whitespace-pre-wrap rounded-2xl border border-slate-200 bg-slate-50 p-4 font-sans text-xs sm:text-sm leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-200">
              {copyText}
            </pre>
          </div>
        </div>
      </div>

      <AdBanner slotId="ja-age-calc-footer" />

      {/* 解説記事 */}
      <article className="rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-7 text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 sm:p-8 space-y-5">
        <header className="border-b border-slate-100 pb-4 dark:border-slate-800">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            年齢・早生まれ・学歴早見のポイント
          </h2>
        </header>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">1. 満年齢の数え方</h3>
          <p>
            満年齢は「現在の年 − 生まれた年」で求め、<strong>今年の誕生日がまだ来ていなければ1を引きます</strong>。
            法律上は誕生日の前日が終わる時点で1歳加わる（民法第143条）とされているため、
            誕生日の前日と当日で扱いが変わらないよう、書類では「◯歳」と満年齢で統一するのが一般的です。
            数え年（生まれた年を1歳と数える方法）は、厄年や還暦などの伝統的な場面で使われます。
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">2. 早生まれと学年の区切り</h3>
          <p>
            日本の学校は<strong>4月2日〜翌年4月1日</strong>に生まれた人が同じ学年になります。
            そのため<strong>1月1日〜4月1日生まれ（早生まれ）</strong>の人は、同じ西暦年に生まれた4月2日以降生まれの人より1年早く小学校へ入学します。
            たとえば4月1日生まれの人は、民法のルールで3月31日に満6歳に達するため、その年の4月から小学校に入学できるのです。
            学校年度は4月に始まり翌年3月に終わるので、1月〜3月は「前の年の4月から始まった年度」として学年を数えます。
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">3. 履歴書の学歴欄の書き方</h3>
          <p>
            履歴書の学歴は、小学校・中学校は省略して<strong>高校入学から書く</strong>のが一般的ですが、指定がなければ小・中から書いても問題ありません。
            浪人した年は「◯年◯月〜◯年◯月 浪人」または予備校の入学・卒業として記載し、留年した場合は卒業年が1年繰り下がります。
            短期大学は2年、大学は4年（医学部・薬学部などは6年）が標準です。西暦と和暦は<strong>どちらかに統一</strong>しましょう。
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">4. 干支（十干十二支）と十二支</h3>
          <p>
            年の干支は十干（甲・乙・丙・丁…）と十二支（子・丑・寅・卯…）を組み合わせた60通りの繰り返しで、
            西暦4年が「甲子（きのえ・ね）」にあたります。日常会話で「干支」というときは十二支だけを指すことも多く、
            生まれ年の十二支がその年の十二支と同じ人を「年男・年女」と呼びます。
            なお、占いなどで節分（立春）を境にするとする説もありますが、このページでは一般的な暦どおり西暦の年で計算しています。
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">5. 厄年は「数え年」で数える</h3>
          <p>
            厄年は数え年で数え、男性は25・42・61歳、女性は19・33・37・61歳が本厄とされ、その前後が前厄・後厄にあたるのが一般的な目安です。
            地域や寺院・神社によって数え方が異なる場合があるので、最終的には氏神様や家族の慣習に合わせてください。
          </p>
        </section>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300 space-y-1.5">
          <div className="font-bold text-slate-800 dark:text-slate-100">出典・参照</div>
          <ul className="space-y-1">
            <li>
              ・民法第143条（期間の満了・年齢の計算） —{' '}
              <a
                href="https://laws.e-gov.go.jp/law/129AC0000000089"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 underline dark:text-indigo-400"
              >
                e-Gov法令検索
              </a>
            </li>
            <li>
              ・学校教育法第17条（就学義務・学齢） —{' '}
              <a
                href="https://laws.e-gov.go.jp/law/322AC0000000026"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 underline dark:text-indigo-400"
              >
                e-Gov法令検索
              </a>
            </li>
          </ul>
          <p>
            和暦と西暦の年の対応を一覧で確認したいときは{' '}
            <Link to="/ja/wareki-converter" className="font-bold text-indigo-600 underline dark:text-indigo-400">
              和暦・西暦・年齢・学歴早見変換ツール
            </Link>
            {' '}もご利用ください。
          </p>
        </div>
      </article>
    </div>
  );
};
