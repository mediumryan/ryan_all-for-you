import { useState, useMemo } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import {
  KOREAN_HOLIDAYS_BY_YEAR,
  formatDateKey,
  getAllHolidaysMap,
  getHolidayMapForYear,
  getWeekdayName,
} from '../data/koreanHolidays';

type CalendarViewMode = 'monthly' | 'yearly';

const DAY_HEADERS = ['일', '월', '화', '수', '목', '금', '토'];
const MONTH_NAMES = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];

function buildMonthCells(year: number, monthIndex: number): (number | null)[] {
  const firstDayOfWeek = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells: (number | null)[] = Array(firstDayOfWeek).fill(null);

  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(day);
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }
  return cells;
}

export const KoreanCalendarPage = () => {
  const today = useMemo(() => new Date(), []);
  const currentYear = today.getFullYear();
  const todayKey = formatDateKey(currentYear, today.getMonth(), today.getDate());

  // 올해 기준 전년 ~ 내년 3개년 자동 구성
  const targetYears = useMemo(
    () => [currentYear - 1, currentYear, currentYear + 1],
    [currentYear]
  );

  const [selectedYear, setSelectedYear] = useState<number>(currentYear);
  const [selectedMonth, setSelectedMonth] = useState<number>(today.getMonth()); // 0 ~ 11
  const [viewMode, setViewMode] = useState<CalendarViewMode>('monthly');
  const [selectedDateKey, setSelectedDateKey] = useState<string>(todayKey);

  // 영업일(평일) 계산기 상태
  const [rangeStart, setRangeStart] = useState<string>(todayKey);
  const [rangeEnd, setRangeEnd] = useState<string>(
    formatDateKey(currentYear, today.getMonth(), Math.min(28, today.getDate() + 14))
  );

  const holidayMap = useMemo(() => getHolidayMapForYear(selectedYear), [selectedYear]);
  const allHolidaysMap = useMemo(() => getAllHolidaysMap(), []);

  const monthCells = useMemo(
    () => buildMonthCells(selectedYear, selectedMonth),
    [selectedYear, selectedMonth]
  );

  const yearHolidays = KOREAN_HOLIDAYS_BY_YEAR[selectedYear] ?? [];

  const handleMoveMonth = (delta: number) => {
    let nextMonth = selectedMonth + delta;
    let nextYear = selectedYear;
    if (nextMonth < 0) {
      nextMonth = 11;
      nextYear -= 1;
    } else if (nextMonth > 11) {
      nextMonth = 0;
      nextYear += 1;
    }
    if (targetYears.includes(nextYear)) {
      setSelectedYear(nextYear);
      setSelectedMonth(nextMonth);
    }
  };

  const handleGoToday = () => {
    setSelectedYear(currentYear);
    setSelectedMonth(today.getMonth());
    setSelectedDateKey(todayKey);
  };

  // 선택한 날짜 상세 정보
  const selectedDateInfo = useMemo(() => {
    const [y, m, d] = selectedDateKey.split('-').map(Number);
    if (!y || !m || !d) return null;
    const dateObj = new Date(y, m - 1, d);
    dateObj.setHours(0, 0, 0, 0);
    const todayZero = new Date(today);
    todayZero.setHours(0, 0, 0, 0);

    const diffDays = Math.round((dateObj.getTime() - todayZero.getTime()) / (1000 * 60 * 60 * 24));
    const ddayText =
      diffDays === 0 ? '오늘 (D-Day)' : diffDays > 0 ? `오늘부터 D-${diffDays}` : `오늘 기준 ${Math.abs(diffDays)}일 전`;

    const holiday = allHolidaysMap.get(selectedDateKey);
    const dayIdx = dateObj.getDay();
    const isWeekend = dayIdx === 0 || dayIdx === 6;

    return {
      year: y,
      month: m,
      day: d,
      weekday: getWeekdayName(y, m - 1, d),
      ddayText,
      holiday,
      isBusinessDay: !isWeekend && !holiday,
    };
  }, [selectedDateKey, today, allHolidaysMap]);

  // 두 날짜 사이 영업일/공휴일 계산
  const rangeSummary = useMemo(() => {
    if (!rangeStart || !rangeEnd) return null;
    const start = new Date(rangeStart);
    const end = new Date(rangeEnd);
    start.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);

    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) {
      return { error: '종료일은 시작일과 같거나 이후 날짜여야 합니다.' };
    }

    const totalDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    if (totalDays > 1100) {
      return { error: '최대 3년(1,100일) 이내 기간만 계산할 수 있습니다.' };
    }

    let businessDays = 0;
    let weekendDays = 0;
    let holidayWeekdayCount = 0;

    const cursor = new Date(start);
    for (let i = 0; i < totalDays; i++) {
      const dayOfWeek = cursor.getDay();
      const key = formatDateKey(cursor.getFullYear(), cursor.getMonth(), cursor.getDate());
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
      const isHoliday = allHolidaysMap.has(key);

      if (isWeekend) {
        weekendDays += 1;
      } else if (isHoliday) {
        holidayWeekdayCount += 1;
      } else {
        businessDays += 1;
      }
      cursor.setDate(cursor.getDate() + 1);
    }

    return {
      totalDays,
      businessDays,
      weekendDays,
      holidayWeekdayCount,
      restDays: weekendDays + holidayWeekdayCount,
    };
  }, [rangeStart, rangeEnd, allHolidaysMap]);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {/* 상단 헤더 & 연도/뷰 전환 */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              KOREAN CALENDAR ({targetYears[0]}~{targetYears[2]})
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              한국 스마트 달력 (전년·올해·내년)
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {targetYears[0]}년부터 {targetYears[2]}년까지 대한민국 법정공휴일·대체공휴일 및 영업일(평일)을 한눈에 확인하세요.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* 3개년 선택 */}
            <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800" role="group" aria-label="연도 선택">
              {targetYears.map((year) => {
                const labelSuffix = year === currentYear - 1 ? ' (전년)' : year === currentYear ? ' (올해)' : ' (내년)';
                return (
                  <button
                    key={year}
                    type="button"
                    onClick={() => setSelectedYear(year)}
                    aria-pressed={selectedYear === year}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                      selectedYear === year
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {year}
                    <span className="hidden sm:inline font-normal opacity-85">{labelSuffix}</span>
                  </button>
                );
              })}
            </div>

            {/* 월간 / 연간 뷰 전환 */}
            <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800" role="group" aria-label="보기 방식">
              <button
                type="button"
                onClick={() => setViewMode('monthly')}
                aria-pressed={viewMode === 'monthly'}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  viewMode === 'monthly'
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                월간 보기
              </button>
              <button
                type="button"
                onClick={() => setViewMode('yearly')}
                aria-pressed={viewMode === 'yearly'}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  viewMode === 'yearly'
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                12개월 보기
              </button>
            </div>
          </div>
        </div>

        {/* 월간 달력 뷰 */}
        {viewMode === 'monthly' && (
          <div className="mt-6 space-y-5">
            {/* 월 이동 바 */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3 border border-slate-200/80 dark:bg-slate-800/50 dark:border-slate-700">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleMoveMonth(-1)}
                  disabled={selectedYear === targetYears[0] && selectedMonth === 0}
                  aria-label="이전 달"
                  className="min-h-[36px] min-w-[36px] rounded-lg border border-slate-200 bg-white px-2.5 text-sm font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  ◀
                </button>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white px-2 font-mono">
                  {selectedYear}년 {selectedMonth + 1}월
                </h2>
                <button
                  type="button"
                  onClick={() => handleMoveMonth(1)}
                  disabled={selectedYear === targetYears[targetYears.length - 1] && selectedMonth === 11}
                  aria-label="다음 달"
                  className="min-h-[36px] min-w-[36px] rounded-lg border border-slate-200 bg-white px-2.5 text-sm font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  ▶
                </button>
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="cal-month-select" className="sr-only">
                  월 빠른 선택
                </label>
                <select
                  id="cal-month-select"
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(Number(e.target.value))}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {MONTH_NAMES.map((name, idx) => (
                    <option key={name} value={idx}>
                      {name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleGoToday}
                  className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300"
                >
                  오늘
                </button>
              </div>
            </div>

            {/* 7열 달력 그리드 (모바일 overflow 없음) */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="grid grid-cols-7 bg-slate-100/80 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700">
                {DAY_HEADERS.map((day, idx) => (
                  <div
                    key={day}
                    className={`py-2.5 text-center text-xs font-bold ${
                      idx === 0
                        ? 'text-rose-600 dark:text-rose-400'
                        : idx === 6
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 divide-x divide-y divide-slate-100 dark:divide-slate-800">
                {monthCells.map((day, idx) => {
                  if (day === null) {
                    return <div key={`empty-${idx}`} className="aspect-square sm:aspect-auto sm:min-h-[82px] bg-slate-50/40 dark:bg-slate-950/30" />;
                  }

                  const dateKey = formatDateKey(selectedYear, selectedMonth, day);
                  const holiday = holidayMap.get(dateKey);
                  const dayOfWeek = idx % 7;
                  const isSunday = dayOfWeek === 0;
                  const isSaturday = dayOfWeek === 6;
                  const isToday = dateKey === todayKey;
                  const isSelected = dateKey === selectedDateKey;

                  const dayColorClass =
                    holiday || isSunday
                      ? 'text-rose-600 dark:text-rose-400'
                      : isSaturday
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-slate-800 dark:text-slate-200';

                  return (
                    <button
                      key={dateKey}
                      type="button"
                      onClick={() => setSelectedDateKey(dateKey)}
                      aria-label={`${selectedYear}년 ${selectedMonth + 1}월 ${day}일${holiday ? ` (${holiday.name})` : ''}`}
                      aria-pressed={isSelected}
                      className={`aspect-square sm:aspect-auto sm:min-h-[82px] flex flex-col items-center sm:items-start justify-center sm:justify-between p-1 sm:p-2 text-left transition relative focus-visible:outline-2 focus-visible:outline-indigo-500 ${
                        isSelected
                          ? 'bg-indigo-50/90 dark:bg-indigo-950/50 ring-2 ring-inset ring-indigo-500'
                          : holiday
                          ? 'bg-rose-50/40 hover:bg-rose-50/80 dark:bg-rose-950/15 dark:hover:bg-rose-950/30'
                          : 'bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <span
                        className={`inline-flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full text-xs sm:text-sm font-bold font-mono ${
                          isToday
                            ? 'bg-indigo-600 text-white shadow-sm'
                            : dayColorClass
                        }`}
                      >
                        {day}
                      </span>

                      {holiday && (
                        <>
                          {/* 모바일: 콤팩트 빨간 점 */}
                          <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-rose-500 sm:hidden" aria-hidden="true" />
                          {/* 데스크톱/태블릿: 공휴일 약칭 */}
                          <span className="hidden sm:block w-full truncate rounded bg-rose-100/80 px-1 py-0.5 text-[10px] font-semibold text-rose-700 dark:bg-rose-950/70 dark:text-rose-300">
                            {holiday.shortName || holiday.name}
                          </span>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 선택한 날짜 상세 정보 패널 */}
            {selectedDateInfo && (
              <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/60 p-4 sm:p-5 dark:border-indigo-900/50 dark:bg-indigo-950/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                      {selectedDateInfo.year}년 {selectedDateInfo.month}월 {selectedDateInfo.day}일 ({selectedDateInfo.weekday})
                    </span>
                    <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                      {selectedDateInfo.ddayText}
                    </span>
                    {selectedDateInfo.holiday ? (
                      <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                        🎌 {selectedDateInfo.holiday.name}
                      </span>
                    ) : selectedDateInfo.isBusinessDay ? (
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        평일 (영업일)
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        주말
                      </span>
                    )}
                  </div>
                  {selectedDateInfo.holiday?.vacationTip && (
                    <p className="mt-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      💡 연휴 팁: {selectedDateInfo.holiday.vacationTip}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setRangeStart(selectedDateKey)}
                  className="self-start sm:self-center shrink-0 rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300"
                >
                  영업일 계산 시작일로 지정
                </button>
              </div>
            )}
          </div>
        )}

        {/* 연간 12개월 한눈에 보기 */}
        {viewMode === 'yearly' && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {MONTH_NAMES.map((monthName, monthIdx) => {
              const cells = buildMonthCells(selectedYear, monthIdx);
              return (
                <div
                  key={monthName}
                  className="rounded-2xl border border-slate-200 bg-slate-50/50 p-3.5 dark:border-slate-800 dark:bg-slate-800/30"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {selectedYear}년 {monthName}
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedMonth(monthIdx);
                        setViewMode('monthly');
                      }}
                      className="text-[11px] font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                    >
                      크게 보기 →
                    </button>
                  </div>

                  <div className="grid grid-cols-7 text-center text-[10px] font-bold text-slate-400 mb-1">
                    {DAY_HEADERS.map((d, i) => (
                      <span key={d} className={i === 0 ? 'text-rose-500' : i === 6 ? 'text-blue-500' : ''}>
                        {d}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-y-0.5 text-center text-xs font-mono">
                    {cells.map((day, idx) => {
                      if (day === null) return <span key={`y-empty-${idx}`} />;
                      const key = formatDateKey(selectedYear, monthIdx, day);
                      const holiday = holidayMap.get(key);
                      const dayOfWeek = idx % 7;
                      const isToday = key === todayKey;

                      return (
                        <button
                          key={key}
                          type="button"
                          title={holiday?.name}
                          onClick={() => {
                            setSelectedMonth(monthIdx);
                            setSelectedDateKey(key);
                            setViewMode('monthly');
                          }}
                          className={`mx-auto flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold transition hover:bg-indigo-100 dark:hover:bg-indigo-900/50 ${
                            isToday
                              ? 'bg-indigo-600 text-white font-bold'
                              : holiday || dayOfWeek === 0
                              ? 'text-rose-600 dark:text-rose-400 font-bold'
                              : dayOfWeek === 6
                              ? 'text-blue-600 dark:text-blue-400'
                              : 'text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 두 날짜 사이 영업일(평일) 계산기 */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/30">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>💼</span>
            <span>기간 내 영업일(평일) & 휴일 카운터</span>
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            주말과 한국 법정공휴일을 제외한 실제 근무(영업) 일수를 계산합니다.
          </p>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="biz-start-date" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                시작일 (포함)
              </label>
              <input
                id="biz-start-date"
                type="date"
                value={rangeStart}
                onChange={(e) => setRangeStart(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base sm:text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="biz-end-date" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                종료일 (포함)
              </label>
              <input
                id="biz-end-date"
                type="date"
                value={rangeEnd}
                onChange={(e) => setRangeEnd(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base sm:text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          {rangeSummary && 'error' in rangeSummary ? (
            <p className="mt-3 text-xs font-semibold text-rose-600 dark:text-rose-400" role="alert">
              ⚠️ {rangeSummary.error}
            </p>
          ) : (
            rangeSummary && (
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl bg-white p-3 border border-slate-200 dark:bg-slate-900 dark:border-slate-700">
                  <span className="text-[11px] text-slate-500">전체 기간</span>
                  <div className="mt-0.5 text-lg font-black text-slate-900 dark:text-white font-mono">
                    {rangeSummary.totalDays}일
                  </div>
                </div>
                <div className="rounded-xl bg-emerald-50 p-3 border border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-900">
                  <span className="text-[11px] text-emerald-700 dark:text-emerald-300">실제 영업일(평일)</span>
                  <div className="mt-0.5 text-lg font-black text-emerald-700 dark:text-emerald-300 font-mono">
                    {rangeSummary.businessDays}일
                  </div>
                </div>
                <div className="rounded-xl bg-white p-3 border border-slate-200 dark:bg-slate-900 dark:border-slate-700">
                  <span className="text-[11px] text-slate-500">주말 (토·일)</span>
                  <div className="mt-0.5 text-lg font-black text-blue-600 dark:text-blue-400 font-mono">
                    {rangeSummary.weekendDays}일
                  </div>
                </div>
                <div className="rounded-xl bg-white p-3 border border-slate-200 dark:bg-slate-900 dark:border-slate-700">
                  <span className="text-[11px] text-slate-500">평일 중 공휴일</span>
                  <div className="mt-0.5 text-lg font-black text-rose-600 dark:text-rose-400 font-mono">
                    {rangeSummary.holidayWeekdayCount}일
                  </div>
                </div>
              </div>
            )
          )}
        </section>

        {/* 해당 연도 공휴일 요약 */}
        <section className="mt-8">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
            🎌 {selectedYear}년 법정공휴일 요약 ({yearHolidays.length}일)
          </h2>
          {yearHolidays.length === 0 ? (
            <p className="text-xs text-slate-500">해당 연도의 확정된 월력요항 데이터가 아직 등록되지 않았습니다.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {yearHolidays.map((h) => (
                <button
                  key={h.date}
                  type="button"
                  onClick={() => {
                    const m = Number(h.date.slice(5, 7)) - 1;
                    setSelectedMonth(m);
                    setSelectedDateKey(h.date);
                    setViewMode('monthly');
                  }}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs hover:border-rose-300 hover:bg-rose-50/50 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:border-rose-800 transition text-left"
                >
                  <span className="font-mono font-bold text-rose-600 dark:text-rose-400 mr-1.5">
                    {h.date.slice(5)}
                  </span>
                  <span className="font-medium text-slate-700 dark:text-slate-200">{h.name}</span>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>

      <ToolGuideArticle toolId="korean-calendar" />

      <AdBanner slotId="korean-calendar-footer" />
    </div>
  );
};
