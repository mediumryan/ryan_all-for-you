import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { formatPercent, getStatutoryRates } from '../data/statutoryRegistry';

export const SalaryCalculatorPage = () => {
  // 법정 요율은 statutoryRegistry 단일 기준에서 가져온다 (연도 시행일 기준 자동 적용)
  const rates = getStatutoryRates();
  const pensionRule = rates.nationalPension;
  const healthRule = rates.healthInsurance;
  const careRule = rates.longTermCare;
  const employmentRule = rates.employmentInsurance;

  const [calcType, setCalcType] = useState<'annual' | 'monthly'>('annual');
  const [salaryInput, setSalaryInput] = useState<number>(40000000); // 연봉 4,000만원 기본
  const [nonTaxable, setNonTaxable] = useState<number>(rates.mealNonTaxableLimit); // 비과세 식대 기본값
  const [familyCount, setFamilyCount] = useState<number>(1); // 본인 포함 부양가족 수

  // 월 기준 과세 대상 계산
  const monthlyGross = calcType === 'annual' ? Math.floor(salaryInput / 12) : salaryInput;
  const taxableIncome = Math.max(0, monthlyGross - nonTaxable);

  // 4대 보험 요율 (근로자 부담분 기준)
  // 국민연금: 기준소득월액 상·하한액 범위로 절사 후 근로자 부담률 적용
  const pensionBase = Math.min(Math.max(taxableIncome, pensionRule.baseMin), pensionRule.baseMax);
  const nationalPension = Math.floor(pensionBase * pensionRule.employeeRate);

  // 건강보험: 보수월액 × 근로자 부담률
  const healthInsurance = Math.floor(taxableIncome * healthRule.employeeRate);

  // 장기요양보험: 건강보험료 × (장기요양보험료율 ÷ 건강보험료율)
  const careInsurance = Math.floor(healthInsurance * careRule.ratioOfHealthInsurance);

  // 고용보험(실업급여 계정): 근로자 부담률
  const employmentInsurance = Math.floor(taxableIncome * employmentRule.employeeRate);

  // 근로소득세 간이세액표 근사 추정 (부양가족 수 공제 반영)
  const estimatedTax = Math.max(
    0,
    Math.floor((taxableIncome * 0.035 - (familyCount - 1) * 20000) * 0.8)
  );
  // 지방소득세: 소득세의 10%
  const localTax = Math.floor(estimatedTax * 0.1);

  // 총 공제액 및 예상 실수령액
  const totalDeduction =
    nationalPension + healthInsurance + careInsurance + employmentInsurance + estimatedTax + localTax;
  const netSalary = Math.max(0, monthlyGross - totalDeduction);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
            SALARY & TAX CALCULATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            급여 & 실수령액 계산기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            4대 보험 및 근로소득세 공제 후 실제 통장에 입금되는 월 실수령액을 계산합니다.
          </p>
        </div>

        {/* 입력 폼 */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              급여 기준
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setCalcType('annual')}
                className={`rounded-lg py-2 text-xs font-bold transition ${
                  calcType === 'annual'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                연봉 기준
              </button>
              <button
                onClick={() => setCalcType('monthly')}
                className={`rounded-lg py-2 text-xs font-bold transition ${
                  calcType === 'monthly'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                월급 기준
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              {calcType === 'annual' ? '계약 연봉 (원)' : '세전 월급 (원)'}
            </label>
            <input
              type="number"
              step={1000000}
              value={salaryInput}
              onChange={(e) => setSalaryInput(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
            <div className="mt-1 text-[11px] text-slate-400">
              {(salaryInput / 10000).toLocaleString()} 만원
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              비과세액 (식대 등 기본 {(rates.mealNonTaxableLimit / 10000).toLocaleString()}만원)
            </label>
            <input
              type="number"
              step={100000}
              value={nonTaxable}
              onChange={(e) => setNonTaxable(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              부양가족 수 (본인 포함)
            </label>
            <input
              type="number"
              min={1}
              max={11}
              value={familyCount}
              onChange={(e) => setFamilyCount(Math.max(1, Number(e.target.value) || 1))}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
        </div>

        {/* 결과 배너 */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-wider text-blue-200 font-semibold">
                예상 월 실수령액 (통장 수령액)
              </span>
              <div className="mt-1 font-mono text-3xl sm:text-4xl font-extrabold">
                {netSalary.toLocaleString()}
                <span className="text-lg font-normal ml-1 text-blue-100">원 / 월</span>
              </div>
            </div>

            <div className="text-right sm:border-l sm:border-blue-400/40 sm:pl-6 text-xs text-blue-100 space-y-1">
              <div>세전 월 환산액: {monthlyGross.toLocaleString()}원</div>
              <div>월 총 공제액: {totalDeduction.toLocaleString()}원</div>
              <div>{rates.year}년 기준 요율 적용</div>
            </div>
          </div>
        </div>

        {/* 공제 내역 상세 테이블 */}
        <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800/80 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3 font-semibold">공제 항목</th>
                <th className="px-5 py-3 font-semibold">적용 요율</th>
                <th className="px-5 py-3 font-semibold text-right">월 공제 금액</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono text-xs sm:text-sm">
              <tr>
                <td className="px-5 py-3 font-sans font-medium text-slate-800 dark:text-slate-200">
                  국민연금
                </td>
                <td className="px-5 py-3 text-slate-500">
                  {formatPercent(pensionRule.employeeRate)}
                </td>
                <td className="px-5 py-3 text-right text-rose-600 dark:text-rose-400">
                  -{nationalPension.toLocaleString()}원
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-sans font-medium text-slate-800 dark:text-slate-200">
                  건강보험
                </td>
                <td className="px-5 py-3 text-slate-500">
                  {formatPercent(healthRule.employeeRate, 3)}
                </td>
                <td className="px-5 py-3 text-right text-rose-600 dark:text-rose-400">
                  -{healthInsurance.toLocaleString()}원
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-sans font-medium text-slate-800 dark:text-slate-200">
                  장기요양보험
                </td>
                <td className="px-5 py-3 text-slate-500">
                  건강보험의 {formatPercent(careRule.ratioOfHealthInsurance, 2)}
                </td>
                <td className="px-5 py-3 text-right text-rose-600 dark:text-rose-400">
                  -{careInsurance.toLocaleString()}원
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-sans font-medium text-slate-800 dark:text-slate-200">
                  고용보험
                </td>
                <td className="px-5 py-3 text-slate-500">
                  {formatPercent(employmentRule.employeeRate, 1)}
                </td>
                <td className="px-5 py-3 text-right text-rose-600 dark:text-rose-400">
                  -{employmentInsurance.toLocaleString()}원
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-sans font-medium text-slate-800 dark:text-slate-200">
                  근로소득세 & 지방소득세
                </td>
                <td className="px-5 py-3 text-slate-500">간이세액표 기준</td>
                <td className="px-5 py-3 text-right text-rose-600 dark:text-rose-400">
                  -{(estimatedTax + localTax).toLocaleString()}원
                </td>
              </tr>
              <tr className="bg-slate-50 font-bold dark:bg-slate-800/40">
                <td colSpan={2} className="px-5 py-3 font-sans text-slate-900 dark:text-white">
                  공제액 합계
                </td>
                <td className="px-5 py-3 text-right text-rose-600 dark:text-rose-400 font-black">
                  -{totalDeduction.toLocaleString()}원
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-[11px] leading-relaxed text-slate-400 dark:text-slate-500">
          ※ {rates.year}년 기준 근로자 부담 요율입니다. 국민연금 기준소득월액 {pensionRule.baseMin.toLocaleString()}원~
          {pensionRule.baseMax.toLocaleString()}원({pensionRule.basePeriodLabel}) 범위에서 부과하며, 근로소득세는
          간이세액표를 근사 추정한 값이라 실제 급여명세서와 차이가 있을 수 있습니다.
        </p>
      </div>

      <AdBanner format="horizontal-responsive" label="급여 계산기 스폰서 광고" />

      {/* 정보성 해설 섹션 */}
      <article className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 leading-relaxed space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          💡 월급에서 공제되는 4대 보험 상식
        </h2>
        <p>
          직장인의 월급 명세서에 찍히는 세전 금액과 실제 입금액(실수령액) 차이가 발생하는 이유는 법정 4대 보험과
          소득세 원천징수 때문입니다. 식대 비과세 한도가 월 {(rates.mealNonTaxableLimit / 10000).toLocaleString()}만 원까지
          적용되어 해당 금액만큼은 4대 보험 및 세금 산정 대상 소득에서 제외됩니다. {rates.year}년 근로자 부담 요율은
          국민연금 {formatPercent(pensionRule.employeeRate)}, 건강보험 {formatPercent(healthRule.employeeRate, 3)},
          장기요양보험(건강보험료의 {formatPercent(careRule.ratioOfHealthInsurance, 2)}), 고용보험{' '}
          {formatPercent(employmentRule.employeeRate, 1)}입니다.
        </p>
      </article>
    </div>
  );
};
