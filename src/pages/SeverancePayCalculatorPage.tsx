import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';

export const SeverancePayCalculatorPage = () => {
  const [joinDateStr, setJoinDateStr] = useState('2022-01-01');
  const [leaveDateStr, setLeaveDateStr] = useState(() => new Date().toISOString().split('T')[0]);
  const [last3MonthSalary, setLast3MonthSalary] = useState<number>(10500000); // 3개월 급여 합계 (월 350만 기준)
  const [annualBonus, setAnnualBonus] = useState<number>(2000000); // 연간 상여금 200만원
  const [annualLeavePay, setAnnualLeavePay] = useState<number>(500000); // 연차수당 50만원

  const joinDate = new Date(joinDateStr);
  const leaveDate = new Date(leaveDateStr);

  const diffTime = Math.max(0, leaveDate.getTime() - joinDate.getTime());
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const isEligible = diffDays >= 365;

  // 1일 평균임금 계산
  // 최근 3개월 총 일수 (보통 89~92일, 평균 91일 기준)
  const daysInLast3Months = 91;
  const base3Months = last3MonthSalary + (annualBonus * 3) / 12 + (annualLeavePay * 3) / 12;
  const dailyAverageWage = Math.floor(base3Months / daysInLast3Months);

  // 법정 퇴직금 공식: 1일 평균임금 × 30일 × (재직일수 / 365)
  const estimatedSeverancePay = isEligible
    ? Math.floor(dailyAverageWage * 30 * (diffDays / 365))
    : 0;

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
            SEVERANCE PAY ESTIMATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            퇴직금 모의 계산기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            근로자퇴직급여 보장법에 따른 1일 평균임금과 예상 법정 퇴직금을 산출합니다.
          </p>
        </div>

        {/* 입력 폼 */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              입사일자
            </label>
            <input
              type="date"
              value={joinDateStr}
              onChange={(e) => setJoinDateStr(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              퇴사일자
            </label>
            <input
              type="date"
              value={leaveDateStr}
              onChange={(e) => setLeaveDateStr(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
            <div className="mt-1 text-[11px] text-slate-400">
              총 재직일수: {diffDays.toLocaleString()}일 ({(diffDays / 365).toFixed(1)}년)
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              퇴직 전 3개월 세전 급여 총액
            </label>
            <input
              type="number"
              step={100000}
              value={last3MonthSalary}
              onChange={(e) => setLast3MonthSalary(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
            <div className="mt-1 text-[11px] text-slate-400">
              {(last3MonthSalary / 10000).toLocaleString()} 만원
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              연간 상여금 총액 (선택)
            </label>
            <input
              type="number"
              step={100000}
              value={annualBonus}
              onChange={(e) => setAnnualBonus(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              연차유급휴가 미사용수당 (선택)
            </label>
            <input
              type="number"
              step={100000}
              value={annualLeavePay}
              onChange={(e) => setAnnualLeavePay(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
        </div>

        {/* 결과 배너 */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-800 p-6 text-white shadow-md">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left items-center">
            <div>
              <span className="text-xs uppercase tracking-wider text-blue-200 font-semibold">
                퇴직금 수급 자격
              </span>
              <div className="mt-1">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    isEligible ? 'bg-white text-blue-900' : 'bg-rose-200 text-rose-900'
                  }`}
                >
                  {isEligible ? '✓ 법정 퇴직금 지급 대상' : '✕ 1년 미만 근속으로 미대상'}
                </span>
              </div>
              <div className="mt-2 text-xs text-blue-200">
                재직 기간: {diffDays}일 {isEligible ? '(1년 이상 충족)' : '(365일 이상 필요)'}
              </div>
            </div>

            <div className="sm:border-l sm:border-blue-400/40 sm:pl-6">
              <span className="text-xs uppercase tracking-wider text-blue-200 font-semibold">
                1일 평균임금
              </span>
              <div className="mt-1 font-mono text-2xl sm:text-3xl font-extrabold text-blue-100">
                {dailyAverageWage.toLocaleString()}
                <span className="text-base font-normal ml-1">원</span>
              </div>
              <div className="text-xs text-blue-200 mt-1">3개월 급여 + 상여 3/12 반영</div>
            </div>

            <div className="sm:border-l sm:border-blue-400/40 sm:pl-6">
              <span className="text-xs uppercase tracking-wider text-blue-200 font-semibold">
                예상 법정 퇴직금 (세전)
              </span>
              <div className="mt-1 font-mono text-3xl sm:text-4xl font-extrabold text-amber-300">
                {estimatedSeverancePay.toLocaleString()}
                <span className="text-lg font-normal ml-1 text-white">원</span>
              </div>
              <div className="text-xs text-blue-200 mt-1">
                {isEligible ? `약 ${(estimatedSeverancePay / 10000).toFixed(0)} 만원` : '0원'}
              </div>
            </div>
          </div>
        </div>
      </div>

      <AdBanner format="horizontal-responsive" label="퇴직금 계산기 스폰서 광고" />

      {/* SEO & 가이드 */}
      <article className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 leading-relaxed space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          💡 퇴직금 지급 기준 및 세금 절세 팁
        </h2>
        <p>
          퇴직금은 근로기준법상 1주 15시간 이상, 1년(365일) 이상 계속 근로한 근로자에게 퇴사일로부터 14일 이내에
          지급해야 합니다.
        </p>
        <p>
          퇴직금을 일반 계좌로 바로 받으면 퇴직소득세가 원천징수되지만, 개인형 퇴직연금(IRP) 계좌로 이전하여
          만 55세 이후 연금으로 수령하면 퇴직소득세를 최대 30~40% 절감할 수 있습니다.
        </p>
      </article>
    </div>
  );
};
