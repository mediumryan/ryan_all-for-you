import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';

export const CalendarPage = () => {
  const [targetDate, setTargetDate] = useState('2026-12-31');
  const [dDayTitle, setDDayTitle] = useState('올해의 마지막 날');

  const today = new Date();
  const target = new Date(targetDate);
  const diffTime = target.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <span className="text-xs font-semibold text-purple-600 dark:text-purple-400">
          CALENDAR & D-DAY COUNTER
        </span>
        <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          달력 및 D-Day 계산기
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          중요한 시험, 자격증, 휴가, 연말까지 남은 일수를 실시간으로 계산해보세요.
        </p>

        {/* D-Day 계산 카드 */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                목표 일정 이름
              </label>
              <input
                type="text"
                value={dDayTitle}
                onChange={(e) => setDDayTitle(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-purple-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
                placeholder="예: 공인중개사 시험, 해외여행"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                목표 날짜 선택
              </label>
              <input
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-purple-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl bg-purple-50/70 p-6 text-center dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900">
            <span className="text-xs font-semibold text-purple-600 dark:text-purple-300">
              {dDayTitle || '목표 일정'}까지
            </span>
            <div className="my-2 font-mono text-4xl sm:text-5xl font-black text-purple-700 dark:text-purple-300">
              {diffDays > 0 ? `D-${diffDays}` : diffDays === 0 ? 'D-Day (오늘)' : `D+${Math.abs(diffDays)}`}
            </div>
            <span className="text-xs text-purple-500">
              기준일: {today.toLocaleDateString('ko-KR')}
            </span>
          </div>
        </div>
      </div>

      {/* 광고 영역 */}
      <AdBanner format="horizontal-responsive" label="계산기 하단 스폰서 배너" />

      {/* 달력 정보 및 팁 */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 leading-relaxed">
        <h2 className="font-bold text-slate-900 dark:text-white mb-2">
          📅 스마트한 일정 관리
        </h2>
        <p>
          수험생의 시험 카운트다운이나 직장인의 분기 결산, 휴가 준비 등 목표일을 정확하게 인지하면 일정 완수 확률이
          높아집니다. 향후 북마크 기능 및 여러 개의 D-Day를 동시에 저장하는 기능이 순차적으로 추가될 예정입니다.
        </p>
      </div>
    </div>
  );
};
