import { useState, useEffect, useRef, useMemo } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import {
  CAFFEINE_DRINKS,
  DRINK_CATEGORIES,
  type CaffeineDrink,
} from '../data/caffeineDrinks';

type TargetGroup = 'adult' | 'pregnant' | 'youth';

interface DrinkRow {
  id: number;
  drinkId: string;
  customMg: number;
  servings: number;
  extraShots: number;
}

const DEFAULT_ROW_DRINKS = [
  'starbucks-americano-tall',
  'maxim-mocha-gold',
  'kanu-mini',
  'monster-energy',
  'mega-americano',
];

interface DrinkSearchSelectProps {
  value: string;
  onChange: (drinkId: string) => void;
  rowLabel: string;
}

const DrinkSearchSelect = ({ value, onChange, rowLabel }: DrinkSearchSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedDrink = useMemo(
    () => CAFFEINE_DRINKS.find((d) => d.id === value) ?? CAFFEINE_DRINKS[0],
    [value]
  );

  // 외부 클릭 및 Escape 닫기
  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // 열릴 때 검색창 포커스
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 0);
    }
  }, [isOpen]);

  const groupedResults = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/\s+/g, '');
    return DRINK_CATEGORIES.map((cat) => {
      const items = CAFFEINE_DRINKS.filter((drink) => {
        if (drink.category !== cat.key) return false;
        if (!q) return true;
        const haystack = [drink.name, drink.categoryLabel, ...drink.aliases]
          .join(' ')
          .toLowerCase()
          .replace(/\s+/g, '');
        return haystack.includes(q);
      });
      return { ...cat, items };
    }).filter((group) => group.items.length > 0);
  }, [query]);

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`${rowLabel} 음료 선택: ${selectedDrink.name}`}
        className="w-full min-h-[44px] flex items-center justify-between gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-left text-sm text-slate-900 hover:border-amber-400 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white transition"
      >
        <div className="min-w-0 flex-1">
          <div className="truncate font-semibold text-xs sm:text-sm">{selectedDrink.name}</div>
          <div className="text-[11px] text-slate-400 truncate">
            {selectedDrink.servingDesc}
            {!selectedDrink.isCustom && ` · ${selectedDrink.caffeineMg}mg`}
          </div>
        </div>
        <span className="shrink-0 text-xs text-slate-400">{isOpen ? '▲' : '▼'}</span>
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-30 mt-1.5 w-full min-w-[260px] rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900 overflow-hidden">
          <div className="border-b border-slate-100 p-2.5 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40">
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="브랜드/메뉴 검색 (예: 스벅, 메가, 카누, 몬스터...)"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div className="max-h-72 overflow-y-auto p-1.5 space-y-2" role="listbox">
            {groupedResults.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-400">
                검색 결과가 없습니다. &lsquo;직접 입력&rsquo;을 검색해 보세요!
              </div>
            ) : (
              groupedResults.map((group) => (
                <div key={group.key}>
                  <div className="px-2.5 py-1 text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wide flex items-center gap-1">
                    <span>{group.icon}</span>
                    <span>{group.label}</span>
                  </div>
                  <div className="space-y-0.5">
                    {group.items.map((drink: CaffeineDrink) => {
                      const active = drink.id === value;
                      return (
                        <button
                          key={drink.id}
                          type="button"
                          role="option"
                          aria-selected={active}
                          onClick={() => {
                            onChange(drink.id);
                            setIsOpen(false);
                            setQuery('');
                          }}
                          className={`w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                            active
                              ? 'bg-amber-50 font-bold text-amber-900 dark:bg-amber-950/60 dark:text-amber-200'
                              : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="truncate">{drink.name}</div>
                            <div className="text-[10px] text-slate-400">{drink.servingDesc}</div>
                          </div>
                          <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                            {drink.isCustom ? '직접' : `${drink.caffeineMg}mg`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export const CaffeineCalculatorPage = () => {
  const [targetGroup, setTargetGroup] = useState<TargetGroup>('adult');
  const [youthWeightKg, setYouthWeightKg] = useState<number>(55);
  const [rowCount, setRowCount] = useState<number>(2);
  const [rows, setRows] = useState<DrinkRow[]>([
    { id: 1, drinkId: 'starbucks-americano-tall', customMg: 100, servings: 1, extraShots: 0 },
    { id: 2, drinkId: 'maxim-mocha-gold', customMg: 100, servings: 1, extraShots: 0 },
  ]);

  // 드롭다운으로 마신 음료 가지 수(Row 수) 변경
  const handleRowCountChange = (nextCount: number) => {
    setRowCount(nextCount);
    setRows((prev) => {
      if (nextCount <= prev.length) {
        return prev.slice(0, nextCount);
      }
      const added: DrinkRow[] = [];
      for (let i = prev.length; i < nextCount; i++) {
        added.push({
          id: Date.now() + i,
          drinkId: DEFAULT_ROW_DRINKS[i % DEFAULT_ROW_DRINKS.length],
          customMg: 100,
          servings: 1,
          extraShots: 0,
        });
      }
      return [...prev, ...added];
    });
  };

  const updateRow = (id: number, patch: Partial<DrinkRow>) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  // 식약처 일일 최대 권고량 계산
  const recommendedLimitMg =
    targetGroup === 'adult'
      ? 400
      : targetGroup === 'pregnant'
      ? 300
      : Math.max(25, Math.round(youthWeightKg * 2.5));

  // 행별 및 총합 계산
  const calculatedRows = rows.map((row) => {
    const drink = CAFFEINE_DRINKS.find((d) => d.id === row.drinkId) ?? CAFFEINE_DRINKS[0];
    const baseMg = drink.isCustom ? row.customMg : drink.caffeineMg;
    const perCupMg = baseMg + row.extraShots * 75;
    const rowTotalMg = Math.round(perCupMg * row.servings);
    return { row, drink, perCupMg, rowTotalMg };
  });

  const totalCaffeineMg = calculatedRows.reduce((sum, item) => sum + item.rowTotalMg, 0);
  const ratioPercent = recommendedLimitMg > 0 ? (totalCaffeineMg / recommendedLimitMg) * 100 : 0;
  const remainingMg = recommendedLimitMg - totalCaffeineMg;

  const getStatusInfo = (pct: number) => {
    if (pct <= 50) {
      return {
        label: '여유 · 안전 구간',
        barColor: 'bg-emerald-500',
        badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
        comment: '아직 일일 권고량 대비 여유가 충분합니다. 수분 섭취도 함께 챙겨주세요.',
      };
    }
    if (pct <= 85) {
      return {
        label: '적정 섭취 구간',
        barColor: 'bg-blue-500',
        badgeClass: 'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300',
        comment: '하루 적정 범위 안에서 잘 드셨습니다. 오후 늦은 시간 추가 커피는 수면에 영향을 줄 수 있어요.',
      };
    }
    if (pct <= 100) {
      return {
        label: '권고량 근접 주의',
        barColor: 'bg-amber-500',
        badgeClass: 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
        comment: '일일 최대 권고량에 거의 도달했습니다. 추가 음료는 디카페인이나 허브티를 추천합니다.',
      };
    }
    return {
      label: '권고량 초과 경고',
      barColor: 'bg-rose-500',
      badgeClass: 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300',
      comment: '식약처 일일 최대 권고량을 넘겼습니다. 두근거림·위장 장애·불면이 올 수 있으니 물을 충분히 마셔주세요.',
    };
  };

  const status = getStatusInfo(ratioPercent);
  // 카페인 반감기(평균 약 5시간) 후 체내 잔존 추정치
  const after5HoursMg = Math.round(totalCaffeineMg * 0.5);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
            DAILY CAFFEINE INTAKE CALCULATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            하루 카페인 섭취량 계산기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            오늘 마신 음료 가지 수를 선택하고 브랜드·종류(검색 지원)와 잔 수를 고르면 총 카페인량(mg)과 식약처 권고량 대비 비율을 계산합니다.
          </p>
        </div>

        {/* 상단 컨트롤: 섭취 대상 기준 + 마신 음료 가지 수 드롭다운 */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-800/30">
          <div className="md:col-span-7">
            <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              1. 식약처 일일 권고 기준 대상
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { key: 'adult', label: '일반 성인 (400mg)' },
                  { key: 'pregnant', label: '임산부 (300mg)' },
                  { key: 'youth', label: '청소년 (2.5mg/kg)' },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTargetGroup(item.key)}
                  aria-pressed={targetGroup === item.key}
                  className={`min-h-[42px] rounded-xl px-2 py-1.5 text-xs font-bold border transition ${
                    targetGroup === item.key
                      ? 'border-amber-600 bg-amber-600 text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {targetGroup === 'youth' && (
              <div className="mt-2.5 flex items-center gap-2">
                <label htmlFor="youth-weight" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  체중 입력 (kg):
                </label>
                <input
                  id="youth-weight"
                  type="number"
                  inputMode="numeric"
                  min={15}
                  max={150}
                  value={youthWeightKg}
                  onChange={(e) => setYouthWeightKg(Math.max(10, Number(e.target.value)))}
                  className="w-24 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-sm font-mono font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <span className="text-xs text-slate-500">→ 권고 한도 {recommendedLimitMg}mg</span>
              </div>
            )}
          </div>

          <div className="md:col-span-5">
            <label htmlFor="drink-row-count" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              2. 오늘 마신 음료 종류 수 (Row 개수)
            </label>
            <select
              id="drink-row-count"
              value={rowCount}
              onChange={(e) => handleRowCountChange(Number(e.target.value))}
              className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-bold text-slate-900 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((cnt) => (
                <option key={cnt} value={cnt}>
                  {cnt}가지 음료 선택 ({cnt}줄 입력)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 동적 Row 입력 목록 */}
        <section className="mt-6 space-y-3" aria-label="섭취 음료 목록">
          {calculatedRows.map(({ row, drink, rowTotalMg }, idx) => (
            <div
              key={row.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 space-y-3"
            >
              {/* 1행: 번호 + 검색 가능 음료 드롭다운 + 행 합계 */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex flex-1 min-w-0 items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-extrabold text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-mono">
                    {idx + 1}
                  </span>
                  <DrinkSearchSelect
                    value={row.drinkId}
                    onChange={(drinkId) => updateRow(row.id, { drinkId })}
                    rowLabel={`${idx + 1}번째 음료`}
                  />
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-2 pl-9 sm:pl-0 shrink-0">
                  <span className="text-xs text-slate-400 sm:hidden">소계</span>
                  <span className="rounded-xl bg-amber-50 px-3 py-1.5 font-mono text-sm sm:text-base font-black text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                    {rowTotalMg.toLocaleString()} mg
                  </span>
                </div>
              </div>

              {/* 2행: 잔 수 + 샷 추가 (또는 직접 입력 mg) — 겹침 없이 여유로운 그리드 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-0 sm:pl-9 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                <div>
                  <label
                    htmlFor={`servings-${row.id}`}
                    className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1"
                  >
                    마신 잔(개) 수
                  </label>
                  <select
                    id={`servings-${row.id}`}
                    value={row.servings}
                    onChange={(e) => updateRow(row.id, { servings: Number(e.target.value) })}
                    className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-bold text-slate-900 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value={0.5}>0.5잔 (반 잔)</option>
                    <option value={1}>1잔 (1봉/1캔)</option>
                    <option value={1.5}>1.5잔</option>
                    <option value={2}>2잔 (2봉/2캔)</option>
                    <option value={3}>3잔</option>
                    <option value={4}>4잔</option>
                    <option value={5}>5잔</option>
                  </select>
                </div>

                {drink.isCustom ? (
                  <div>
                    <label
                      htmlFor={`custom-mg-${row.id}`}
                      className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1"
                    >
                      1잔(1회) 카페인 함량 (mg)
                    </label>
                    <input
                      id={`custom-mg-${row.id}`}
                      type="number"
                      inputMode="numeric"
                      min={0}
                      value={row.customMg || ''}
                      onChange={(e) => updateRow(row.id, { customMg: Math.max(0, Number(e.target.value)) })}
                      className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-mono font-bold text-slate-900 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                ) : (
                  <div>
                    <label
                      htmlFor={`extra-shots-${row.id}`}
                      className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1"
                    >
                      에스프레소 샷 추가
                    </label>
                    <select
                      id={`extra-shots-${row.id}`}
                      value={row.extraShots}
                      onChange={(e) => updateRow(row.id, { extraShots: Number(e.target.value) })}
                      className="w-full min-h-[42px] rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <option value={0}>샷 추가 없음 (기본)</option>
                      <option value={1}>+1샷 추가 (+75mg)</option>
                      <option value={2}>+2샷 추가 (+150mg)</option>
                    </select>
                  </div>
                )}
              </div>
            </div>
          ))}
        </section>

        {/* 결과 대시보드 */}
        <section className="mt-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-amber-950 p-5 sm:p-8 text-white shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold text-amber-300">오늘 총 카페인 섭취량</span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-black font-mono text-white">
                  {totalCaffeineMg.toLocaleString()}
                </span>
                <span className="text-lg text-amber-200 font-mono font-bold">
                  mg / {recommendedLimitMg} mg
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:items-end gap-1.5">
              <span className={`inline-block rounded-full px-3 py-1 text-xs font-extrabold ${status.badgeClass}`}>
                {status.label} ({ratioPercent.toFixed(0)}%)
              </span>
              <span className="text-xs text-slate-300 font-mono">
                {remainingMg >= 0
                  ? `오늘 남은 허용량: ${remainingMg.toLocaleString()} mg`
                  : `권고량 대비 +${Math.abs(remainingMg).toLocaleString()} mg 초과`}
              </span>
            </div>
          </div>

          {/* 진행률 바 */}
          <div className="mt-5">
            <div className="h-3.5 w-full rounded-full bg-white/15 overflow-hidden p-0.5">
              <div
                className={`h-full rounded-full transition-all duration-300 ${status.barColor}`}
                style={{ width: `${Math.min(100, ratioPercent)}%` }}
              />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-white/10 p-3 text-slate-200 leading-relaxed">
              💡 <strong>상태 안내:</strong> {status.comment}
            </div>
            <div className="rounded-xl bg-white/10 p-3 text-slate-200 leading-relaxed">
              🌙 <strong>수면 참고 (반감기 약 5시간):</strong> 지금 마신 카페인은 5시간 뒤에도 체내에 약{' '}
              <strong className="text-amber-300 font-mono">{after5HoursMg.toLocaleString()} mg</strong> 정도 남아 있을 수 있습니다.
            </div>
          </div>
        </section>

        <p className="mt-4 text-[11px] text-slate-400 leading-relaxed">
          ※ 본 계산기의 카페인 함량은 국내 주요 브랜드 공식 영양성분표 및 식약처·한국소비자원 공개 자료를 바탕으로 한 참고치이며, 매장 원두 배합·추출량·얼음 양에 따라 실제 함량과 차이가 있을 수 있습니다.
        </p>
      </div>

      <ToolGuideArticle toolId="caffeine-calculator" />
      <AdBanner slotId="caffeine-calculator-footer" />
    </div>
  );
};
