import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

interface LottoGame {
  id: string;
  numbers: number[];
  sum: number;
  oddEven: string; // e.g. "3:3"
}

// 동행복권 공식 로또볼 색상 규격
export const getLottoBallColor = (num: number): { bg: string; text: string; border: string } => {
  if (num <= 10) return { bg: 'bg-[#fbc400]', text: 'text-slate-900', border: 'border-[#e0ae00]' };
  if (num <= 20) return { bg: 'bg-[#69c8f2]', text: 'text-white', border: 'border-[#4eb0dc]' };
  if (num <= 30) return { bg: 'bg-[#ff7272]', text: 'text-white', border: 'border-[#e65555]' };
  if (num <= 40) return { bg: 'bg-[#aaaaaa]', text: 'text-white', border: 'border-[#919191]' };
  return { bg: 'bg-[#b0d840]', text: 'text-white', border: 'border-[#94be25]' };
};

export const LottoGeneratorPage = () => {
  const [games, setGames] = useState<LottoGame[]>([]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // 제외할 번호 & 포함할 고정수 필터
  const excludedNumbers: number[] = [];
  const fixedNumbers: number[] = [];

  // 1게임(6개 번호) 생성
  const generateSingleGame = (fixed: number[], excluded: number[]): number[] => {
    const selected = new Set<number>(fixed);
    const availablePool = Array.from({ length: 45 }, (_, i) => i + 1).filter(
      (n) => !excluded.includes(n) && !fixed.includes(n)
    );

    // Fisher-Yates 셔플
    for (let i = availablePool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [availablePool[i], availablePool[j]] = [availablePool[j], availablePool[i]];
    }

    for (const num of availablePool) {
      if (selected.size >= 6) break;
      selected.add(num);
    }

    return Array.from(selected).sort((a, b) => a - b);
  };

  // 5게임 동시 자동 추첨
  const handleGenerateGames = (count = 5) => {
    setIsGenerating(true);

    setTimeout(() => {
      const newGames: LottoGame[] = [];
      for (let i = 0; i < count; i++) {
        const numbers = generateSingleGame(fixedNumbers, excludedNumbers);
        const sum = numbers.reduce((acc, cur) => acc + cur, 0);
        const oddCount = numbers.filter((n) => n % 2 !== 0).length;
        const evenCount = 6 - oddCount;

        newGames.push({
          id: `${Date.now()}-${i}`,
          numbers,
          sum,
          oddEven: `홀 ${oddCount} : 짝 ${evenCount}`,
        });
      }

      setGames(newGames);
      setIsGenerating(false);
    }, 300);
  };

  // 번호 전체 복사
  const handleCopyAll = async () => {
    if (games.length === 0) return;
    const text = games
      .map((g, idx) => `${String.fromCharCode(65 + idx)}조: ${g.numbers.map((n) => String(n).padStart(2, '0')).join(', ')}`)
      .join('\n');

    await navigator.clipboard.writeText(`[All For You 로또 6/45 추천 번호]\n${text}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
              LOTTO 6/45 LUCKY NUMBER GENERATOR
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              로또 6/45 번호 추첨 & 통계 생성기
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              물리적 난수 셔플 알고리즘과 홀짝/총합 통계 필터로 행운의 1등 로또 번호를 추첨합니다.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleGenerateGames(5)}
              disabled={isGenerating}
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 px-4 py-2.5 text-xs font-bold text-white shadow-md transition active:scale-95 disabled:opacity-50"
            >
              <span>🎲</span>
              <span>5게임 즉시 추첨 (1장)</span>
            </button>
          </div>
        </div>

        {/* 볼 색상 안내 레전드 */}
        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-500 border-b border-slate-100 pb-4 dark:border-slate-800">
          <span className="font-semibold text-slate-700 dark:text-slate-300">구간별 공 색상:</span>
          <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-full bg-[#fbc400]"></span> 1~10</span>
          <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-full bg-[#69c8f2]"></span> 11~20</span>
          <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-full bg-[#ff7272]"></span> 21~30</span>
          <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-full bg-[#aaaaaa]"></span> 31~40</span>
          <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-full bg-[#b0d840]"></span> 41~45</span>
        </div>

        {/* 추첨 결과 카드 목록 */}
        <div className="mt-6 space-y-3">
          {games.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 py-16 text-center dark:border-slate-800">
              <span className="text-4xl animate-bounce">🎱</span>
              <h3 className="mt-3 text-base font-bold text-slate-800 dark:text-slate-200">
                행운의 번호를 뽑아보세요!
              </h3>
              <p className="mt-1 text-xs text-slate-400 max-w-xs">
                '5게임 즉시 추첨' 버튼을 누르면 통계적 분산도가 반영된 로또 번호 5세트가 생성됩니다.
              </p>
              <button
                onClick={() => handleGenerateGames(5)}
                className="mt-4 rounded-xl bg-amber-500 px-5 py-2 text-xs font-bold text-white shadow hover:bg-amber-600 transition"
              >
                첫 번째 로또 번호 뽑기
              </button>
            </div>
          ) : (
            games.map((game, idx) => (
              <div
                key={game.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-slate-50 p-4 border border-slate-200/80 dark:bg-slate-800/60 dark:border-slate-700 shadow-sm transition hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 font-mono text-xs font-extrabold text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                    {String.fromCharCode(65 + idx)}
                  </span>

                  {/* 6개 로또볼 시각화 */}
                  <div className="flex items-center gap-2">
                    {game.numbers.map((num) => {
                      const color = getLottoBallColor(num);
                      return (
                        <div
                          key={num}
                          className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full font-mono font-black text-sm sm:text-base shadow-md border ${color.bg} ${color.text} ${color.border} transform transition hover:scale-110`}
                        >
                          {num}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 통계 지표 (총합계, 홀짝 비율) */}
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 font-mono">
                  <span className="rounded bg-white px-2 py-1 shadow-sm border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
                    총합: <strong>{game.sum}</strong>
                  </span>
                  <span className="rounded bg-white px-2 py-1 shadow-sm border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
                    {game.oddEven}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* 조작 버튼 바 */}
        {games.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800">
            <div className="flex gap-2">
              <button
                onClick={() => handleGenerateGames(5)}
                className="rounded-lg bg-amber-500 hover:bg-amber-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition active:scale-95"
              >
                🔄 다시 추첨하기
              </button>
              <button
                onClick={() => handleGenerateGames(1)}
                className="rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                + 1게임 추가
              </button>
            </div>

            <button
              onClick={handleCopyAll}
              className="rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2 text-xs font-bold text-slate-800 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 transition"
            >
              {copied ? '✓ 번호 복사 완료!' : '📋 전체 번호 복사하기'}
            </button>
          </div>
        )}
      </div>

      <ToolGuideArticle toolId="lotto" />

      <AdBanner format="horizontal-responsive" label="로또 생성기 하단 배너" />
    </div>
  );
};
