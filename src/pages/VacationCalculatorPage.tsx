import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';

export const VacationCalculatorPage = () => {
  const [joinDateStr, setJoinDateStr] = useState('2024-03-01');
  const [refDateStr, setRefDateStr] = useState(() => new Date().toISOString().split('T')[0]);
  const [usedDays, setUsedDays] = useState<number>(5);
  const [monthlySalary, setMonthlySalary] = useState<number>(3500000); // 월 통상임금 350만원 기본
  const weeklyHours = 40; // 주 40시간 소정근로 기본

  // 날짜 계산
  const joinDate = new Date(joinDateStr);
  const refDate = new Date(refDateStr);

  const diffTime = Math.max(0, refDate.getTime() - joinDate.getTime());
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const diffMonths =
    (refDate.getFullYear() - joinDate.getFullYear()) * 12 +
    (refDate.getMonth() - joinDate.getMonth()) +
    (refDate.getDate() >= joinDate.getDate() ? 0 : -1);
  const diffYears = Math.floor(diffMonths / 12);

  // 근로기준법 제60조 기준 연차 산출
  let totalVacation = 0;
  let calculationNote = '';

  if (diffDays < 30) {
    totalVacation = 0;
    calculationNote = '입사 후 1개월 미만으로 아직 발생한 연차가 없습니다.';
  } else if (diffYears < 1) {
    // 1년 미만: 1개월 개근 시 1일씩 발생 (최대 11개)
    totalVacation = Math.min(11, Math.max(0, diffMonths));
    calculationNote = `1년 미만 근속자로 매월 1일씩 총 ${totalVacation}개의 연차가 발생했습니다. (최대 11개)`;
  } else {
    // 1년 이상: 기본 15개 + 3년차부터 매 2년마다 1개씩 가산 (최대 25개)
    const additionalDays = Math.min(10, Math.floor((diffYears - 1) / 2));
    totalVacation = 15 + additionalDays;
    calculationNote = `근속 ${diffYears}년차로 기본 15일 + 근속 가산 ${additionalDays}일 = 총 ${totalVacation}일이 부여됩니다.`;
  }

  // 잔여 연차
  const remainingDays = Math.max(0, totalVacation - usedDays);

  // 통상임금 기준 1일 연차수당 계산 (주 40시간 기준 월 소정근로시간 209시간)
  const monthlyWorkHours = (weeklyHours + 8) * (365 / 7 / 12); // 보통 209시간
  const hourlyWage = monthlySalary / (monthlyWorkHours || 209);
  const dailyWage = Math.floor(hourlyWage * 8); // 1일 8시간 통상임금
  const estimatedVacationPay = Math.floor(dailyWage * remainingDays);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            LABOR LAW VACATION CALCULATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            연차 일수 & 연차수당 계산기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            근로기준법 제60조에 따른 발생 연차 일수와 미사용 시 수령 가능한 연차수당을 계산합니다.
          </p>
        </div>

        {/* 입력 폼 */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              입사일자
            </label>
            <input
              type="date"
              value={joinDateStr}
              onChange={(e) => setJoinDateStr(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              계산 기준일
            </label>
            <input
              type="date"
              value={refDateStr}
              onChange={(e) => setRefDateStr(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              사용한 연차 일수
            </label>
            <input
              type="number"
              min={0}
              max={30}
              step={0.5}
              value={usedDays}
              onChange={(e) => setUsedDays(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              월 통상임금 (세전 기본급 등)
            </label>
            <input
              type="number"
              step={100000}
              value={monthlySalary}
              onChange={(e) => setMonthlySalary(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
            <div className="mt-1 text-[11px] text-slate-400">
              {(monthlySalary / 10000).toLocaleString()} 만원
            </div>
          </div>
        </div>

        {/* 결과 배너 */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-700 p-6 text-white shadow-md">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left items-center">
            <div>
              <span className="text-xs uppercase tracking-wider text-indigo-200 font-semibold">
                총 발생 연차
              </span>
              <div className="mt-1 font-mono text-3xl sm:text-4xl font-extrabold">
                {totalVacation}
                <span className="text-lg font-normal ml-1 text-indigo-100">일</span>
              </div>
              <div className="text-xs text-indigo-200 mt-1">사용: {usedDays}일</div>
            </div>

            <div className="sm:border-l sm:border-indigo-400/40 sm:pl-6">
              <span className="text-xs uppercase tracking-wider text-indigo-200 font-semibold">
                남은 잔여 연차
              </span>
              <div className="mt-1 font-mono text-3xl sm:text-4xl font-extrabold text-amber-300">
                {remainingDays}
                <span className="text-lg font-normal ml-1 text-indigo-100">일</span>
              </div>
              <div className="text-xs text-indigo-200 mt-1">재직: {diffYears}년 {diffMonths % 12}개월 ({diffDays.toLocaleString()}일)</div>
            </div>

            <div className="sm:border-l sm:border-indigo-400/40 sm:pl-6 text-center sm:text-left">
              <span className="text-xs uppercase tracking-wider text-indigo-200 font-semibold">
                예상 미사용 연차수당
              </span>
              <div className="mt-1 font-mono text-2xl sm:text-3xl font-extrabold text-emerald-300">
                {estimatedVacationPay.toLocaleString()}
                <span className="text-sm font-normal ml-1 text-indigo-100">원</span>
              </div>
              <div className="text-xs text-indigo-200 mt-1">1일 통상임금: {dailyWage.toLocaleString()}원</div>
            </div>
          </div>
        </div>

        {/* 산출 안내 */}
        <div className="mt-6 rounded-xl bg-slate-50 p-4 text-xs text-slate-600 dark:bg-slate-800/60 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700">
          📌 <span className="font-semibold">산출 상세:</span> {calculationNote}
        </div>
      </div>

      <AdBanner format="horizontal-responsive" label="연차 계산기 하단 추천 배너" />

      {/* SEO & 법률 안내 텍스트 */}
      <article className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 leading-relaxed space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          💡 대한민국 근로기준법상 연차휴가 발생 기준
        </h2>
        <p>
          1. <strong>입사 1년 미만자</strong>: 1개월 개근 시 익월에 1일의 유급휴가가 발생하여 최대 11일까지 사용할 수 있습니다.
        </p>
        <p>
          2. <strong>입사 1년 이상자</strong>: 1년간 80% 이상 출근 시 15일의 유급휴가가 발생합니다.
        </p>
        <p>
          3. <strong>근속연수 가산휴가</strong>: 3년 이상 계속 근로한 근로자에게는 최초 1년을 초과하는 계속 근로 연수 매 2년에 대하여 1일을 가산하며, 한도는 총 25일입니다.
        </p>
      </article>
    </div>
  );
};
