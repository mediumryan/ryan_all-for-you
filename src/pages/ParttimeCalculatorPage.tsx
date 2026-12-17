import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { WEEKLY_HOLIDAY_THRESHOLD_HOURS, getStatutoryRates } from '../data/statutoryRegistry';

export const ParttimeCalculatorPage = () => {
  // 법정 최저임금·주휴수당 기준은 statutoryRegistry 단일 기준에서 가져온다
  const rates = getStatutoryRates();
  const minimumWage = rates.minimumWage;

  const [hourlyWage, setHourlyWage] = useState<number>(minimumWage.hourly); // 법정 최저시급 기본값
  const [workDaysPerWeek, setWorkDaysPerWeek] = useState<number>(5);
  const [hoursPerDay, setHoursPerDay] = useState<number>(5);
  const [extraHoursPerWeek, setExtraHoursPerWeek] = useState<number>(0); // 연장/야간 근무

  // 주당 기본 소정근로시간
  const weeklyRegularHours = workDaysPerWeek * hoursPerDay;

  // 주 15시간 이상 여부 (주휴수당 발생 요건)
  const isEligibleForHolidayPay = weeklyRegularHours >= WEEKLY_HOLIDAY_THRESHOLD_HOURS;

  // 주휴수당 시간: (주 소정근로시간 / 40시간) * 8시간 (최대 8시간)
  const holidayPayHours = isEligibleForHolidayPay
    ? Math.min(8, (weeklyRegularHours / 40) * 8)
    : 0;

  // 주간 기본급
  const weeklyBasePay = weeklyRegularHours * hourlyWage;

  // 1주 주휴수당
  const weeklyHolidayPay = Math.floor(holidayPayHours * hourlyWage);

  // 연장/야간 가산수당 (1.5배)
  const weeklyExtraPay = Math.floor(extraHoursPerWeek * hourlyWage * 1.5);

  // 1주 총급여
  const weeklyTotalPay = weeklyBasePay + weeklyHolidayPay + weeklyExtraPay;

  // 월 환산 급여 (1년 52주 / 12개월 = 평균 4.345주)
  const monthlyTotalPay = Math.floor(weeklyTotalPay * 4.345);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            PART-TIME WAGE & HOLIDAY PAY
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            주휴수당 & 알바 시급 계산기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {rates.year}년 최저시급({minimumWage.hourly.toLocaleString()}원) 기준과 주{' '}
            {WEEKLY_HOLIDAY_THRESHOLD_HOURS}시간 이상 주휴수당을 자동으로 계산합니다.
          </p>
        </div>

        {/* 입력 폼 */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              시급 (원)
            </label>
            <input
              type="number"
              step={100}
              value={hourlyWage}
              onChange={(e) => setHourlyWage(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
            <div className="mt-1 flex gap-1">
              <button
                onClick={() => setHourlyWage(minimumWage.hourly)}
                className="text-[11px] text-emerald-600 hover:underline"
              >
                {rates.year} 최저({minimumWage.hourly.toLocaleString()}원)
              </button>
            </div>
            <div className="mt-1 text-[11px] text-slate-400">
              월 환산액 {minimumWage.monthly209.toLocaleString()}원 (주 40시간, 월 209시간 기준)
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              1주 근무 일수
            </label>
            <select
              value={workDaysPerWeek}
              onChange={(e) => setWorkDaysPerWeek(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            >
              {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                <option key={d} value={d}>
                  주 {d}일 근무
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              하루 근무 시간
            </label>
            <input
              type="number"
              min={1}
              max={24}
              step={0.5}
              value={hoursPerDay}
              onChange={(e) => setHoursPerDay(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
            <div className="mt-1 text-[11px] text-slate-400">
              주당 총 {weeklyRegularHours}시간
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              주간 연장/야간 시간 (선택)
            </label>
            <input
              type="number"
              min={0}
              step={0.5}
              value={extraHoursPerWeek}
              onChange={(e) => setExtraHoursPerWeek(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
            <div className="mt-1 text-[11px] text-slate-400">1.5배 가산수당 적용</div>
          </div>
        </div>

        {/* 결과 배너 */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 p-6 text-white shadow-md">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left items-center">
            <div>
              <span className="text-xs uppercase tracking-wider text-emerald-200 font-semibold">
                주휴수당 발생 여부
              </span>
              <div className="mt-1 flex items-center justify-center sm:justify-start gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    isEligibleForHolidayPay ? 'bg-white text-emerald-800' : 'bg-rose-200 text-rose-800'
                  }`}
                >
                  {isEligibleForHolidayPay ? '✓ 주휴수당 발생 대상' : '✕ 주휴수당 미발생'}
                </span>
              </div>
              <div className="mt-2 text-xs text-emerald-100">
                {isEligibleForHolidayPay
                  ? `주당 ${holidayPayHours.toFixed(1)}시간분 주휴수당 인정`
                  : `주 ${WEEKLY_HOLIDAY_THRESHOLD_HOURS}시간 미만 근무로 미발생`}
              </div>
            </div>

            <div className="sm:border-l sm:border-emerald-400/40 sm:pl-6">
              <span className="text-xs uppercase tracking-wider text-emerald-200 font-semibold">
                1주 예상 주휴수당
              </span>
              <div className="mt-1 font-mono text-3xl sm:text-4xl font-extrabold text-amber-300">
                {weeklyHolidayPay.toLocaleString()}
                <span className="text-lg font-normal ml-1 text-emerald-100">원</span>
              </div>
              <div className="text-xs text-emerald-100 mt-1">
                기본급: {weeklyBasePay.toLocaleString()}원
              </div>
            </div>

            <div className="sm:border-l sm:border-emerald-400/40 sm:pl-6">
              <span className="text-xs uppercase tracking-wider text-emerald-200 font-semibold">
                월 환산 예상 총 급여
              </span>
              <div className="mt-1 font-mono text-3xl sm:text-4xl font-extrabold">
                {monthlyTotalPay.toLocaleString()}
                <span className="text-lg font-normal ml-1 text-emerald-100">원</span>
              </div>
              <div className="text-xs text-emerald-100 mt-1">
                주급: {weeklyTotalPay.toLocaleString()}원 × 4.345주
              </div>
            </div>
          </div>
        </div>
      </div>

      <AdBanner format="horizontal-responsive" label="주휴수당 계산기 하단 광고" />

      {/* SEO & 이용 가이드 */}
      <article className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 leading-relaxed space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          💡 알바생 & 고용주가 알아야 할 주휴수당 조건
        </h2>
        <p>
          근로기준법 제55조에 따라 <strong>1주일 동안 소정근로시간이 {WEEKLY_HOLIDAY_THRESHOLD_HOURS}시간 이상</strong>이고,
          계약된 근무일에 <strong>개근</strong>한 근로자에게는 1주일에 평균 1회 이상의 유급휴일(주휴일)을 부여해야 합니다.
          {rates.year}년 법정 최저임금은 시간급 {minimumWage.hourly.toLocaleString()}원(월 환산{' '}
          {minimumWage.monthly209.toLocaleString()}원)이며, 근거는 {minimumWage.notice}입니다.
        </p>
        <p>
          주휴수당은 4인 이하 사업장 및 아르바이트, 파트타임, 단기 계약직 모두에게 예외 없이 의무 적용됩니다.
        </p>
      </article>
    </div>
  );
};
