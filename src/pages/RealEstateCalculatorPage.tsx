import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';

type MainTab = 'brokerage' | 'conversion';
type DealType = 'sale' | 'jeonse' | 'wolse';
type ConversionDirection = 'jeonseToWolse' | 'wolseToJeonse';

interface BrokerageTier {
  maxAmount: number;
  ratePercent: number;
  limitAmount: number | null;
  label: string;
}

// 공인중개사법 시행규칙 별표 1 (주택 중개보수 상한요율)
const SALE_TIERS: BrokerageTier[] = [
  { maxAmount: 50_000_000, ratePercent: 0.6, limitAmount: 250_000, label: '5천만원 미만 (0.6%, 한도 25만원)' },
  { maxAmount: 200_000_000, ratePercent: 0.5, limitAmount: 800_000, label: '5천만원~2억원 미만 (0.5%, 한도 80만원)' },
  { maxAmount: 900_000_000, ratePercent: 0.4, limitAmount: null, label: '2억원~9억원 미만 (0.4%)' },
  { maxAmount: 1_200_000_000, ratePercent: 0.5, limitAmount: null, label: '9억원~12억원 미만 (0.5%)' },
  { maxAmount: 1_500_000_000, ratePercent: 0.6, limitAmount: null, label: '12억원~15억원 미만 (0.6%)' },
  { maxAmount: Infinity, ratePercent: 0.7, limitAmount: null, label: '15억원 이상 (0.7%)' },
];

const LEASE_TIERS: BrokerageTier[] = [
  { maxAmount: 50_000_000, ratePercent: 0.5, limitAmount: 200_000, label: '5천만원 미만 (0.5%, 한도 20만원)' },
  { maxAmount: 100_000_000, ratePercent: 0.4, limitAmount: 300_000, label: '5천만원~1억원 미만 (0.4%, 한도 30만원)' },
  { maxAmount: 600_000_000, ratePercent: 0.3, limitAmount: null, label: '1억원~6억원 미만 (0.3%)' },
  { maxAmount: 1_200_000_000, ratePercent: 0.4, limitAmount: null, label: '6억원~12억원 미만 (0.4%)' },
  { maxAmount: 1_500_000_000, ratePercent: 0.5, limitAmount: null, label: '12억원~15억원 미만 (0.5%)' },
  { maxAmount: Infinity, ratePercent: 0.6, limitAmount: null, label: '15억원 이상 (0.6%)' },
];

function calculateBrokerageFee(amount: number, tiers: BrokerageTier[]) {
  const tier = tiers.find((t) => amount < t.maxAmount) ?? tiers[tiers.length - 1];
  const rawFee = Math.floor(amount * (tier.ratePercent / 100));
  const isCapped = tier.limitAmount !== null && rawFee > tier.limitAmount;
  const maxFee = isCapped && tier.limitAmount !== null ? tier.limitAmount : rawFee;
  return { tier, rawFee, maxFee, isCapped };
}

export const RealEstateCalculatorPage = () => {
  const [activeTab, setActiveTab] = useState<MainTab>('brokerage');

  // 중개보수(복비) 상태 (단위: 만원 입력이 훨씬 편함 -> 내부 계산 원 변환)
  const [dealType, setDealType] = useState<DealType>('jeonse');
  const [dealAmountMan, setDealAmountMan] = useState<number>(30000); // 3억원 (30,000만원)
  const [wolseMonthlyMan, setWolseMonthlyMan] = useState<number>(80); // 월세 80만원
  const [vatType, setVatType] = useState<'none' | 'general10' | 'simple4'>('general10');

  // 전월세 전환율 상태 (만원 단위)
  const [convDir, setConvDir] = useState<ConversionDirection>('jeonseToWolse');
  const [convertDepositMan, setConvertDepositMan] = useState<number>(10000); // 전환할 보증금 1억
  const [targetMonthlyMan, setTargetMonthlyMan] = useState<number>(45); // 월세 45만원
  const [conversionRate, setConversionRate] = useState<number>(4.5); // 연 4.5%
  const [bokBaseRate, setBokBaseRate] = useState<number>(2.5); // 기준금리 참고용

  // 1. 복비 계산
  let transactionBaseWon = dealAmountMan * 10000;
  let usedWolseMultiplier = 100;

  if (dealType === 'wolse') {
    const standardConverted = dealAmountMan * 10000 + wolseMonthlyMan * 10000 * 100;
    if (standardConverted < 50_000_000) {
      usedWolseMultiplier = 70;
      transactionBaseWon = dealAmountMan * 10000 + wolseMonthlyMan * 10000 * 70;
    } else {
      transactionBaseWon = standardConverted;
    }
  }

  const tiers = dealType === 'sale' ? SALE_TIERS : LEASE_TIERS;
  const brokerageResult = calculateBrokerageFee(transactionBaseWon, tiers);
  const vatRate = vatType === 'general10' ? 0.1 : vatType === 'simple4' ? 0.04 : 0;
  const brokerageVat = Math.floor(brokerageResult.maxFee * vatRate);
  const brokerageTotal = brokerageResult.maxFee + brokerageVat;

  // 2. 전월세 전환 계산
  const statutoryCapRate = bokBaseRate + 2.0; // 주택임대차보호법 시행령: 기준금리 + 2.0%
  const convertedMonthlyWon = Math.round(
    ((convertDepositMan * 10000) * (conversionRate / 100)) / 12
  );
  const convertedDepositWon =
    conversionRate > 0
      ? Math.round(((targetMonthlyMan * 10000) * 12) / (conversionRate / 100))
      : 0;

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            REAL ESTATE BROKERAGE FEE & RENT CONVERSION
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            부동산 복비(중개보수) & 전·월세 전환율 계산기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            주택 매매·전세·월세 법정 상한 중개수수료와 주택임대차보호법 기준 전·월세 전환 금액을 계산합니다.
          </p>
        </div>

        {/* 상단 탭 */}
        <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-800" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'brokerage'}
            onClick={() => setActiveTab('brokerage')}
            className={`min-h-[44px] rounded-xl text-xs sm:text-sm font-bold transition ${
              activeTab === 'brokerage'
                ? 'bg-white text-emerald-600 shadow-sm dark:bg-slate-900 dark:text-emerald-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            🏡 중개보수 (복비) 계산기
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'conversion'}
            onClick={() => setActiveTab('conversion')}
            className={`min-h-[44px] rounded-xl text-xs sm:text-sm font-bold transition ${
              activeTab === 'conversion'
                ? 'bg-white text-emerald-600 shadow-sm dark:bg-slate-900 dark:text-emerald-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            🔄 전·월세 전환율 계산기
          </button>
        </div>

        {/* 탭 1: 부동산 복비 */}
        {activeTab === 'brokerage' && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { key: 'sale', label: '매매 / 교환' },
                  { key: 'jeonse', label: '전세 임대차' },
                  { key: 'wolse', label: '월세 / 반전세' },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setDealType(item.key)}
                  aria-pressed={dealType === item.key}
                  className={`min-h-[44px] rounded-xl text-xs sm:text-sm font-bold border transition ${
                    dealType === item.key
                      ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                      : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="deal-amount-man" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {dealType === 'sale' ? '매매가 (만원)' : dealType === 'jeonse' ? '전세 보증금 (만원)' : '월세 보증금 (만원)'}
                </label>
                <input
                  id="deal-amount-man"
                  type="number"
                  inputMode="numeric"
                  value={dealAmountMan || ''}
                  onChange={(e) => setDealAmountMan(Math.max(0, Number(e.target.value)))}
                  step={500}
                  className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base font-mono font-bold text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <span className="mt-1 block text-[11px] text-slate-400 font-mono">
                  = {(dealAmountMan * 10000).toLocaleString()}원
                </span>
              </div>

              {dealType === 'wolse' && (
                <div>
                  <label htmlFor="wolse-monthly-man" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    월 차임 (월세, 만원)
                  </label>
                  <input
                    id="wolse-monthly-man"
                    type="number"
                    inputMode="numeric"
                    value={wolseMonthlyMan || ''}
                    onChange={(e) => setWolseMonthlyMan(Math.max(0, Number(e.target.value)))}
                    step={5}
                    className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base font-mono font-bold text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                  <span className="mt-1 block text-[11px] text-slate-400 font-mono">
                    환산 적용: ×{usedWolseMultiplier} ({(transactionBaseWon / 10000).toLocaleString()}만원)
                  </span>
                </div>
              )}

              <div>
                <label htmlFor="vat-type-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  공인중개사 부가세 유형
                </label>
                <select
                  id="vat-type-select"
                  value={vatType}
                  onChange={(e) => setVatType(e.target.value as 'none' | 'general10' | 'simple4')}
                  className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  <option value="general10">일반과세자 (부가세 10% 별도)</option>
                  <option value="simple4">간이과세자 (부가세 4% 수준)</option>
                  <option value="none">부가세 미포함 (면제/순수 보수만)</option>
                </select>
              </div>
            </div>

            {/* 복비 결과 대시보드 */}
            <div className="rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-700 p-5 sm:p-7 text-white shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/20 pb-4">
                <div>
                  <span className="text-xs text-emerald-100 font-medium">
                    법정 상한 기준 최대 중개보수 (부가세 포함)
                  </span>
                  <div className="mt-1 text-3xl sm:text-4xl font-black font-mono">
                    {brokerageTotal.toLocaleString()}원
                  </div>
                  <p className="mt-1 text-xs text-emerald-100/90">
                    적용 구간: {brokerageResult.tier.label}
                  </p>
                </div>

                {brokerageResult.isCapped && (
                  <span className="self-start sm:self-center rounded-full bg-amber-400 px-3 py-1 text-xs font-extrabold text-slate-950">
                    한도액 상한 적용됨
                  </span>
                )}
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl bg-white/10 p-3">
                  <span className="text-emerald-100">거래 기준가액</span>
                  <div className="mt-0.5 font-mono font-bold text-sm">
                    {transactionBaseWon.toLocaleString()}원
                  </div>
                </div>
                <div className="rounded-xl bg-white/10 p-3">
                  <span className="text-emerald-100">최대 중개보수 ({brokerageResult.tier.ratePercent}%)</span>
                  <div className="mt-0.5 font-mono font-bold text-sm">
                    {brokerageResult.maxFee.toLocaleString()}원
                  </div>
                </div>
                <div className="rounded-xl bg-white/10 p-3">
                  <span className="text-emerald-100">부가세 ({Math.round(vatRate * 100)}%)</span>
                  <div className="mt-0.5 font-mono font-bold text-sm">
                    {brokerageVat.toLocaleString()}원
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 탭 2: 전월세 전환율 */}
        {activeTab === 'conversion' && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setConvDir('jeonseToWolse')}
                aria-pressed={convDir === 'jeonseToWolse'}
                className={`min-h-[44px] rounded-xl text-xs font-bold border transition ${
                  convDir === 'jeonseToWolse'
                    ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                보증금(전세) → 월세 전환
              </button>
              <button
                type="button"
                onClick={() => setConvDir('wolseToJeonse')}
                aria-pressed={convDir === 'wolseToJeonse'}
                className={`min-h-[44px] rounded-xl text-xs font-bold border transition ${
                  convDir === 'wolseToJeonse'
                    ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                월세 → 전세 보증금 역산
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {convDir === 'jeonseToWolse' ? (
                <div>
                  <label htmlFor="conv-deposit" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    월세로 바꿀 보증금 차액 (만원)
                  </label>
                  <input
                    id="conv-deposit"
                    type="number"
                    inputMode="numeric"
                    value={convertDepositMan || ''}
                    onChange={(e) => setConvertDepositMan(Math.max(0, Number(e.target.value)))}
                    step={500}
                    className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              ) : (
                <div>
                  <label htmlFor="conv-monthly" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    보증금으로 바꿀 월세 (만원)
                  </label>
                  <input
                    id="conv-monthly"
                    type="number"
                    inputMode="numeric"
                    value={targetMonthlyMan || ''}
                    onChange={(e) => setTargetMonthlyMan(Math.max(0, Number(e.target.value)))}
                    step={5}
                    className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              )}

              <div>
                <label htmlFor="conv-rate" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  적용 전월세 전환율 (연 %)
                </label>
                <input
                  id="conv-rate"
                  type="number"
                  inputMode="decimal"
                  value={conversionRate}
                  onChange={(e) => setConversionRate(Math.max(0.1, Number(e.target.value)))}
                  step={0.1}
                  className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label htmlFor="bok-rate" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  한국은행 기준금리 참고 (%)
                </label>
                <input
                  id="bok-rate"
                  type="number"
                  inputMode="decimal"
                  value={bokBaseRate}
                  onChange={(e) => setBokBaseRate(Math.max(0, Number(e.target.value)))}
                  step={0.25}
                  className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 p-5 sm:p-7 text-white shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-emerald-300 font-medium">
                    {convDir === 'jeonseToWolse' ? '적정 전환 월세액' : '전세 보증금 환산 가치'}
                  </span>
                  <div className="mt-1 text-3xl sm:text-4xl font-black font-mono">
                    {convDir === 'jeonseToWolse'
                      ? `월 ${convertedMonthlyWon.toLocaleString()}원`
                      : `${(convertedDepositWon / 10000).toLocaleString()}만원`}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-300">
                    법정 전환율 상한 참고(기준금리 {bokBaseRate}% + 2.0%):{' '}
                    <strong className="text-amber-300">연 {statutoryCapRate.toFixed(2)}%</strong>
                  </p>
                </div>

                {conversionRate > statutoryCapRate && (
                  <div className="rounded-xl bg-rose-500/20 border border-rose-400/40 px-4 py-2.5 text-xs text-rose-200 max-w-xs">
                    ⚠️ 입력한 전환율({conversionRate}%)이 법정 전환율 상한({statutoryCapRate.toFixed(2)}%)을 초과했습니다. (임대차 존속 중 증액·전환 시 상한 제한)
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <article className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-800/30 dark:text-slate-300 leading-relaxed space-y-1.5">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            📌 부동산 중개보수 안내
          </h2>
          <p>
            • 본 계산기는 주택(아파트·빌라·단독주택 등)의 법정 상한요율 기준입니다. 실제 복비는 법정 상한 요율 이내에서 공인중개사와 협의하여 결정합니다.
          </p>
          <p>
            • 월세 거래가액은 <strong>보증금 + (월세 × 100)</strong>으로 산정하며, 계산된 합계가 5천만원 미만일 경우 <strong>보증금 + (월세 × 70)</strong>으로 재산정합니다.
          </p>
        </article>
      </div>

      <AdBanner slotId="real-estate-footer" />
    </div>
  );
};
