import { useState, useEffect, useCallback, useMemo } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

interface CurrencyMeta {
  code: string;
  name: string;
  flag: string;
  unitLabel: string;
  perUnitBase: 1 | 100; // JPY, VND는 100단위 기준 시세 표기가 익숙함
  quickPrices: number[];
}

interface ExchangeRatePayload {
  base: string;
  rates: Record<string, number>;
  updatedAtUtc?: string;
  fetchedAtIso?: string;
  source?: string;
}

const CURRENCIES: CurrencyMeta[] = [
  { code: 'JPY', name: '일본 엔', flag: '🇯🇵', unitLabel: '엔', perUnitBase: 100, quickPrices: [100, 500, 1000, 3000, 5000, 10000] },
  { code: 'USD', name: '미국 달러', flag: '🇺🇸', unitLabel: '달러', perUnitBase: 1, quickPrices: [1, 5, 10, 20, 50, 100] },
  { code: 'EUR', name: '유럽 유로', flag: '🇪🇺', unitLabel: '유로', perUnitBase: 1, quickPrices: [1, 5, 10, 20, 50, 100] },
  { code: 'VND', name: '베트남 동', flag: '🇻🇳', unitLabel: '동', perUnitBase: 100, quickPrices: [10000, 50000, 100000, 300000, 500000, 1000000] },
  { code: 'TWD', name: '대만 달러', flag: '🇹🇼', unitLabel: '대만달러', perUnitBase: 1, quickPrices: [50, 100, 300, 500, 1000, 2000] },
  { code: 'THB', name: '태국 바트', flag: '🇹🇭', unitLabel: '바트', perUnitBase: 1, quickPrices: [50, 100, 300, 500, 1000, 3000] },
  { code: 'CNY', name: '중국 위안', flag: '🇨🇳', unitLabel: '위안', perUnitBase: 1, quickPrices: [10, 50, 100, 200, 500, 1000] },
  { code: 'PHP', name: '필리핀 페소', flag: '🇵🇭', unitLabel: '페소', perUnitBase: 1, quickPrices: [100, 300, 500, 1000, 3000, 5000] },
  { code: 'SGD', name: '싱가포르 달러', flag: '🇸🇬', unitLabel: 'SGD', perUnitBase: 1, quickPrices: [5, 10, 20, 50, 100, 300] },
  { code: 'HKD', name: '홍콩 달러', flag: '🇭🇰', unitLabel: 'HKD', perUnitBase: 1, quickPrices: [10, 50, 100, 300, 500, 1000] },
  { code: 'GBP', name: '영국 파운드', flag: '🇬🇧', unitLabel: '파운드', perUnitBase: 1, quickPrices: [5, 10, 20, 50, 100, 200] },
  { code: 'AUD', name: '호주 달러', flag: '🇦🇺', unitLabel: 'AUD', perUnitBase: 1, quickPrices: [5, 10, 20, 50, 100, 300] },
  { code: 'CAD', name: '캐나다 달러', flag: '🇨🇦', unitLabel: 'CAD', perUnitBase: 1, quickPrices: [5, 10, 20, 50, 100, 300] },
  { code: 'MYR', name: '말레이시아 링깃', flag: '🇲🇾', unitLabel: '링깃', perUnitBase: 1, quickPrices: [10, 30, 50, 100, 200, 500] },
];

// 오프라인 및 초기 렌더링 폴백용 기준 환율 (1 KRW 기준 비율)
const FALLBACK_RATES: Record<string, number> = {
  KRW: 1,
  JPY: 0.108,
  USD: 0.00071,
  EUR: 0.00067,
  VND: 18.0,
  TWD: 0.023,
  THB: 0.0245,
  CNY: 0.00515,
  PHP: 0.0415,
  SGD: 0.00095,
  HKD: 0.00552,
  GBP: 0.00056,
  AUD: 0.00109,
  CAD: 0.00099,
  MYR: 0.00315,
};

type ActiveTab = 'converter' | 'trip';

async function fetchExchangeRatesApi(signal?: AbortSignal): Promise<{
  rates: Record<string, number>;
  updatedLabel: string;
}> {
  const res = await fetch('/api/exchange-rates', { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const data = (await res.json()) as ExchangeRatePayload;
  if (!data.rates || typeof data.rates.USD !== 'number') {
    throw new Error('Invalid rates structure');
  }

  const dateSource = data.fetchedAtIso || data.updatedAtUtc;
  let updatedLabel = '오늘 갱신됨';
  if (dateSource) {
    const parsed = new Date(dateSource);
    updatedLabel = Number.isNaN(parsed.getTime())
      ? String(dateSource)
      : parsed.toLocaleString('ko-KR', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  return { rates: data.rates, updatedLabel };
}

export const ExchangeRateCalculatorPage = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('converter');
  const [selectedCode, setSelectedCode] = useState<string>('JPY');
  const [feePercent, setFeePercent] = useState<number>(0); // 0: 트래블카드/기준율, 1.25: 일반 해외카드, 1.75: 은행 현찰

  // API 통신 상태 (로더 & 에러 & 폴백)
  const [rates, setRates] = useState<Record<string, number>>(FALLBACK_RATES);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLiveSource, setIsLiveSource] = useState<boolean>(false);
  const [lastUpdatedLabel, setLastUpdatedLabel] = useState<string>('확인 중...');

  // 양방향 계산 단일 상태 (파생 값으로 원화/외화 동기화)
  const [inputSource, setInputSource] = useState<'krw' | 'foreign'>('krw');
  const [rawAmount, setRawAmount] = useState<string>('100000');

  // 여행 경비 예산 상태 (현지 통화 기준)
  const [tripDays, setTripDays] = useState<number>(4);
  const [travelers, setTravelers] = useState<number>(2);
  const [lodgingCost, setLodgingCost] = useState<number>(40000);
  const [foodCost, setFoodCost] = useState<number>(30000);
  const [transportCost, setTransportCost] = useState<number>(10000);
  const [shoppingCost, setShoppingCost] = useState<number>(20000);

  const selectedCurrency = useMemo(
    () => CURRENCIES.find((c) => c.code === selectedCode) ?? CURRENCIES[0],
    [selectedCode]
  );

  // 1 외화당 원화 가격 (수수료 포함)
  const getKrwPerOneForeign = useCallback(
    (code: string, rateMap: Record<string, number>, fee: number) => {
      const rateFromKrw = rateMap[code] || FALLBACK_RATES[code] || 1;
      return (1 / rateFromKrw) * (1 + fee / 100);
    },
    []
  );

  // 실시간 환율 API 호출 (Cloudflare Workers + KV)
  useEffect(() => {
    const controller = new AbortController();
    fetchExchangeRatesApi(controller.signal)
      .then((result) => {
        setRates(result.rates);
        setIsLiveSource(true);
        setLastUpdatedLabel(result.updatedLabel);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setIsLiveSource(false);
        setLastUpdatedLabel('참고 기준 환율 (오프라인)');
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const handleManualRefresh = async () => {
    setIsLoading(true);
    try {
      const result = await fetchExchangeRatesApi();
      setRates(result.rates);
      setIsLiveSource(true);
      setLastUpdatedLabel(result.updatedLabel);
    } catch {
      setIsLiveSource(false);
      setLastUpdatedLabel('참고 기준 환율 (오프라인)');
    } finally {
      setIsLoading(false);
    }
  };

  const krwPerOne = getKrwPerOneForeign(selectedCode, rates, feePercent);
  const displayUnitKrw = krwPerOne * selectedCurrency.perUnitBase;

  const { krwInput, foreignInput } = useMemo(() => {
    if (rawAmount === '') return { krwInput: '', foreignInput: '' };
    const num = Number(rawAmount);
    if (Number.isNaN(num)) return { krwInput: '', foreignInput: '' };

    const decimals = selectedCode === 'JPY' || selectedCode === 'VND' ? 0 : 2;
    if (inputSource === 'krw') {
      return {
        krwInput: rawAmount,
        foreignInput: (num / krwPerOne).toFixed(decimals),
      };
    }
    return {
      krwInput: String(Math.round(num * krwPerOne)),
      foreignInput: rawAmount,
    };
  }, [rawAmount, inputSource, krwPerOne, selectedCode]);

  const handleKrwChange = (val: string) => {
    setInputSource('krw');
    setRawAmount(val);
  };

  const handleForeignChange = (val: string) => {
    setInputSource('foreign');
    setRawAmount(val);
  };

  // 여행 경비 합계 계산
  const totalTripForeign = lodgingCost + foodCost + transportCost + shoppingCost;
  const totalTripKrw = Math.round(totalTripForeign * krwPerOne);
  const perPersonKrw = travelers > 0 ? Math.round(totalTripKrw / travelers) : totalTripKrw;
  const perDayPersonKrw =
    tripDays > 0 && travelers > 0 ? Math.round(totalTripKrw / (tripDays * travelers)) : totalTripKrw;

  // 주요 비교 통화 리스트
  const boardCodes = ['USD', 'JPY', 'EUR', 'CNY', 'VND', 'TWD', 'THB'];

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {/* 상단 타이틀 및 서버 동기화 상태 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              LIVE EXCHANGE RATE & TRAVEL BUDGET
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              실시간 환율 & 해외여행 경비 계산기
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              엔화·달러·유로·베트남 동 등 전 세계 주요 통화 환산 및 트래블카드·현찰 수수료 비교, N일 여행 경비를 계산합니다.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-center">
            {isLoading ? (
              <span
                className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                role="status"
              >
                <span className="h-3 w-3 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
                <span>환율 불러오는 중...</span>
              </span>
            ) : (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold border ${
                  isLiveSource
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-300'
                    : 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-950/50 dark:border-amber-800 dark:text-amber-300'
                }`}
              >
                <span>{isLiveSource ? '🟢' : '🟡'}</span>
                <span>{lastUpdatedLabel}</span>
              </span>
            )}

            <button
              type="button"
              onClick={handleManualRefresh}
              disabled={isLoading}
              aria-label="환율 새로고침"
              className="min-h-[34px] rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              🔄
            </button>
          </div>
        </div>

        {/* 상단 탭 */}
        <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-800" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'converter'}
            onClick={() => setActiveTab('converter')}
            className={`min-h-[44px] rounded-xl text-xs sm:text-sm font-bold transition ${
              activeTab === 'converter'
                ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-900 dark:text-blue-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            💱 실시간 환율 계산기
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'trip'}
            onClick={() => setActiveTab('trip')}
            className={`min-h-[44px] rounded-xl text-xs sm:text-sm font-bold transition ${
              activeTab === 'trip'
                ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-900 dark:text-blue-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            ✈️ 해외여행 N일 경비 계산기
          </button>
        </div>

        {/* 공통: 통화 선택 & 환전 수수료 우대 옵션 */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="currency-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              대상 국가 / 통화 선택
            </label>
            <select
              id="currency-select"
              value={selectedCode}
              onChange={(e) => setSelectedCode(e.target.value)}
              className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base sm:text-sm font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.name} ({c.code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="fee-mode-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              결제 수단 / 환전 수수료 기준
            </label>
            <select
              id="fee-mode-select"
              value={feePercent}
              onChange={(e) => setFeePercent(Number(e.target.value))}
              className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-base sm:text-sm font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value={0}>매매기준율 / 트래블카드 (수수료 0%)</option>
              <option value={1.25}>일반 해외결제 신용카드 (약 +1.25%)</option>
              <option value={1.75}>은행 현찰 살 때 기준 (약 +1.75%)</option>
            </select>
          </div>
        </div>

        {/* 현재 환율 하이라이트 배지 (로딩 중 스켈레톤 대응) */}
        <div className="mt-4 rounded-2xl bg-blue-50/80 border border-blue-200/70 px-4 py-3 flex flex-wrap items-center justify-between gap-2 dark:bg-blue-950/30 dark:border-blue-900/50">
          <div className="text-xs sm:text-sm font-bold text-blue-900 dark:text-blue-200">
            {selectedCurrency.flag} {selectedCurrency.perUnitBase} {selectedCode} ={' '}
            {isLoading ? (
              <span className="inline-block h-4 w-20 animate-pulse rounded bg-blue-200 align-middle dark:bg-blue-800" />
            ) : (
              <span className="font-mono text-base sm:text-lg text-blue-700 dark:text-blue-300">
                {displayUnitKrw.toLocaleString('ko-KR', { maximumFractionDigits: 2 })}원
              </span>
            )}
          </div>
          <span className="text-[11px] text-blue-600 dark:text-blue-400">
            {feePercent === 0 ? '기준율 적용' : `수수료 +${feePercent}% 반영`}
          </span>
        </div>

        {/* 탭 1: 실시간 환율 양방향 계산기 */}
        {activeTab === 'converter' && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* 대한민국 원 입력 */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-700 dark:bg-slate-800/40">
                <label htmlFor="krw-input" className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-2">
                  🇰🇷 대한민국 원 (KRW)
                </label>
                <div className="relative">
                  <input
                    id="krw-input"
                    type="number"
                    inputMode="decimal"
                    value={krwInput}
                    onChange={(e) => handleKrwChange(e.target.value)}
                    className="w-full min-h-[50px] rounded-xl border border-slate-300 bg-white px-4 pr-12 text-lg font-black font-mono text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                    원
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {[10000, 50000, 100000, 500000, 1000000].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => handleKrwChange(String(amt))}
                      className="rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {(amt / 10000).toLocaleString()}만원
                    </button>
                  ))}
                </div>
              </div>

              {/* 외화 입력 */}
              <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-4 sm:p-5 dark:border-blue-900/50 dark:bg-blue-950/20">
                <label htmlFor="foreign-input" className="block text-xs font-bold text-blue-900 dark:text-blue-200 mb-2">
                  {selectedCurrency.flag} {selectedCurrency.name} ({selectedCode})
                </label>
                <div className="relative">
                  <input
                    id="foreign-input"
                    type="number"
                    inputMode="decimal"
                    value={foreignInput}
                    onChange={(e) => handleForeignChange(e.target.value)}
                    className="w-full min-h-[50px] rounded-xl border border-blue-300 bg-white px-4 pr-16 text-lg font-black font-mono text-slate-900 focus:border-blue-500 focus:outline-none dark:border-blue-800 dark:bg-slate-900 dark:text-white"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-blue-500">
                    {selectedCode}
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {selectedCurrency.quickPrices.slice(0, 5).map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => handleForeignChange(String(amt))}
                      className="rounded-lg bg-white border border-blue-200 px-2.5 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-50 dark:border-blue-800 dark:bg-slate-800 dark:text-blue-300"
                    >
                      {amt.toLocaleString()} {selectedCode}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 현지 가격표 치트시트 */}
            <section className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-800/30">
              <h2 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-3">
                🏷️ {selectedCurrency.flag} 현지 가격표 빠른 환산표 ({selectedCurrency.name} → 원화)
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                {selectedCurrency.quickPrices.map((price) => (
                  <button
                    key={price}
                    type="button"
                    onClick={() => handleForeignChange(String(price))}
                    className="rounded-xl border border-slate-200 bg-white p-2.5 text-left hover:border-blue-400 transition dark:border-slate-700 dark:bg-slate-900"
                  >
                    <div className="text-xs font-bold text-slate-500 font-mono">
                      {price.toLocaleString()} {selectedCode}
                    </div>
                    <div className="mt-0.5 text-sm font-extrabold text-slate-900 dark:text-white font-mono">
                      {Math.round(price * krwPerOne).toLocaleString()}원
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* 탭 2: 해외여행 N일 경비 계산기 */}
        {activeTab === 'trip' && (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label htmlFor="trip-days" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  여행 일수 (일)
                </label>
                <input
                  id="trip-days"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  value={tripDays}
                  onChange={(e) => setTripDays(Math.max(1, Number(e.target.value)))}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm font-mono text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label htmlFor="trip-travelers" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  동행 인원 (명)
                </label>
                <input
                  id="trip-travelers"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  value={travelers}
                  onChange={(e) => setTravelers(Math.max(1, Number(e.target.value)))}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm font-mono text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="col-span-2 flex items-end">
                <p className="text-xs text-slate-500 bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3 w-full">
                  💡 아래 항목에 <strong>{selectedCurrency.name} ({selectedCode})</strong> 금액을 입력하면 원화 총액과 1인당 경비를 자동 환산합니다.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label htmlFor="cost-lodging" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  🏨 숙박비 ({selectedCode})
                </label>
                <input
                  id="cost-lodging"
                  type="number"
                  inputMode="numeric"
                  value={lodgingCost || ''}
                  onChange={(e) => setLodgingCost(Math.max(0, Number(e.target.value)))}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm font-mono text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label htmlFor="cost-food" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  🍜 식비 / 카페 ({selectedCode})
                </label>
                <input
                  id="cost-food"
                  type="number"
                  inputMode="numeric"
                  value={foodCost || ''}
                  onChange={(e) => setFoodCost(Math.max(0, Number(e.target.value)))}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm font-mono text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label htmlFor="cost-transport" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  🚆 교통 / 패스 ({selectedCode})
                </label>
                <input
                  id="cost-transport"
                  type="number"
                  inputMode="numeric"
                  value={transportCost || ''}
                  onChange={(e) => setTransportCost(Math.max(0, Number(e.target.value)))}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm font-mono text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label htmlFor="cost-shopping" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  🛍️ 쇼핑 / 관광 ({selectedCode})
                </label>
                <input
                  id="cost-shopping"
                  type="number"
                  inputMode="numeric"
                  value={shoppingCost || ''}
                  onChange={(e) => setShoppingCost(Math.max(0, Number(e.target.value)))}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm font-mono text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>

            {/* 여행 경비 요약 카드 */}
            <div className="rounded-3xl bg-gradient-to-br from-blue-700 to-indigo-800 p-5 sm:p-7 text-white shadow-lg">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <span className="text-xs text-blue-200">총 여행 예상 경비 ({totalTripForeign.toLocaleString()} {selectedCode})</span>
                  <div className="mt-1 text-2xl sm:text-3xl font-black font-mono">
                    {totalTripKrw.toLocaleString()}원
                  </div>
                </div>
                <div className="sm:border-l border-white/20 sm:pl-5">
                  <span className="text-xs text-blue-200">1인당 총 부담액 ({travelers}명 N빵)</span>
                  <div className="mt-1 text-2xl font-black font-mono text-amber-300">
                    {perPersonKrw.toLocaleString()}원
                  </div>
                </div>
                <div className="sm:border-l border-white/20 sm:pl-5">
                  <span className="text-xs text-blue-200">1인 · 1일 평균 경비 ({tripDays}일)</span>
                  <div className="mt-1 text-2xl font-black font-mono text-emerald-300">
                    {perDayPersonKrw.toLocaleString()}원
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 주요 7개국 실시간 시세판 */}
        <section className="mt-8">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
            🌍 주요 여행 통화 시세 한눈에 보기 (클릭 시 선택)
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {boardCodes.map((code) => {
              const meta = CURRENCIES.find((c) => c.code === code);
              if (!meta) return null;
              const unitVal = getKrwPerOneForeign(code, rates, feePercent) * meta.perUnitBase;
              const active = selectedCode === code;

              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setSelectedCode(code)}
                  className={`rounded-xl border p-3 text-left transition ${
                    active
                      ? 'border-blue-500 bg-blue-50/70 dark:bg-blue-950/40'
                      : 'border-slate-200 bg-white hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
                    <span>{meta.flag} {code}</span>
                    {meta.perUnitBase === 100 && <span className="text-[10px] text-slate-400">100당</span>}
                  </div>
                  <div className="mt-1 text-sm font-black font-mono text-slate-900 dark:text-white">
                    {isLoading ? (
                      <span className="inline-block h-4 w-14 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
                    ) : (
                      `${unitVal.toLocaleString('ko-KR', { maximumFractionDigits: 1 })}원`
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Open ER API 필수 출처 표기 */}
        <footer className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
          <span>본 환율 정보는 참고용이며, 실제 결제/환전 시 금융사별 우대율 및 시차에 따라 차이가 발생할 수 있습니다.</span>
          <a
            href="https://www.exchangerate-api.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-slate-600 dark:hover:text-slate-300"
          >
            Rates By Exchange Rate API
          </a>
        </footer>
      </div>

      <ToolGuideArticle toolId="exchange-rate" />

      <AdBanner slotId="exchange-rate-footer" />
    </div>
  );
};
