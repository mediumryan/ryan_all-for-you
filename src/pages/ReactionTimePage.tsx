import { useState, useRef, useEffect } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

type GameState = 'idle' | 'waiting' | 'ready' | 'early' | 'result';

interface AttemptRecord {
  attempt: number;
  timeMs: number;
}

export const ReactionTimePage = () => {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [currentScore, setCurrentScore] = useState<number>(0);
  const [attempts, setAttempts] = useState<AttemptRecord[]>([]);
  const [bestScore, setBestScore] = useState<number | null>(() => {
    const saved = localStorage.getItem('afy_reaction_best');
    return saved ? Number(saved) : null;
  });

  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  // 컴포넌트 언마운트 시 타이머 클리어
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleClickScreen = () => {
    if (gameState === 'idle') {
      // 대기 화면 -> 2~5초 랜덤 딜레이 후 초록 화면으로 전환
      setGameState('waiting');
      const randomDelay = Math.floor(Math.random() * 3000) + 2000;

      timerRef.current = window.setTimeout(() => {
        setGameState('ready');
        startTimeRef.current = performance.now();
      }, randomDelay);
    } else if (gameState === 'waiting') {
      // 너무 일찍 클릭 (부정출발)
      if (timerRef.current) clearTimeout(timerRef.current);
      setGameState('early');
    } else if (gameState === 'ready') {
      // 정확한 타이밍 클릭
      const elapsed = Math.round(performance.now() - startTimeRef.current);
      setCurrentScore(elapsed);

      // 5회 기록 누적
      const newAttempts = [...attempts, { attempt: attempts.length + 1, timeMs: elapsed }];
      setAttempts(newAttempts);

      // 최고 기록 갱신
      if (bestScore === null || elapsed < bestScore) {
        setBestScore(elapsed);
        localStorage.setItem('afy_reaction_best', String(elapsed));
      }

      setGameState('result');
    } else if (gameState === 'early' || gameState === 'result') {
      // 다시 시도
      if (attempts.length >= 5) {
        setAttempts([]);
      }
      setGameState('idle');
    }
  };

  const handleResetGame = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setGameState('idle');
    setAttempts([]);
    setCurrentScore(0);
  };

  // 5회 평균 계산
  const averageTime =
    attempts.length > 0
      ? Math.round(attempts.reduce((sum, item) => sum + item.timeMs, 0) / attempts.length)
      : 0;

  // 피지컬 등급 평가
  const getRank = (ms: number) => {
    if (ms < 190) return { title: '🏆 프로게이머급 신의 반사신경', desc: '페이커급 반응속도! e스포츠 프로게이머 수준의 초인적 피지컬입니다.', color: 'text-amber-500' };
    if (ms < 230) return { title: '⚡ 상위 5% 초광속 반사신경', desc: '번개 같은 순발력입니다. 일상에서 탁월한 집중력을 유지하고 있습니다.', color: 'text-emerald-500' };
    if (ms < 280) return { title: '🏃 건강한 대한민국 성인 평균', desc: '가장 이상적이고 건강한 20~30대 표준 반응 속도입니다.', color: 'text-blue-500' };
    if (ms < 360) return { title: '☕ 카페인이 시급한 피로 직장인', desc: '수면 부족 또는 뇌 피로 누적 상태! 커피 한 잔과 가벼운 스트레칭이 필요합니다.', color: 'text-orange-500' };
    return { title: '🐢 나무늘보 힐링 모드', desc: '화면을 멍하니 바라보고 계셨군요! 잠시 산책을 다녀오시는 것을 권장합니다.', color: 'text-rose-500' };
  };

  const currentRank = getRank(attempts.length >= 5 ? averageTime : currentScore);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
              0.1s REACTION TIME & REFLEX TEST
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              0.1초 반응속도 & 집중력 테스트
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              빨간 화면이 초록색으로 바뀌는 순간 클릭하세요! 5번 측정하여 나의 피지컬 등급을 확인합니다.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {bestScore && (
              <span className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-1.5 text-xs font-bold text-amber-700 dark:bg-amber-950/60 dark:border-amber-800 dark:text-amber-300">
                ⭐ 개인 최고: {bestScore}ms
              </span>
            )}
            <button
              onClick={handleResetGame}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              🔄 초기화
            </button>
          </div>
        </div>

        {/* 인터랙티브 메인 반응속도 스크린 */}
        <div
          onClick={handleClickScreen}
          className={`mt-8 flex min-h-[380px] w-full cursor-pointer flex-col items-center justify-center rounded-3xl p-8 text-center text-white select-none transition-colors duration-150 shadow-inner ${
            gameState === 'idle'
              ? 'bg-gradient-to-br from-indigo-600 to-purple-700 hover:from-indigo-700 hover:to-purple-800'
              : gameState === 'waiting'
              ? 'bg-rose-600 animate-pulse'
              : gameState === 'ready'
              ? 'bg-emerald-500 ring-8 ring-emerald-300/40'
              : gameState === 'early'
              ? 'bg-amber-600'
              : 'bg-indigo-700'
          }`}
        >
          {gameState === 'idle' && (
            <div className="space-y-3">
              <span className="text-5xl">⚡</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {attempts.length === 0 ? '시작하려면 화면을 클릭하세요' : `클릭하여 ${attempts.length + 1}회차 측정 시작`}
              </h2>
              <p className="text-sm text-indigo-100 max-w-sm mx-auto">
                화면이 빨간색으로 바뀌면 대기하고, <strong className="underline">초록색으로 바뀌는 순간</strong> 최대한 빠르게 클릭하세요!
              </p>
            </div>
          )}

          {gameState === 'waiting' && (
            <div className="space-y-3">
              <span className="text-5xl animate-bounce">⏳</span>
              <h2 className="text-3xl font-black tracking-tight">초록색을 기다리세요...</h2>
              <p className="text-sm text-rose-100">아직 클릭하지 마세요! 초록색으로 바뀔 때까지 집중하세요.</p>
            </div>
          )}

          {gameState === 'ready' && (
            <div className="space-y-3">
              <span className="text-6xl animate-ping">🎯</span>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tight">지금 클릭하세요!!</h2>
            </div>
          )}

          {gameState === 'early' && (
            <div className="space-y-3">
              <span className="text-5xl">⚠️</span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">너무 빨랐습니다! (부정출발)</h2>
              <p className="text-sm text-amber-100">초록색으로 완전히 바뀐 뒤에 눌러야 합니다.</p>
              <span className="inline-block mt-3 rounded-full bg-white/20 px-4 py-1 text-xs font-bold">
                화면을 클릭하여 다시 시도
              </span>
            </div>
          )}

          {gameState === 'result' && (
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-200">
                {attempts.length}회차 측정 결과
              </span>
              <div className="font-mono text-5xl sm:text-6xl font-black text-amber-300">
                {currentScore} <span className="text-2xl font-normal text-white">ms</span>
              </div>
              <p className="text-sm text-indigo-100 font-medium">
                {attempts.length < 5
                  ? `(총 5회 중 ${attempts.length}회 완료) 화면을 클릭하여 다음 시도로 이어갑니다.`
                  : '🎉 5회 측정이 모두 완료되었습니다! 하단에서 종합 등급을 확인하세요.'}
              </p>
            </div>
          )}
        </div>

        {/* 5회 시도 히스토리 & 종합 등급 카드 */}
        {attempts.length > 0 && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* 회차별 기록 테이블 (5 cols) */}
            <div className="md:col-span-5 rounded-2xl bg-slate-50 p-5 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700">
              <h3 className="text-xs font-bold uppercase text-slate-500 mb-3">회차별 측정 기록</h3>
              <div className="space-y-2 text-xs">
                {attempts.map((item) => (
                  <div
                    key={item.attempt}
                    className="flex items-center justify-between rounded-lg bg-white p-2.5 shadow-sm dark:bg-slate-800 dark:border dark:border-slate-700"
                  >
                    <span className="font-medium text-slate-600 dark:text-slate-400">{item.attempt}회차 시도</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">{item.timeMs} ms</span>
                  </div>
                ))}
              </div>

              {attempts.length > 0 && (
                <div className="mt-4 border-t border-slate-200 pt-3 flex items-center justify-between font-bold dark:border-slate-700">
                  <span className="text-xs text-slate-600 dark:text-slate-300">현재 평균 속도:</span>
                  <span className="font-mono text-sm text-indigo-600 dark:text-indigo-400">{averageTime} ms</span>
                </div>
              )}
            </div>

            {/* 종합 등급 및 피지컬 진단 (7 cols) */}
            <div className="md:col-span-7 flex flex-col justify-between rounded-2xl bg-gradient-to-br from-indigo-50 to-slate-50 p-6 border border-indigo-100 dark:from-slate-800 dark:to-slate-800/60 dark:border-slate-700">
              <div>
                <span className="text-xs font-bold uppercase text-indigo-600 dark:text-indigo-400">
                  {attempts.length >= 5 ? '최종 5회 종합 판정' : '실시간 피지컬 진단'}
                </span>
                <h4 className={`mt-2 text-lg font-black sm:text-xl ${currentRank.color}`}>
                  {currentRank.title}
                </h4>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {currentRank.desc}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-indigo-100/80 pt-4 dark:border-slate-700 text-xs">
                <span className="text-slate-500">인간 평균 시각 반응속도: 약 250ms</span>
                {attempts.length >= 5 && (
                  <button
                    onClick={handleResetGame}
                    className="rounded-lg bg-indigo-600 px-3.5 py-1.5 font-bold text-white shadow hover:bg-indigo-700"
                  >
                    처음부터 다시 측정하기
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <ToolGuideArticle toolId="reaction-time" />

      <AdBanner format="horizontal-responsive" label="반응속도 테스트 하단 광고" />
    </div>
  );
};
