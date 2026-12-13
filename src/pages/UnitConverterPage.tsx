import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

type UnitType = 'area' | 'length' | 'weight' | 'temp' | 'data';

export const UnitConverterPage = () => {
  const [unitType, setUnitType] = useState<UnitType>('area');
  const [val, setVal] = useState<number>(34); // 기본 34평

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            ALL-IN-ONE UNIT CONVERTER
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            평수 ↔ ㎡ 및 생활 단위 변환기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            아파트 평수, 센티미터/인치, 무게, 온도, 데이터 용량을 실시간으로 동시 변환합니다.
          </p>
        </div>

        {/* 탭 전환 */}
        <div className="mt-6 flex flex-wrap gap-2">
          {[
            { id: 'area', label: '🏡 평수 ↔ ㎡ (면적)', defaultVal: 34 },
            { id: 'length', label: '📏 길이 (cm, inch, ft)', defaultVal: 100 },
            { id: 'weight', label: '⚖️ 무게 (kg, lb, g)', defaultVal: 70 },
            { id: 'temp', label: '🌡️ 온도 (℃, ℉)', defaultVal: 25 },
            { id: 'data', label: '💾 데이터 (MB, GB, TB)', defaultVal: 1024 },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setUnitType(tab.id as UnitType);
                setVal(tab.defaultVal);
              }}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                unitType === tab.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 값 입력창 */}
        <div className="mt-6 max-w-sm">
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
            기준 값 입력
          </label>
          <input
            type="number"
            value={val}
            onChange={(e) => setVal(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-slate-300 p-3 text-lg font-mono font-bold focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
          />
        </div>

        {/* 1. 면적 변환 (평 ↔ ㎡) */}
        {unitType === 'area' && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-indigo-50/70 p-5 border border-indigo-100 dark:bg-indigo-950/30 dark:border-indigo-900">
              <span className="text-xs text-indigo-600 font-semibold">입력한 평수</span>
              <div className="mt-1 font-mono text-3xl font-black text-indigo-700 dark:text-indigo-300">
                {val} <span className="text-base font-normal">평</span>
              </div>
              <div className="text-xs text-slate-500 mt-1">약 {Math.round(val * 3.30578)} ㎡</div>
            </div>

            <div className="rounded-xl bg-slate-50 p-5 border border-slate-200 dark:bg-slate-800/50 dark:border-slate-800">
              <span className="text-xs text-slate-500 font-semibold">제곱미터 (㎡) 변환</span>
              <div className="mt-1 font-mono text-3xl font-black text-slate-800 dark:text-slate-100">
                {(val * 3.305785).toFixed(2)} <span className="text-base font-normal">㎡</span>
              </div>
              <div className="text-xs text-slate-400 mt-1">1평 = 3.305785 ㎡</div>
            </div>

            <div className="rounded-xl bg-slate-50 p-5 border border-slate-200 dark:bg-slate-800/50 dark:border-slate-800">
              <span className="text-xs text-slate-500 font-semibold">반대로 {val} ㎡는?</span>
              <div className="mt-1 font-mono text-3xl font-black text-emerald-600 dark:text-emerald-400">
                {(val / 3.305785).toFixed(2)} <span className="text-base font-normal">평</span>
              </div>
              <div className="text-xs text-slate-400 mt-1">1 ㎡ = 약 0.3025 평</div>
            </div>
          </div>
        )}

        {/* 2. 길이 변환 */}
        {unitType === 'length' && (
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 dark:bg-slate-800">
              <span className="text-xs text-slate-500">센티미터 (cm)</span>
              <div className="mt-1 font-mono text-2xl font-bold">{val} cm</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 dark:bg-slate-800">
              <span className="text-xs text-slate-500">인치 (inch)</span>
              <div className="mt-1 font-mono text-2xl font-bold">{(val / 2.54).toFixed(2)} in</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 dark:bg-slate-800">
              <span className="text-xs text-slate-500">피트 (ft)</span>
              <div className="mt-1 font-mono text-2xl font-bold">{(val / 30.48).toFixed(2)} ft</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 dark:bg-slate-800">
              <span className="text-xs text-slate-500">미터 (m)</span>
              <div className="mt-1 font-mono text-2xl font-bold">{(val / 100).toFixed(2)} m</div>
            </div>
          </div>
        )}

        {/* 3. 무게 변환 */}
        {unitType === 'weight' && (
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 dark:bg-slate-800">
              <span className="text-xs text-slate-500">킬로그램 (kg)</span>
              <div className="mt-1 font-mono text-2xl font-bold">{val} kg</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 dark:bg-slate-800">
              <span className="text-xs text-slate-500">파운드 (lb)</span>
              <div className="mt-1 font-mono text-2xl font-bold">{(val * 2.20462).toFixed(2)} lb</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 dark:bg-slate-800">
              <span className="text-xs text-slate-500">온스 (oz)</span>
              <div className="mt-1 font-mono text-2xl font-bold">{(val * 35.274).toFixed(1)} oz</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 dark:bg-slate-800">
              <span className="text-xs text-slate-500">그램 (g)</span>
              <div className="mt-1 font-mono text-2xl font-bold">{(val * 1000).toLocaleString()} g</div>
            </div>
          </div>
        )}

        {/* 4. 온도 변환 */}
        {unitType === 'temp' && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-indigo-50/70 p-5 border border-indigo-100 dark:bg-indigo-950/30">
              <span className="text-xs text-indigo-600 font-semibold">섭씨 (℃) → 화씨 (℉)</span>
              <div className="mt-1 font-mono text-3xl font-black text-indigo-700 dark:text-indigo-300">
                {((val * 9) / 5 + 32).toFixed(1)} ℉
              </div>
              <div className="text-xs text-slate-500 mt-1">{val} ℃ 기준 화씨 환산</div>
            </div>

            <div className="rounded-xl bg-slate-50 p-5 border border-slate-200 dark:bg-slate-800">
              <span className="text-xs text-slate-500 font-semibold">반대로 {val} ℉는?</span>
              <div className="mt-1 font-mono text-3xl font-black text-slate-800 dark:text-slate-100">
                {(((val - 32) * 5) / 9).toFixed(1)} ℃
              </div>
              <div className="text-xs text-slate-400 mt-1">화씨에서 섭씨 환산</div>
            </div>
          </div>
        )}

        {/* 5. 데이터 용량 변환 */}
        {unitType === 'data' && (
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 dark:bg-slate-800">
              <span className="text-xs text-slate-500">메가바이트 (MB)</span>
              <div className="mt-1 font-mono text-2xl font-bold">{val} MB</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 dark:bg-slate-800">
              <span className="text-xs text-slate-500">기가바이트 (GB)</span>
              <div className="mt-1 font-mono text-2xl font-bold">{(val / 1024).toFixed(2)} GB</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 dark:bg-slate-800">
              <span className="text-xs text-slate-500">테라바이트 (TB)</span>
              <div className="mt-1 font-mono text-2xl font-bold">{(val / (1024 * 1024)).toFixed(3)} TB</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 dark:bg-slate-800">
              <span className="text-xs text-slate-500">킬로바이트 (KB)</span>
              <div className="mt-1 font-mono text-2xl font-bold">{(val * 1024).toLocaleString()} KB</div>
            </div>
          </div>
        )}
      </div>

      <ToolGuideArticle toolId="unit-converter" />

      <AdBanner format="horizontal-responsive" label="단위 변환기 하단 배너" />
    </div>
  );
};
