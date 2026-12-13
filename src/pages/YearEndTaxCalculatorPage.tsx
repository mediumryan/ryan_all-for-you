import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

export const YearEndTaxCalculatorPage = () => {
  const [totalAnnualSalary, setTotalAnnualSalary] = useState<number>(50000000); // 총급여 5,000만원 기본
  const [creditCardSpent, setCreditCardSpent] = useState<number>(15000000); // 신용카드 사용액
  const [debitCardSpent, setDebitCardSpent] = useState<number>(8000000); // 체크카드/현금영수증 사용액
  const [traditionalMarketSpent, setTraditionalMarketSpent] = useState<number>(500000); // 전통시장/대중교통

  // 1. 최저 사용금액 (총급여의 25%)
  const threshold25 = Math.floor(totalAnnualSalary * 0.25);

  // 총 사용금액
  const totalSpent = creditCardSpent + debitCardSpent + traditionalMarketSpent;

  // 2. 공제 한도 판정 (조세특례제한법)
  // 총급여 7,000만원 이하: 300만원 / 초과: 250만원
  const isUnder70M = totalAnnualSalary <= 70000000;
  const basicLimit = isUnder70M ? 3000000 : 2500000;

  // 3. 공제 계산 로직 (국세청 방식: 신용카드 사용액부터 최저한도 25%를 우선 차감)
  // 최저사용금액(25%)은 공제율이 낮은 신용카드 금액부터 먼저 메우는 것이 납세자에게 유리
  let remainingThreshold = threshold25;

  // 신용카드에서 25% 채우기
  const creditDeductionBase = Math.max(0, creditCardSpent - remainingThreshold);
  remainingThreshold = Math.max(0, remainingThreshold - creditCardSpent);

  // 체크카드에서 남은 25% 채우기
  const debitDeductionBase = Math.max(0, debitCardSpent - remainingThreshold);
  remainingThreshold = Math.max(0, remainingThreshold - debitCardSpent);

  // 전통시장에서 남은 25% 채우기
  const marketDeductionBase = Math.max(0, traditionalMarketSpent - remainingThreshold);

  // 공제율 적용: 신용카드 15%, 체크카드 30%, 전통시장 40%
  const creditDeduction = Math.floor(creditDeductionBase * 0.15);
  const debitDeduction = Math.floor(debitDeductionBase * 0.3);
  const marketDeduction = Math.floor(marketDeductionBase * 0.4);

  // 일반공제 합산 및 한도 적용
  const rawGeneralDeduction = creditDeduction + debitDeduction;
  const generalDeduction = Math.min(rawGeneralDeduction, basicLimit);

  // 전통시장/대중교통 추가공제 (최대 100만원 한도)
  const additionalDeduction = Math.min(marketDeduction, 1000000);

  // 최종 소득공제 금액
  const finalTotalDeduction = generalDeduction + additionalDeduction;

  // 한계세율 추정 (과세표준 구간에 따른 예상 환급액)
  // 대략적인 소득세율: 1,400만 이하 6%, 5,000만 이하 15%, 8,800만 이하 24%
  const marginalTaxRate = totalAnnualSalary <= 35000000 ? 0.066 : totalAnnualSalary <= 70000000 ? 0.165 : 0.264;
  const estimatedTaxRefund = Math.floor(finalTotalDeduction * marginalTaxRate);

  // 황금비율 분석 코멘트
  const isThresholdMet = totalSpent >= threshold25;
  const gapToThreshold = Math.max(0, threshold25 - totalSpent);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
            YEAR-END TAX DEDUCTION CALCULATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            연말정산 카드 소득공제 & 황금비율 계산기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            총급여의 25% 초과분에 대해 신용카드(15%)와 체크카드(30%)의 최적 사용 비율과 예상 절세 환급액을 분석합니다.
          </p>
        </div>

        {/* 3대 핵심 결과 대시보드 */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5 dark:border-blue-900/40 dark:bg-blue-950/30">
            <span className="text-xs font-semibold text-blue-700 dark:text-blue-300">
              공제 시작 문턱 (총급여 25%)
            </span>
            <div className="mt-2 text-2xl font-black text-blue-900 dark:text-blue-100 font-mono">
              ₩{threshold25.toLocaleString()}
            </div>
            <p className="mt-1 text-[11px] text-blue-600 dark:text-blue-400">
              {isThresholdMet
                ? '✅ 25% 기준 달성 완료 (공제 적용 중)'
                : `⚠️ 앞으로 ₩${gapToThreshold.toLocaleString()} 더 써야 공제 시작`}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900/40 dark:bg-emerald-950/30">
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              최종 인정 소득공제액
            </span>
            <div className="mt-2 text-2xl font-black text-emerald-900 dark:text-emerald-100 font-mono">
              ₩{finalTotalDeduction.toLocaleString()}
            </div>
            <p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">
              기본 한도: ₩{basicLimit.toLocaleString()} 중 ₩{generalDeduction.toLocaleString()} 인정
            </p>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-900/40 dark:bg-amber-950/30">
            <span className="text-xs font-semibold text-amber-700 dark:text-amber-300">
              예상 세금 절감액 (통장 환급액)
            </span>
            <div className="mt-2 text-2xl font-black text-amber-900 dark:text-amber-100 font-mono">
              약 ₩{estimatedTaxRefund.toLocaleString()}
            </div>
            <p className="mt-1 text-[11px] text-amber-600 dark:text-amber-400">
              지방소득세 10% 포함 한계세율 약 {(marginalTaxRate * 100).toFixed(1)}% 기준
            </p>
          </div>
        </div>

        {/* 사용자 지출 입력 폼 */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/30">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-4">
            <span>📊</span>
            <span>나의 총급여 및 카드별 1년 지출 예상액</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                세전 총급여액 (원)
              </label>
              <input
                type="number"
                value={totalAnnualSalary}
                onChange={(e) => setTotalAnnualSalary(Number(e.target.value))}
                step={1000000}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                신용카드 지출액 (15% 공제)
              </label>
              <input
                type="number"
                value={creditCardSpent}
                onChange={(e) => setCreditCardSpent(Number(e.target.value))}
                step={500000}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                체크카드 / 현금영수증 (30% 공제)
              </label>
              <input
                type="number"
                value={debitCardSpent}
                onChange={(e) => setDebitCardSpent(Number(e.target.value))}
                step={500000}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                전통시장 / 대중교통 (40% 공제)
              </label>
              <input
                type="number"
                value={traditionalMarketSpent}
                onChange={(e) => setTraditionalMarketSpent(Number(e.target.value))}
                step={100000}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white font-mono"
              />
            </div>
          </div>
        </div>

        {/* 꿀팁: 카드 소득공제 황금비율 공식 */}
        <div className="mt-8 rounded-2xl bg-indigo-50/80 p-5 border border-indigo-200/70 text-xs text-indigo-900 dark:bg-indigo-950/30 dark:border-indigo-900/40 dark:text-indigo-200">
          <h4 className="text-sm font-bold flex items-center gap-1.5 text-indigo-800 dark:text-indigo-300 mb-2">
            <span>💡</span>
            <span>국세청 공인 카드 황금비율 공식</span>
          </h4>
          <ol className="list-decimal pl-4 space-y-1.5 leading-relaxed">
            <li>
              <strong>1단계 (총급여 25%까지)</strong>: 어차피 총급여의 25%까지는 공제율이 0%이므로, 포인트 적립이나 할인 혜택이 많은 <strong>신용카드</strong>를 사용하는 것이 무조건 이득입니다.
            </li>
            <li>
              <strong>2단계 (25% 초과 이후)</strong>: 문턱(₩{threshold25.toLocaleString()})을 넘는 순간부터는 신용카드(15%)보다 공제율이 2배 높은 <strong>체크카드나 현금영수증(30%)</strong>으로 갈아타야 공제 한도를 가장 적은 지출로 채울 수 있습니다.
            </li>
            <li>
              <strong>3단계 (한도 초과 시)</strong>: 기본 한도(300만원)를 모두 채운 뒤에는 다시 포인트 혜택이 높은 신용카드로 복귀하는 것이 가장 현명한 소비 전략입니다.
            </li>
          </ol>
        </div>
      </div>

      <ToolGuideArticle toolId="year-end-tax" />

      <AdBanner slotId="year-end-tax-footer" />
    </div>
  );
};
