import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';

export const SavingsCalculatorPage = () => {
  const [productType, setProductType] = useState<'deposit' | 'savings'>('savings'); // 예금 vs 적금
  const [amount, setAmount] = useState<number>(500000); // 예금 원금 or 월 납입액
  const [periodMonths, setPeriodMonths] = useState<number>(12); // 개월 수
  const [interestRate, setInterestRate] = useState<number>(3.5); // 연 이자율 %
  const [interestType, setInterestType] = useState<'simple' | 'compound'>('simple'); // 단리 vs 복리
  const [taxType, setTaxType] = useState<'normal' | 'preferential' | 'none'>('normal'); // 일반(15.4%), 세금우대(9.5%), 비과세(0%)

  // 총 납입 원금
  const totalPrincipal = productType === 'deposit' ? amount : amount * periodMonths;

  // 세전 이자 계산
  let grossInterest = 0;
  const r = interestRate / 100;

  if (productType === 'deposit') {
    // 정기예금
    if (interestType === 'simple') {
      grossInterest = amount * r * (periodMonths / 12);
    } else {
      // 월 복리
      grossInterest = amount * Math.pow(1 + r / 12, periodMonths) - amount;
    }
  } else {
    // 정기적금
    if (interestType === 'simple') {
      // 단리 적금 공식: 월납입액 * 이자율/12 * n(n+1)/2
      grossInterest = amount * (r / 12) * ((periodMonths * (periodMonths + 1)) / 2);
    } else {
      // 복리 적금 공식
      let sum = 0;
      for (let m = 1; m <= periodMonths; m++) {
        sum += amount * (Math.pow(1 + r / 12, m) - 1);
      }
      grossInterest = sum;
    }
  }

  // 세금 계산
  let taxRate = 0.154; // 소득세 14% + 지방소득세 1.4%
  if (taxType === 'preferential') taxRate = 0.095;
  if (taxType === 'none') taxRate = 0;

  const taxAmount = Math.floor(grossInterest * taxRate);
  const netInterest = Math.floor(grossInterest - taxAmount);
  const totalReceived = Math.floor(totalPrincipal + netInterest);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            SAVINGS & INTEREST CALCULATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            예·적금 만기 이자 & 복리 계산기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            정기예금과 정기적금의 단리/복리 및 15.4% 이자과세 후 실제 통장 수령액을 계산합니다.
          </p>
        </div>

        {/* 설정 폼 */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              상품 종류
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setProductType('savings')}
                className={`rounded-lg py-2 text-xs font-bold transition ${
                  productType === 'savings'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                정기적금
              </button>
              <button
                type="button"
                onClick={() => setProductType('deposit')}
                className={`rounded-lg py-2 text-xs font-bold transition ${
                  productType === 'deposit'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                정기예금
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              {productType === 'savings' ? '매월 납입액 (원)' : '예치 원금 (원)'}
            </label>
            <input
              type="number"
              step={100000}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
            <div className="mt-1 text-[11px] text-slate-400">
              {(amount / 10000).toLocaleString()} 만원
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              연 이자율 (%)
            </label>
            <input
              type="number"
              step={0.1}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              계약 기간
            </label>
            <select
              value={periodMonths}
              onChange={(e) => setPeriodMonths(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            >
              <option value={6}>6개월</option>
              <option value={12}>12개월 (1년)</option>
              <option value={24}>24개월 (2년)</option>
              <option value={36}>36개월 (3년)</option>
              <option value={60}>60개월 (5년)</option>
            </select>
          </div>
        </div>

        {/* 옵션 토글 */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-4 dark:border-slate-800 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-600 dark:text-slate-400">이자 계산:</span>
            <button
              onClick={() => setInterestType('simple')}
              className={`rounded-md px-3 py-1 font-medium transition ${
                interestType === 'simple'
                  ? 'bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
              }`}
            >
              단리 (일반)
            </button>
            <button
              onClick={() => setInterestType('compound')}
              className={`rounded-md px-3 py-1 font-medium transition ${
                interestType === 'compound'
                  ? 'bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
              }`}
            >
              월 복리
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-600 dark:text-slate-400">과세 구분:</span>
            <button
              onClick={() => setTaxType('normal')}
              className={`rounded-md px-3 py-1 font-medium transition ${
                taxType === 'normal'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
              }`}
            >
              일반과세 (15.4%)
            </button>
            <button
              onClick={() => setTaxType('preferential')}
              className={`rounded-md px-3 py-1 font-medium transition ${
                taxType === 'preferential'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
              }`}
            >
              세금우대 (9.5%)
            </button>
            <button
              onClick={() => setTaxType('none')}
              className={`rounded-md px-3 py-1 font-medium transition ${
                taxType === 'none'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
              }`}
            >
              비과세 (0%)
            </button>
          </div>
        </div>

        {/* 결과 배너 */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-800 p-6 text-white shadow-md">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left items-center">
            <div>
              <span className="text-xs uppercase tracking-wider text-emerald-200 font-semibold">
                만기 시 최종 수령액
              </span>
              <div className="mt-1 font-mono text-3xl sm:text-4xl font-extrabold text-white">
                {totalReceived.toLocaleString()}
                <span className="text-lg font-normal ml-1 text-emerald-100">원</span>
              </div>
              <div className="text-xs text-emerald-200 mt-1">
                원금 {totalPrincipal.toLocaleString()}원 + 세후 이자
              </div>
            </div>

            <div className="sm:border-l sm:border-emerald-400/40 sm:pl-6">
              <span className="text-xs uppercase tracking-wider text-emerald-200 font-semibold">
                세후 실수령 이자
              </span>
              <div className="mt-1 font-mono text-3xl sm:text-4xl font-extrabold text-amber-300">
                +{netInterest.toLocaleString()}
                <span className="text-lg font-normal ml-1 text-emerald-100">원</span>
              </div>
              <div className="text-xs text-emerald-200 mt-1">
                세전 이자: {Math.floor(grossInterest).toLocaleString()}원
              </div>
            </div>

            <div className="sm:border-l sm:border-emerald-400/40 sm:pl-6">
              <span className="text-xs uppercase tracking-wider text-emerald-200 font-semibold">
                이자 소득세 ({taxType === 'normal' ? '15.4%' : taxType === 'preferential' ? '9.5%' : '0%'})
              </span>
              <div className="mt-1 font-mono text-2xl sm:text-3xl font-extrabold text-rose-300">
                -{taxAmount.toLocaleString()}
                <span className="text-base font-normal ml-1">원</span>
              </div>
              <div className="text-xs text-emerald-200 mt-1">소득세 14% + 지방소득세 1.4%</div>
            </div>
          </div>
        </div>
      </div>

      <AdBanner format="horizontal-responsive" label="예적금 계산기 하단 광고" />

      {/* SEO & 가이드 */}
      <article className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 leading-relaxed space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          💡 예금과 적금 이자 계산의 차이점
        </h2>
        <p>
          정기예금은 목돈을 한 번에 넣어두므로 예치한 전 기간에 걸쳐 약정 이율이 적용되지만,
          <strong>정기적금</strong>은 첫 달 납입액만 12개월치 이자를 받고, 마지막 달 납입액은 1개월치 이자만
          적용받습니다. 따라서 동일한 연 4% 금리라도 적금의 실제 체감 이자는 약 <strong>연 2.1% 수준</strong>이 됩니다.
        </p>
      </article>
    </div>
  );
};
