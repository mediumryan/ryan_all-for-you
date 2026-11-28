import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';

interface Holiday {
  date: string;
  name: string;
  dayOfWeek: string;
  isSubstitute?: boolean;
  vacationTip?: string;
}

const holidayData: Record<number, Holiday[]> = {
  2026: [
    { date: '2026-01-01', name: '신정', dayOfWeek: '목요일', vacationTip: '1월 2일(금) 연차 사용 시 4일 연휴' },
    { date: '2026-02-16', name: '설날 연휴 (전날)', dayOfWeek: '월요일' },
    { date: '2026-02-17', name: '설날', dayOfWeek: '화요일' },
    { date: '2026-02-18', name: '설날 연휴 (다음날)', dayOfWeek: '수요일', vacationTip: '목/금 연차 시 최대 9일 황금연휴' },
    { date: '2026-03-01', name: '삼일절', dayOfWeek: '일요일' },
    { date: '2026-03-02', name: '삼일절 대체공휴일', dayOfWeek: '월요일', isSubstitute: true, vacationTip: '3일 연속 연휴' },
    { date: '2026-05-05', name: '어린이날', dayOfWeek: '화요일', vacationTip: '5월 4일(월) 연차 시 4일 연휴' },
    { date: '2026-05-24', name: '부처님오신날', dayOfWeek: '일요일' },
    { date: '2026-05-25', name: '부처님오신날 대체공휴일', dayOfWeek: '월요일', isSubstitute: true },
    { date: '2026-06-03', name: '제9회 전국동시지방선거', dayOfWeek: '수요일' },
    { date: '2026-06-06', name: '현충일', dayOfWeek: '토요일' },
    { date: '2026-08-15', name: '광복절', dayOfWeek: '토요일' },
    { date: '2026-08-17', name: '광복절 대체공휴일', dayOfWeek: '월요일', isSubstitute: true, vacationTip: '3일 연속 연휴' },
    { date: '2026-09-24', name: '추석 연휴 (전날)', dayOfWeek: '목요일' },
    { date: '2026-09-25', name: '추석', dayOfWeek: '금요일' },
    { date: '2026-09-26', name: '추석 연휴 (다음날)', dayOfWeek: '토요일' },
    { date: '2026-09-28', name: '추석 대체공휴일', dayOfWeek: '월요일', isSubstitute: true, vacationTip: '총 5일 연속 연휴' },
    { date: '2026-10-03', name: '개천절', dayOfWeek: '토요일' },
    { date: '2026-10-05', name: '개천절 대체공휴일', dayOfWeek: '월요일', isSubstitute: true },
    { date: '2026-10-09', name: '한글날', dayOfWeek: '금요일', vacationTip: '금토일 3일 연휴' },
    { date: '2026-12-25', name: '성탄절', dayOfWeek: '금요일', vacationTip: '금토일 3일 연휴' },
  ],
  2027: [
    { date: '2027-01-01', name: '신정', dayOfWeek: '금요일', vacationTip: '금토일 3일 연휴' },
    { date: '2027-02-06', name: '설날 연휴 (전날)', dayOfWeek: '토요일' },
    { date: '2027-02-07', name: '설날', dayOfWeek: '일요일' },
    { date: '2027-02-08', name: '설날 연휴 (다음날)', dayOfWeek: '월요일' },
    { date: '2027-02-09', name: '설날 대체공휴일', dayOfWeek: '화요일', isSubstitute: true },
    { date: '2027-03-01', name: '삼일절', dayOfWeek: '월요일', vacationTip: '3일 연속 연휴' },
    { date: '2027-05-05', name: '어린이날', dayOfWeek: '수요일' },
    { date: '2027-05-13', name: '부처님오신날', dayOfWeek: '목요일', vacationTip: '금요일 연차 시 4일 연휴' },
    { date: '2027-06-06', name: '현충일', dayOfWeek: '일요일' },
    { date: '2027-08-15', name: '광복절', dayOfWeek: '일요일' },
    { date: '2027-08-16', name: '광복절 대체공휴일', dayOfWeek: '월요일', isSubstitute: true },
    { date: '2027-09-14', name: '추석 연휴 (전날)', dayOfWeek: '화요일' },
    { date: '2027-09-15', name: '추석', dayOfWeek: '수요일' },
    { date: '2027-09-16', name: '추석 연휴 (다음날)', dayOfWeek: '목요일', vacationTip: '금요일 연차 시 6일 연휴' },
    { date: '2027-10-03', name: '개천절', dayOfWeek: '일요일' },
    { date: '2027-10-04', name: '개천절 대체공휴일', dayOfWeek: '월요일', isSubstitute: true },
    { date: '2027-10-09', name: '한글날', dayOfWeek: '토요일' },
    { date: '2027-10-11', name: '한글날 대체공휴일', dayOfWeek: '월요일', isSubstitute: true },
    { date: '2027-12-25', name: '성탄절', dayOfWeek: '토요일' },
    { date: '2027-12-27', name: '성탄절 대체공휴일', dayOfWeek: '월요일', isSubstitute: true },
  ],
};

export const HolidaysPage = () => {
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const holidays = holidayData[selectedYear] || [];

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
            {[2026, 2027].map((year) => (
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
          대한민국 「관공서의 공휴일에 관한 규정」에 따라 설·추석 연휴 및 어린이날, 삼일절, 광복절, 개천절, 한글날,
          부처님오신날, 기독탄신일(성탄절)이 주말(토·일요일)과 겹칠 경우 대체공휴일이 지정됩니다.
        </p>
        <p>
          목요일 또는 화요일이 공휴일인 경우, 월요일이나 금요일에 연차를 전략적으로 배치하면 적은 휴가 일수로도
          3박 4일 또는 최장 9일까지 여행이나 재충전을 위한 황금연휴를 만들 수 있습니다.
        </p>
      </article>
    </div>
  );
};
