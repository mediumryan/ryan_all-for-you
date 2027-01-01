import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { KOREAN_HOLIDAYS_BY_YEAR } from '../data/koreanHolidays';

export const HolidaysPage = () => {
  const currentYear = new Date().getFullYear();
  const availableYears = Object.keys(KOREAN_HOLIDAYS_BY_YEAR)
    .map(Number)
    .sort((a, b) => a - b);
  const [selectedYear, setSelectedYear] = useState<number>(
    KOREAN_HOLIDAYS_BY_YEAR[currentYear] ? currentYear : availableYears[0]
  );
  const holidays = KOREAN_HOLIDAYS_BY_YEAR[selectedYear] || [];

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
              NATIONAL HOLIDAYS & VACATION GUIDE
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              연도별 공휴일 및 황금연휴 가이드
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              대체공휴일 포함 법정공휴일 목록과 연차 활용 꿀팁을 확인하세요.
            </p>
          </div>

          {/* 연도 선택 필터 */}
          <div className="flex items-center gap-2">
            {availableYears.map((year) => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`rounded-lg px-4 py-2 text-sm font-bold transition ${
                  selectedYear === year
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {year}년
              </button>
            ))}
          </div>
        </div>

        {/* 공휴일 테이블 */}
        <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800/80 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3.5 font-semibold">날짜</th>
                <th className="px-5 py-3.5 font-semibold">요일</th>
                <th className="px-5 py-3.5 font-semibold">공휴일 명칭</th>
                <th className="px-5 py-3.5 font-semibold">연차 활용 추천</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {holidays.map((h, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <td className="px-5 py-4 font-mono font-medium text-slate-900 dark:text-white">
                    {h.date}
                  </td>
                  <td className="px-5 py-4 text-slate-600 dark:text-slate-400">
                    {h.dayOfWeek}
                  </td>
                  <td className="px-5 py-4">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {h.name}
                    </span>
                    {h.isSubstitute && (
                      <span className="ml-2 rounded bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                        대체공휴일
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    {h.vacationTip || '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 테이블 하단 광고 배치 */}
      <AdBanner format="horizontal-responsive" label="공휴일 표 하단 배너 광고" />

      {/* 애드센스 승인 및 검색 유입을 위한 고품질 정보성 콘텐츠 */}
      <article className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 leading-relaxed space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          💡 공휴일 연차 계획 작성 가이드
        </h2>
        <p>
          국경일(삼일절·제헌절·광복절·개천절·한글날)과 노동절·어린이날·부처님오신날·기독탄신일(성탄절)은 토요일이나 일요일과 겹칠 경우 다음 첫 번째
          비공휴일이 대체공휴일이 됩니다. 설날·추석 연휴는 일요일과 겹칠 때만 대체공휴일이 지정되며, 신정과 현충일은 대체공휴일 대상이 아닙니다.
        </p>
        <p>
          목요일 또는 화요일이 공휴일인 경우, 월요일이나 금요일에 연차를 전략적으로 배치하면 적은 휴가 일수로도
          3박 4일 또는 최장 9일까지 여행이나 재충전을 위한 황금연휴를 만들 수 있습니다.
        </p>
      </article>
    </div>
  );
};
