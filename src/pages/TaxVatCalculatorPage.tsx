import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';

type MainTab = 'withholding' | 'vat';
type WithholdingRateType = '3.3' | '8.8';
type DirectionType = 'forward' | 'reverse';

export const TaxVatCalculatorPage = () => {
  const [activeTab, setActiveTab] = useState<MainTab>('withholding');

  // 원천징수 상태
  const [rateType, setRateType] = useState<WithholdingRateType>('3.3');
  const [withholdingDir, setWithholdingDir] = useState<DirectionType>('forward');
  const [withholdingInput, setWithholdingInput] = useState<number>(1000000);

  // 부가세 상태
  const [vatDir, setVatDir] = useState<DirectionType>('forward');
  const [vatInput, setVatInput] = useState<number>(1000000);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (key: string, value: number) => {
    navigator.clipboard.writeText(String(value));
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
  };

  // 1. 원천징수 계산
  const rateRatio = rateType === '3.3' ? 0.033 : 0.088;
  const incomeTaxRatio = rateType === '3.3' ? 0.03 : 0.08;

  const grossAmount =
    withholdingDir === 'forward'
      ? withholdingInput
      : Math.round(withholdingInput / (1 - rateRatio));

  const incomeTax = Math.floor(grossAmount * incomeTaxRatio);
  const localIncomeTax = Math.floor(incomeTax * 0.1);
  const totalTax = incomeTax + localIncomeTax;
  const netAmount =
    withholdingDir === 'forward' ? Math.max(0, grossAmount - totalTax) : withholdingInput;

  // 2. 부가세 계산 (10%)
  const supplyPrice = vatDir === 'forward' ? vatInput : Math.round(vatInput / 1.1);
  const vatAmount = vatDir === 'forward' ? Math.floor(supplyPrice * 0.1) : vatInput - supplyPrice;
  const totalVatIncluded = vatDir === 'forward' ? supplyPrice + vatAmount : vatInput;

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            FREELANCER 3.3% & VAT 10% CALCULATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            프리랜서 3.3% 원천징수 & 부가세 계산기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            프리랜서·외주 계약금 실수령액 역산(3.3% / 8.8%) 및 세금계산서 부가세(10%) 공급가액 분리를 즉시 계산합니다.
          </p>
        </div>

        {/* 상단 모드 탭 */}
        <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-800" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'withholding'}
            onClick={() => setActiveTab('withholding')}
            className={`min-h-[44px] rounded-xl text-xs sm:text-sm font-bold transition ${
              activeTab === 'withholding'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            💼 프리랜서 3.3% / 8.8%
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'vat'}
            onClick={() => setActiveTab('vat')}
            className={`min-h-[44px] rounded-xl text-xs sm:text-sm font-bold transition ${
              activeTab === 'vat'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            🧾 부가가치세 (VAT 10%)
          </button>
        </div>

        <div aria-live="polite" className="sr-only">
          {copiedKey ? '금액이 클립보드에 복사되었습니다.' : ''}
        </div>

        {/* 탭 1: 프리랜서 원천징수 */}
        {activeTab === 'withholding' && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  원천징수 세율
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRateType('3.3')}
                    aria-pressed={rateType === '3.3'}
                    className={`min-h-[44px] rounded-xl text-xs font-bold border transition ${
                      rateType === '3.3'
                        ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    사업소득 3.3%
                  </button>
                  <button
                    type="button"
                    onClick={() => setRateType('8.8')}
                    aria-pressed={rateType === '8.8'}
                    className={`min-h-[44px] rounded-xl text-xs font-bold border transition ${
                      rateType === '8.8'
                        ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    기타소득 8.8%
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  계산 방향
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setWithholdingDir('forward')}
                    aria-pressed={withholdingDir === 'forward'}
                    className={`min-h-[44px] rounded-xl text-xs font-bold border transition ${
                      withholdingDir === 'forward'
                        ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    세전 → 실수령액
                  </button>
                  <button
                    type="button"
                    onClick={() => setWithholdingDir('reverse')}
                    aria-pressed={withholdingDir === 'reverse'}
                    className={`min-h-[44px] rounded-xl text-xs font-bold border transition ${
                      withholdingDir === 'reverse'
                        ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    실수령 → 세전 역산
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="withholding-amount" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {withholdingDir === 'forward' ? '계약 금액 (세전, 원)' : '받고 싶은 희망 실수령액 (세후, 원)'}
              </label>
              <input
                id="withholding-amount"
                type="number"
                inputMode="numeric"
                value={withholdingInput || ''}
                onChange={(e) => setWithholdingInput(Math.max(0, Number(e.target.value)))}
                step={10000}
                className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base font-mono font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[100000, 500000, 1000000, 3000000, 5000000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setWithholdingInput(preset)}
                    className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {(preset / 10000).toLocaleString()}만원
                  </button>
                ))}
              </div>
            </div>

            {/* 결과 카드 */}
            <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 p-5 sm:p-6 text-white shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/20 pb-4">
                <div>
                  <span className="text-xs text-indigo-100">
                    {withholdingDir === 'forward' ? '예상 세후 실수령액' : '청구해야 할 계약 금액 (세전)'}
                  </span>
                  <div className="mt-1 text-3xl sm:text-4xl font-black font-mono">
                    {(withholdingDir === 'forward' ? netAmount : grossAmount).toLocaleString()}원
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('wh-main', withholdingDir === 'forward' ? netAmount : grossAmount)
                  }
                  className="self-start sm:self-center rounded-xl bg-white/20 hover:bg-white/30 px-4 py-2 text-xs font-bold backdrop-blur-sm transition"
                >
                  {copiedKey === 'wh-main' ? '✅ 복사됨' : '📋 금액 복사'}
                </button>
              </div>

              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <span className="text-indigo-200">세전 계약금</span>
                  <div className="mt-0.5 font-mono font-bold text-sm">{grossAmount.toLocaleString()}원</div>
                </div>
                <div>
                  <span className="text-indigo-200">소득세 ({rateType === '3.3' ? '3.0%' : '8.0%'})</span>
                  <div className="mt-0.5 font-mono font-bold text-sm text-rose-200">-{incomeTax.toLocaleString()}원</div>
                </div>
                <div>
                  <span className="text-indigo-200">지방소득세 ({rateType === '3.3' ? '0.3%' : '0.8%'})</span>
                  <div className="mt-0.5 font-mono font-bold text-sm text-rose-200">-{localIncomeTax.toLocaleString()}원</div>
                </div>
                <div>
                  <span className="text-indigo-200">총 원천징수세액</span>
                  <div className="mt-0.5 font-mono font-bold text-sm text-amber-200">-{totalTax.toLocaleString()}원</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 탭 2: 부가가치세 (VAT 10%) */}
        {activeTab === 'vat' && (
          <div className="mt-6 space-y-6">
            <div>
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                계산 기준 선택
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setVatDir('forward')}
                  aria-pressed={vatDir === 'forward'}
                  className={`min-h-[44px] rounded-xl text-xs font-bold border transition ${
                    vatDir === 'forward'
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                      : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  공급가액 기준 (VAT 10% 별도)
                </button>
                <button
                  type="button"
                  onClick={() => setVatDir('reverse')}
                  aria-pressed={vatDir === 'reverse'}
                  className={`min-h-[44px] rounded-xl text-xs font-bold border transition ${
                    vatDir === 'reverse'
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                      : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  합계금액 기준 (VAT 포함가 역산)
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="vat-amount" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {vatDir === 'forward' ? '공급가액 (VAT 제외 금액, 원)' : '합계금액 (VAT 포함 총액, 원)'}
              </label>
              <input
                id="vat-amount"
                type="number"
                inputMode="numeric"
                value={vatInput || ''}
                onChange={(e) => setVatInput(Math.max(0, Number(e.target.value)))}
                step={10000}
                className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base font-mono font-bold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">공급가액</span>
                  <button
                    type="button"
                    onClick={() => handleCopy('vat-supply', supplyPrice)}
                    className="text-[11px] font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    {copiedKey === 'vat-supply' ? '복사됨' : '복사'}
                  </button>
                </div>
                <div className="mt-2 text-2xl font-black text-slate-900 dark:text-white font-mono">
                  {supplyPrice.toLocaleString()}원
                </div>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/50 dark:bg-amber-950/30">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-amber-700 dark:text-amber-300">부가세 (10%)</span>
                  <button
                    type="button"
                    onClick={() => handleCopy('vat-tax', vatAmount)}
                    className="text-[11px] font-bold text-amber-700 hover:underline dark:text-amber-300"
                  >
                    {copiedKey === 'vat-tax' ? '복사됨' : '복사'}
                  </button>
                </div>
                <div className="mt-2 text-2xl font-black text-amber-900 dark:text-amber-100 font-mono">
                  {vatAmount.toLocaleString()}원
                </div>
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">합계금액 (총액)</span>
                  <button
                    type="button"
                    onClick={() => handleCopy('vat-total', totalVatIncluded)}
                    className="text-[11px] font-bold text-emerald-700 hover:underline dark:text-emerald-300"
                  >
                    {copiedKey === 'vat-total' ? '복사됨' : '복사'}
                  </button>
                </div>
                <div className="mt-2 text-2xl font-black text-emerald-900 dark:text-emerald-100 font-mono">
                  {totalVatIncluded.toLocaleString()}원
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 세법 안내 설명 */}
        <article className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-800/30 dark:text-slate-300 leading-relaxed space-y-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            💡 3.3% 사업소득 vs 8.8% 기타소득 차이점
          </h2>
          <p>
            • <strong>3.3% 사업소득</strong>: 프리랜서, 강사, 외주 개발·디자인 등 계속적·반복적으로 용역을 제공하고 대가를 받을 때 적용됩니다. (소득세 3% + 지방소득세 0.3%)
          </p>
          <p>
            • <strong>8.8% 기타소득</strong>: 일회성 원고료, 단발성 강연료, 공모전 상금 등에 적용됩니다. (총지급액의 60%를 필요경비로 공제한 뒤 나머지 40%에 22% 세율을 적용하여 실질 세율 8.8%)
          </p>
        </article>
      </div>

      <AdBanner slotId="tax-vat-footer" />
    </div>
  );
};
