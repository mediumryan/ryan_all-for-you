import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { UNEMPLOYMENT_BENEFIT_DAYS, getStatutoryRates } from '../data/statutoryRegistry';
import type { BenefitAgeCategory, InsurancePeriod } from '../data/statutoryRegistry';

export const UnemploymentCalculatorPage = () => {
  // 최저임금·구직급여 상하한액은 statutoryRegistry 단일 기준에서 가져온다
  const rates = getStatutoryRates();
  const benefitRule = rates.unemploymentBenefit;
  const minimumHourlyWage = rates.minimumWage.hourly;

  const [monthlySalary, setMonthlySalary] = useState<number>(3000000); // 퇴직 전 세전 월평균 300만원
  const [insurancePeriod, setInsurancePeriod] = useState<InsurancePeriod>('1to3');
  const [ageCategory, setAgeCategory] = useState<BenefitAgeCategory>('under50');
  const [dailyHours, setDailyHours] = useState<number>(8); // 8시간 기준

  // 1일 평균임금 추정 (월급 ÷ 30일)
  const estimatedDailyWage = Math.floor(monthlySalary / 30);
  // 기초일액 상한(시행령 제68조) 적용 후 평균임금의 60%
  const benefitBaseWage = Math.min(estimatedDailyWage, benefitRule.baseDailyWageCap);
  const base60Percent = Math.floor(benefitBaseWage * benefitRule.benefitRatio);

  // 1일 하한액(최저구직급여일액): 최저임금의 80% × 1일 소정근로시간
  const minDailyBenefit = Math.floor(minimumHourlyWage * benefitRule.minWageRatio * dailyHours);

  // 고용보험법 제46조 제2항: 산정액이 하한액보다 낮으면 하한액을 지급
  const finalDailyBenefit = Math.max(base60Percent, minDailyBenefit);
  // 최저임금 인상으로 하한액이 현행 시행령 상한액을 넘어선 경우(2027년)
  const isFloorAboveCap = minDailyBenefit > benefitRule.dailyMax;
  const unemploymentNotes = rates.pendingNotes.filter((note) => note.includes('구직급여'));

  // 소정급여일수 테이블 매핑 (고용보험법 제50조 별표 1)
  const totalDays = UNEMPLOYMENT_BENEFIT_DAYS[insurancePeriod][ageCategory];
  const totalBenefit = finalDailyBenefit * totalDays;
  const monthlyEstimated = finalDailyBenefit * 30;

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
            EMPLOYMENT INSURANCE BENEFIT CALCULATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            {rates.year} 실업급여 모의 계산기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            근로시간, 퇴직 전 월급 및 고용보험 가입기간을 바탕으로 예상 구직급여일수와 총 수급액을 산출합니다.
          </p>
        </div>

        {/* 입력 폼 */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 퇴직 전 세전 월평균 급여 */}
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              퇴직 전 세전 월평균 급여 (원)
            </label>
            <input
              type="number"
              step={100000}
              value={monthlySalary}
              onChange={(e) => setMonthlySalary(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
            <div className="mt-1 text-[11px] text-slate-400">
              {(monthlySalary / 10000).toLocaleString()} 만원
            </div>
          </div>

          {/* 고용보험 가입 기간 */}
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              고용보험 가입 기간 (피보험기간)
            </label>
            <select
              value={insurancePeriod}
              onChange={(e) => setInsurancePeriod(e.target.value as InsurancePeriod)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="under1">1년 미만 (최소 180일 이상)</option>
              <option value="1to3">1년 이상 ~ 3년 미만</option>
              <option value="3to5">3년 이상 ~ 5년 미만</option>
              <option value="5to10">5년 이상 ~ 10년 미만</option>
              <option value="over10">10년 이상</option>
            </select>
          </div>

          {/* 이직일 당시 나이 */}
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              퇴직 시점 연령 / 장애인 여부
            </label>
            <select
              value={ageCategory}
              onChange={(e) => setAgeCategory(e.target.value as BenefitAgeCategory)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="under50">만 50세 미만</option>
              <option value="over50">만 50세 이상 또는 장애인</option>
            </select>
          </div>

          {/* 1일 근로시간 */}
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              1일 소정 근로시간
            </label>
            <select
              value={dailyHours}
              onChange={(e) => setDailyHours(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
            >
              <option value={8}>8시간 (일반 정규직/풀타임)</option>
              <option value={7}>7시간</option>
              <option value={6}>6시간</option>
              <option value={5}>5시간</option>
              <option value={4}>4시간 이하</option>
            </select>
          </div>
        </div>

        {/* 결과 리포트 대시보드 */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* 총 예상 수급액 하이라이트 (6 cols) */}
          <div className="md:col-span-6 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white shadow-lg flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase tracking-wider text-blue-100 font-semibold">
                총 예상 수급액 (구직급여 총액)
              </span>
              <div className="mt-2 font-mono text-4xl sm:text-5xl font-black text-amber-300">
                {totalBenefit.toLocaleString()}
                <span className="text-xl font-normal text-white ml-1">원</span>
              </div>
            </div>

            <div className="mt-6 border-t border-blue-400/30 pt-4 flex items-center justify-between text-xs text-blue-100">
              <span>월 환산(30일 기준): 약 {monthlyEstimated.toLocaleString()}원</span>
              <span>총 {totalDays}일 지급</span>
            </div>
          </div>

          {/* 세부 지급 기준 분석 (6 cols) */}
          <div className="md:col-span-6 rounded-2xl bg-slate-50 p-6 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 space-y-3.5 text-xs">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">산출 세부 내역</h3>

            <div className="flex items-center justify-between border-b border-slate-200/80 pb-2 dark:border-slate-700">
              <span className="text-slate-500">1일 구직급여액</span>
              <span className="font-mono font-bold text-slate-800 dark:text-slate-100 text-sm">
                {finalDailyBenefit.toLocaleString()} 원
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-slate-200/80 pb-2 dark:border-slate-700">
              <span className="text-slate-500">평균임금 60% 산정액 (기초일액 상한 적용)</span>
              <span className="font-mono text-slate-600 dark:text-slate-400">
                {base60Percent.toLocaleString()} 원
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-slate-200/80 pb-2 dark:border-slate-700">
              <span className="text-slate-500">{rates.year}년 기준 1일 상한 / 하한액</span>
              <span className="font-mono text-slate-600 dark:text-slate-400">
                {benefitRule.dailyMax.toLocaleString()}원 / {minDailyBenefit.toLocaleString()}원
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-slate-200/80 pb-2 dark:border-slate-700">
              <span className="text-slate-500">수급 가능 일수 (소정급여일수)</span>
              <span className="font-mono font-bold text-blue-600 dark:text-blue-400 text-sm">
                {totalDays} 일 (약 {Math.round((totalDays / 30) * 10) / 10}개월)
              </span>
            </div>

            <div className="text-[11px] text-slate-400 leading-relaxed pt-1">
              ※ 고용보험법상 1일 구직급여액은 평균임금의 60%(급여기초임금일액 상한 적용)를 원칙으로 하되, 그 금액이
              최저구직급여일액보다 낮으면 하한액을 지급합니다. {rates.year}년 기준 1일 상한액은{' '}
              {benefitRule.dailyMax.toLocaleString()}원, 하한액은 {minDailyBenefit.toLocaleString()}원(최저시급{' '}
              {minimumHourlyWage.toLocaleString()}원의 80%)입니다.
            </div>

            {isFloorAboveCap && (
              <div className="rounded-lg bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-800 dark:bg-amber-950/30 dark:text-amber-300">
                ⚠️ {unemploymentNotes.join(' ')}
              </div>
            )}
          </div>
        </div>

        {/* 실업급여 수급 자격 가이드 카드 */}
        <article className="mt-8 rounded-xl border border-slate-200 bg-white p-5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 leading-relaxed space-y-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            💡 실업급여 수급 필수 요건 체크리스트
          </h2>
          <ul className="list-disc pl-4 space-y-1">
            <li><strong>피보험 단위기간 180일 이상</strong>: 이직일 이전 18개월간 고용보험 가입일수가 통산 180일 이상이어야 합니다.</li>
            <li><strong>비자발적 이직 사유</strong>: 경영상 해고, 권고사직, 계약기간 만료, 폐업 등 비자발적 사유여야 합니다. (자발적 퇴사라도 임금체불, 원거리 발령 등 정당한 사유가 인정되는 경우 수급 가능)</li>
            <li><strong>재취업 노력</strong>: 근로 의사와 능력이 있음에도 취업하지 못한 상태에서 적극적으로 재취업 활동을 해야 합니다.</li>
          </ul>
        </article>
      </div>

      <AdBanner format="horizontal-responsive" label="실업급여 계산기 하단 배너" />
    </div>
  );
};
