import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';

type RepaymentType = 'equal-principal-interest' | 'equal-principal' | 'lump-sum';

interface MonthlySchedule {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  remaining: number;
}

export const LoanCalculatorPage = () => {
  const [loanAmount, setLoanAmount] = useState<number>(50000000); // 5,000만원 기본
  const [interestRate, setInterestRate] = useState<number>(4.5); // 연 4.5%
  const [periodMonths, setPeriodMonths] = useState<number>(36); // 36개월 (3년)
  const [repaymentType, setRepaymentType] = useState<RepaymentType>('equal-principal-interest');

  const monthlyRate = interestRate / 100 / 12;

  // 상환 스케줄 계산
  const schedule: MonthlySchedule[] = [];
  let totalInterest = 0;
  let remaining = loanAmount;

  if (repaymentType === 'equal-principal-interest') {
    // 1. 원리금균등상환: PMT 공식 = P * r * (1+r)^n / ((1+r)^n - 1)
    const pmt = Math.floor(
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, periodMonths)) /
        (Math.pow(1 + monthlyRate, periodMonths) - 1)
    );

    for (let m = 1; m <= periodMonths; m++) {
      const interest = Math.floor(remaining * monthlyRate);
      const principal = m === periodMonths ? remaining : pmt - interest;
      remaining = Math.max(0, remaining - principal);
      totalInterest += interest;
      schedule.push({ month: m, payment: principal + interest, principal, interest, remaining });
    }
  } else if (repaymentType === 'equal-principal') {
    // 2. 원금균등상환: 매월 동일한 원금 + 잔액 이자
    const fixedPrincipal = Math.floor(loanAmount / periodMonths);

    for (let m = 1; m <= periodMonths; m++) {
      const principal = m === periodMonths ? remaining : fixedPrincipal;
      const interest = Math.floor(remaining * monthlyRate);
      remaining = Math.max(0, remaining - principal);
      totalInterest += interest;
      schedule.push({ month: m, payment: principal + interest, principal, interest, remaining });
    }
  } else {
    // 3. 만기일시상환: 매월 이자만 납부, 마지막 달 원금 일시 상환
    const monthlyInterest = Math.floor(loanAmount * monthlyRate);

    for (let m = 1; m <= periodMonths; m++) {
      const principal = m === periodMonths ? loanAmount : 0;
      const interest = monthlyInterest;
      totalInterest += interest;
      const curRemaining = m === periodMonths ? 0 : loanAmount;
      schedule.push({ month: m, payment: principal + interest, principal, interest, remaining: curRemaining });
    }
  }

  const firstMonthPayment = schedule[0]?.payment || 0;
  const totalRepayment = loanAmount + totalInterest;

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
            LOAN PAYMENT & INTEREST CALCULATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            대출 이자 & 상환액 계산기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            원리금균등, 원금균등, 만기일시상환 방식별 월 납입금과 총 이자 비용을 비교하세요.
          </p>
        </div>

        {/* 상환 방식 선택 */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button
            onClick={() => setRepaymentType('equal-principal-interest')}
            className={`rounded-xl p-3 text-left transition border ${
              repaymentType === 'equal-principal-interest'
                ? 'border-blue-600 bg-blue-50/70 text-blue-900 shadow-sm dark:bg-blue-950/40 dark:border-blue-400 dark:text-blue-100 font-bold'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <div className="text-xs">원리금 균등 분할</div>
            <div className="text-[11px] text-slate-400 mt-0.5">매월 원금+이자 합계 일정</div>
          </button>

          <button
            onClick={() => setRepaymentType('equal-principal')}
            className={`rounded-xl p-3 text-left transition border ${
              repaymentType === 'equal-principal'
                ? 'border-blue-600 bg-blue-50/70 text-blue-900 shadow-sm dark:bg-blue-950/40 dark:border-blue-400 dark:text-blue-100 font-bold'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <div className="text-xs">원금 균등 분할</div>
            <div className="text-[11px] text-slate-400 mt-0.5">매월 원금 동일, 이자는 점차 감소</div>
          </button>

          <button
            onClick={() => setRepaymentType('lump-sum')}
            className={`rounded-xl p-3 text-left transition border ${
              repaymentType === 'lump-sum'
                ? 'border-blue-600 bg-blue-50/70 text-blue-900 shadow-sm dark:bg-blue-950/40 dark:border-blue-400 dark:text-blue-100 font-bold'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <div className="text-xs">만기 일시 상환</div>
            <div className="text-[11px] text-slate-400 mt-0.5">매월 이자만 납부 후 만기 일시</div>
          </button>
        </div>

        {/* 대출 정보 입력 */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              대출 원금 (원)
            </label>
            <input
              type="number"
              step={1000000}
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
            <div className="mt-1 text-[11px] text-slate-400">
              {(loanAmount / 10000).toLocaleString()} 만원
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              대출 금리 (%)
            </label>
            <input
              type="number"
              step={0.1}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              대출 기간 (개월)
            </label>
            <select
              value={periodMonths}
              onChange={(e) => setPeriodMonths(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            >
              <option value={12}>12개월 (1년)</option>
              <option value={24}>24개월 (2년)</option>
              <option value={36}>36개월 (3년)</option>
              <option value={60}>60개월 (5년)</option>
              <option value={120}>120개월 (10년)</option>
              <option value={240}>240개월 (20년)</option>
              <option value={360}>360개월 (30년)</option>
            </select>
          </div>
        </div>

        {/* 결과 배너 */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-900 p-6 text-white shadow-md">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left items-center">
            <div>
              <span className="text-xs uppercase tracking-wider text-blue-200 font-semibold">
                첫 달 예상 상환액
              </span>
              <div className="mt-1 font-mono text-3xl sm:text-4xl font-extrabold text-white">
                {firstMonthPayment.toLocaleString()}
                <span className="text-lg font-normal ml-1 text-blue-100">원</span>
              </div>
              <div className="text-xs text-blue-200 mt-1">
                원금 {loanAmount.toLocaleString()}원 기준
              </div>
            </div>

            <div className="sm:border-l sm:border-blue-400/40 sm:pl-6">
              <span className="text-xs uppercase tracking-wider text-blue-200 font-semibold">
                총 대출 이자 비용
              </span>
              <div className="mt-1 font-mono text-3xl sm:text-4xl font-extrabold text-amber-300">
                {totalInterest.toLocaleString()}
                <span className="text-lg font-normal ml-1 text-blue-100">원</span>
              </div>
              <div className="text-xs text-blue-200 mt-1">
                총 상환금: {totalRepayment.toLocaleString()}원
              </div>
            </div>

            <div className="sm:border-l sm:border-blue-400/40 sm:pl-6">
              <span className="text-xs uppercase tracking-wider text-blue-200 font-semibold">
                원금 대비 이자 비율
              </span>
              <div className="mt-1 font-mono text-3xl sm:text-4xl font-extrabold text-emerald-300">
                {((totalInterest / loanAmount) * 100).toFixed(1)}%
              </div>
              <div className="text-xs text-blue-200 mt-1">상환 개월 수: {periodMonths}개월</div>
            </div>
          </div>
        </div>

        {/* 월별 상환 스케줄 미리보기 (최초 5개월) */}
        <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
          <div className="bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            월별 상환 상세 스케줄 (초기 5회차 예시)
          </div>
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-100/70 text-slate-500 dark:bg-slate-800/50">
              <tr>
                <th className="px-4 py-2 font-semibold">회차</th>
                <th className="px-4 py-2 font-semibold">월 상환액</th>
                <th className="px-4 py-2 font-semibold">납입 원금</th>
                <th className="px-4 py-2 font-semibold">대출 이자</th>
                <th className="px-4 py-2 font-semibold text-right">대출 잔액</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {schedule.slice(0, 5).map((row) => (
                <tr key={row.month}>
                  <td className="px-4 py-2 font-sans font-medium text-slate-700 dark:text-slate-300">
                    {row.month}회차
                  </td>
                  <td className="px-4 py-2 font-bold text-slate-900 dark:text-white">
                    {row.payment.toLocaleString()}원
                  </td>
                  <td className="px-4 py-2 text-slate-600 dark:text-slate-400">
                    {row.principal.toLocaleString()}원
                  </td>
                  <td className="px-4 py-2 text-rose-600 dark:text-rose-400">
                    {row.interest.toLocaleString()}원
                  </td>
                  <td className="px-4 py-2 text-right text-slate-500">
                    {row.remaining.toLocaleString()}원
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AdBanner format="horizontal-responsive" label="대출 계산기 스폰서 광고" />

      {/* SEO & 가이드 */}
      <article className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 leading-relaxed space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          💡 원리금균등 vs 원금균등 상환 방식 선택 요령
        </h2>
        <p>
          <strong>원리금균등분할상환</strong>은 매월 내는 금액이 일정하여 가계 지출 예산을 안정적으로 관리할 수 있습니다.
          반면 <strong>원금균등분할상환</strong>은 초기에 상환 부담이 크지만, 원금이 빠르게 줄어들어 전체 대출 기간 동안
          지불하는 총 이자 금액은 가장 적습니다.
        </p>
      </article>
    </div>
  );
};
