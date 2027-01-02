import { useMemo, useState } from 'react';
import { AdBanner } from '../../components/common/AdBanner';
import {
  formatDateStr,
  getJapaneseHolidays,
  getJapaneseLongWeekends,
  getWeekdayLabel,
  type JapaneseHoliday,
} from '../../data/japaneseHolidays';

type WeekStart = 'sun' | 'mon';

const YEAR_OPTIONS = [2026, 2027, 2028];

function toWarekiShort(year: number): string {
  if (year >= 2019) {
    const n = year - 2018;
    return `令和${n === 1 ? '元' : n}年`;
  }
  return `${year}年`;
}

export const JaCalendarPage = () => {
  const today = new Date();
  const todayStr = formatDateStr(today.getFullYear(), today.getMonth() + 1, today.getDate());
  const defaultYear = YEAR_OPTIONS.includes(today.getFullYear()) ? today.getFullYear() : 2027;

  const [year, setYear] = useState<number>(defaultYear);
  const [weekStart, setWeekStart] = useState<WeekStart>('sun');

  const holidays = useMemo(() => getJapaneseHolidays(year), [year]);
  const longWeekends = useMemo(() => getJapaneseLongWeekends(year), [year]);

  const holidayMap = useMemo(() => {
    const map = new Map<string, JapaneseHoliday>();
    for (const h of holidays) map.set(h.dateStr, h);
    return map;
  }, [holidays]);

  const maxStreak = useMemo(
    () => (longWeekends.length > 0 ? Math.max(...longWeekends.map((lw) => lw.days)) : 2),
    [longWeekends]
  );

  const weekdayHeaders =
    weekStart === 'sun'
      ? [
          { label: '日', idx: 0 },
          { label: '月', idx: 1 },
          { label: '火', idx: 2 },
          { label: '水', idx: 3 },
          { label: '木', idx: 4 },
          { label: '金', idx: 5 },
          { label: '土', idx: 6 },
        ]
      : [
          { label: '月', idx: 1 },
          { label: '火', idx: 2 },
          { label: '水', idx: 3 },
          { label: '木', idx: 4 },
          { label: '金', idx: 5 },
          { label: '土', idx: 6 },
          { label: '日', idx: 0 },
        ];

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              JAPANESE ANNUAL CALENDAR &amp; HOLIDAYS
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              {year}年（{toWarekiShort(year)}）年間カレンダー・祝日一覧
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              1月〜12月の年間カレンダーと国民の祝日・振替休日・3連休以上の大型連休を一覧で確認できます。
            </p>
          </div>

          {/* 年選択 & 週始まり切替 */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
              {YEAR_OPTIONS.map((y) => (
                <button
                  key={y}
                  type="button"
                  onClick={() => setYear(y)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    year === y
                      ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
                  }`}
                >
                  {y}年
                </button>
              ))}
            </div>

            <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setWeekStart('sun')}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                  weekStart === 'sun'
                    ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                日曜始まり
              </button>
              <button
                type="button"
                onClick={() => setWeekStart('mon')}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                  weekStart === 'mon'
                    ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                月曜始まり
              </button>
            </div>
          </div>
        </div>

        {/* 年間サマリー */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">祝日・休日数</div>
            <div className="mt-0.5 text-xl font-extrabold text-rose-600 dark:text-rose-400">
              {holidays.length}日
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">3連休以上の回数</div>
            <div className="mt-0.5 text-xl font-extrabold text-indigo-600 dark:text-indigo-400">
              {longWeekends.length}回
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">最長連休</div>
            <div className="mt-0.5 text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {maxStreak}連休
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">振替休日</div>
            <div className="mt-0.5 text-xl font-extrabold text-slate-900 dark:text-white">
              {holidays.filter((h) => h.kind === 'furikae').length}日
            </div>
          </div>
        </div>

        {/* 12ヶ月年間カレンダーグリッド */}
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 12 }, (_, idx) => idx + 1).map((month) => {
            const firstWeekday = new Date(year, month - 1, 1).getDay();
            const leadingEmpty = weekStart === 'sun' ? firstWeekday : (firstWeekday + 6) % 7;
            const daysInMonth = new Date(year, month, 0).getDate();
            const monthHolidays = holidays.filter((h) => h.month === month);

            const cells: (number | null)[] = [
              ...Array.from({ length: leadingEmpty }, () => null),
              ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
            ];

            return (
              <section
                key={month}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/40 p-4 dark:border-slate-800 dark:bg-slate-800/20"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between border-b border-slate-200/80 pb-2 dark:border-slate-700/70">
                    <h2 className="text-base font-extrabold text-slate-900 dark:text-white">{month}月</h2>
                    {monthHolidays.length > 0 && (
                      <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                        祝日 {monthHolidays.length}日
                      </span>
                    )}
                  </div>

                  {/* 曜日ヘッダー */}
                  <div className="grid grid-cols-7 text-center text-[11px] font-bold">
                    {weekdayHeaders.map((w) => (
                      <div
                        key={w.label}
                        className={`py-1 ${
                          w.idx === 0
                            ? 'text-rose-600 dark:text-rose-400'
                            : w.idx === 6
                              ? 'text-blue-600 dark:text-blue-400'
                              : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {w.label}
                      </div>
                    ))}
                  </div>

                  {/* 日付セル */}
                  <div className="grid grid-cols-7 gap-y-1 text-center text-xs">
                    {cells.map((day, cellIdx) => {
                      if (day === null) {
                        return <div key={`empty-${cellIdx}`} className="h-7" />;
                      }

                      const dStr = formatDateStr(year, month, day);
                      const w = new Date(year, month - 1, day).getDay();
                      const holiday = holidayMap.get(dStr);
                      const isToday = dStr === todayStr;

                      let textClass = 'text-slate-700 dark:text-slate-200';
                      if (holiday || w === 0) {
                        textClass = 'text-rose-600 font-bold dark:text-rose-400';
                      } else if (w === 6) {
                        textClass = 'text-blue-600 font-semibold dark:text-blue-400';
                      }

                      return (
                        <div
                          key={dStr}
                          title={holiday ? `${month}/${day} ${holiday.name}` : undefined}
                          className={`mx-auto flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs transition ${
                            isToday
                              ? 'bg-indigo-600 font-extrabold text-white shadow-sm'
                              : holiday
                                ? 'bg-rose-100/80 dark:bg-rose-950/50'
                                : ''
                          } ${isToday ? '' : textClass}`}
                        >
                          {day}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* その月の祝日メモ */}
                <div className="mt-3 border-t border-slate-200/70 pt-2.5 dark:border-slate-700/60 min-h-[36px]">
                  {monthHolidays.length === 0 ? (
                    <span className="text-[11px] text-slate-400">祝日はありません</span>
                  ) : (
                    <ul className="space-y-1 text-[11px]">
                      {monthHolidays.map((h) => (
                        <li key={h.dateStr} className="flex items-center justify-between gap-2">
                          <span className="font-mono font-semibold text-rose-600 dark:text-rose-400">
                            {h.day}日({getWeekdayLabel(h.weekday)})
                          </span>
                          <span className="truncate font-medium text-slate-700 dark:text-slate-300">{h.name}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            );
          })}
        </div>

        {/* 3連休以上の大型連休 */}
        <div className="mt-8 space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            🗓️ {year}年の3連休以上・大型連休まとめ
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {longWeekends.map((lw) => (
              <div
                key={`${lw.startStr}-${lw.endStr}`}
                className="flex items-center justify-between rounded-xl border border-indigo-200/80 bg-indigo-50/50 px-4 py-3 dark:border-indigo-900/50 dark:bg-indigo-950/20"
              >
                <div>
                  <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300">{lw.title}</div>
                  <div className="mt-0.5 text-xs font-mono text-slate-700 dark:text-slate-300">
                    {lw.startStr} 〜 {lw.endStr}
                  </div>
                </div>
                <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-extrabold text-white">
                  {lw.days}日間
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 国民の祝日 一覧表 */}
        <div className="mt-8 space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            🎌 {year}年 国民の祝日・振替休日一覧
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3 font-bold">日付</th>
                  <th className="px-4 py-3 font-bold">曜日</th>
                  <th className="px-4 py-3 font-bold">祝日・休日名</th>
                  <th className="px-4 py-3 font-bold">区分</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {holidays.map((h) => (
                  <tr key={h.dateStr} className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-2.5 font-mono font-bold text-slate-900 dark:text-white">
                      {h.month}月{h.day}日
                    </td>
                    <td
                      className={`px-4 py-2.5 font-bold ${
                        h.weekday === 0
                          ? 'text-rose-600 dark:text-rose-400'
                          : h.weekday === 6
                            ? 'text-blue-600 dark:text-blue-400'
                            : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {getWeekdayLabel(h.weekday)}曜日
                    </td>
                    <td className="px-4 py-2.5 font-bold text-rose-600 dark:text-rose-400">{h.name}</td>
                    <td className="px-4 py-2.5 text-xs text-slate-500 dark:text-slate-400">
                      {h.kind === 'shukujitsu' ? '国民の祝日' : h.kind === 'furikae' ? '振替休日' : '国民の休日'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <AdBanner slotId="ja-calendar-footer" />

      {/* 解説記事 */}
      <article className="rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-7 text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 sm:p-8 space-y-4">
        <header className="border-b border-slate-100 pb-4 dark:border-slate-800">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            日本の「国民の祝日」と「振替休日・国民の休日」のルール
          </h2>
        </header>
        <p>
          日本の祝日は「国民の祝日に関する法律（祝日法）」によって定められています。
          <strong>振替休日</strong>は、国民の祝日が日曜日と重なった場合に、その日以降で最も近い祝日でない平日を休日とする制度です。
          また、前日と翌日の両方が祝日である平日は<strong>国民の休日</strong>となり、9月の敬老の日と秋分の日の間に挟まれた平日などが該当することがあります。
        </p>
        <p>
          なお、お盆休み（8月13日〜16日頃）や年末年始（12月29日〜1月3日頃）は法律上の国民の祝日ではありませんが、多くの企業や官公庁で休業日とされています。旅行や帰省の計画を立てる際は、会社の就業規則や学校の長期休暇と合わせて確認しておくと安心です。
        </p>
      </article>
    </div>
  );
};
