import { useState, useEffect, useRef, useCallback } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 20;

export const SnakeGamePage = () => {
  const [score, setScore] = useState<number>(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    const saved = localStorage.getItem('afy_snake_best');
    return saved ? Number(saved) : 0;
  });
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(110); // ms per frame

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const snakeRef = useRef<Point[]>([
    { x: 10, y: 10 },
    { x: 10, y: 11 },
    { x: 10, y: 12 },
  ]);
  const dirRef = useRef<Point>({ x: 0, y: -1 });
  const nextDirRef = useRef<Point>({ x: 0, y: -1 });
  const foodRef = useRef<Point>({ x: 5, y: 5 });
  const bonusFoodRef = useRef<Point | null>(null);
  const gameLoopRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  // 사과 먹이 랜덤 생성
  const spawnFood = useCallback((): Point => {
    const snake = snakeRef.current;
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const onSnake = snake.some((seg) => seg.x === newFood.x && seg.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  // 새 게임 시작
  const startNewGame = useCallback(() => {
    if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    snakeRef.current = [
      { x: 10, y: 10 },
      { x: 10, y: 11 },
      { x: 10, y: 12 },
    ];
    dirRef.current = { x: 0, y: -1 };
    nextDirRef.current = { x: 0, y: -1 };
    foodRef.current = spawnFood();
    bonusFoodRef.current = null;
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
  }, [spawnFood]);

  // 방향 변경 핸들러 (반대 방향 전환 방지)
  const changeDirection = useCallback((newDir: Point) => {
    const current = dirRef.current;
    if (current.x + newDir.x === 0 && current.y + newDir.y === 0) return;
    nextDirRef.current = newDir;
  }, []);

  // 키보드 조작 리스너
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'KeyW'].includes(e.code)) {
        e.preventDefault();
        changeDirection({ x: 0, y: -1 });
      } else if (['ArrowDown', 'KeyS'].includes(e.code)) {
        e.preventDefault();
        changeDirection({ x: 0, y: 1 });
      } else if (['ArrowLeft', 'KeyA'].includes(e.code)) {
        e.preventDefault();
        changeDirection({ x: -1, y: 0 });
      } else if (['ArrowRight', 'KeyD'].includes(e.code)) {
        e.preventDefault();
        changeDirection({ x: 1, y: 0 });
      } else if (e.code === 'Space') {
        e.preventDefault();
        setIsPaused((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [changeDirection]);

  // 메인 게임 루프 & 렌더링
  useEffect(() => {
    if (gameOver || isPaused) return;

    const interval = window.setInterval(() => {
      dirRef.current = nextDirRef.current;
      const head = snakeRef.current[0];
      const newHead: Point = {
        x: head.x + dirRef.current.x,
        y: head.y + dirRef.current.y,
      };

      // 벽 충돌 체크
      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        setGameOver(true);
        return;
      }

      // 몸통 충돌 체크
      if (snakeRef.current.some((seg) => seg.x === newHead.x && seg.y === newHead.y)) {
        setGameOver(true);
        return;
      }

      const newSnake = [newHead, ...snakeRef.current];

      // 사과 먹었을 때
      if (newHead.x === foodRef.current.x && newHead.y === foodRef.current.y) {
        const nextScore = score + 10;
        setScore(nextScore);
        if (nextScore > bestScore) {
          setBestScore(nextScore);
          localStorage.setItem('afy_snake_best', String(nextScore));
        }
        foodRef.current = spawnFood();

        // 50점마다 황금 사과 보너스 출현
        if (nextScore % 50 === 0) {
          bonusFoodRef.current = spawnFood();
        }
      } else if (
        bonusFoodRef.current &&
        newHead.x === bonusFoodRef.current.x &&
        newHead.y === bonusFoodRef.current.y
      ) {
        const nextScore = score + 30;
        setScore(nextScore);
        bonusFoodRef.current = null;
      } else {
        newSnake.pop(); // 꼬리 제거
      }

      snakeRef.current = newSnake;

      // 캔버스 렌더링
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const cellSize = canvas.width / GRID_SIZE;

      // 배경 지우기 (레트로 다크/올리브 보드)
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 격자 라인
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += cellSize) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }

      // 일반 사과 먹이 그리기
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(
        foodRef.current.x * cellSize + cellSize / 2,
        foodRef.current.y * cellSize + cellSize / 2,
        cellSize / 2.4,
        0,
        2 * Math.PI
      );
      ctx.fill();

      // 황금 사과 보너스 그리기
      if (bonusFoodRef.current) {
        ctx.fillStyle = '#eab308';
        ctx.beginPath();
        ctx.arc(
          bonusFoodRef.current.x * cellSize + cellSize / 2,
          bonusFoodRef.current.y * cellSize + cellSize / 2,
          cellSize / 2,
          0,
          2 * Math.PI
        );
        ctx.fill();
      }

      // 뱀 몸통 그리기
      newSnake.forEach((seg, idx) => {
        if (idx === 0) {
          ctx.fillStyle = '#34d399'; // 머리 (에메랄드)
        } else {
          ctx.fillStyle = '#10b981'; // 몸통 (그린)
        }
        ctx.fillRect(
          seg.x * cellSize + 1.5,
          seg.y * cellSize + 1.5,
          cellSize - 3,
          cellSize - 3
        );
      });
    }, speed);

    return () => clearInterval(interval);
  }, [gameOver, isPaused, score, bestScore, speed, spawnFood]);

  // 터치 스와이프 조작 (모바일 지원)
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    const minSwipeDistance = 25;
    if (Math.abs(dx) > Math.abs(dy)) {
      if (Math.abs(dx) > minSwipeDistance) {
        changeDirection(dx > 0 ? { x: 1, y: 0 } : { x: -1, y: 0 });
      }
    } else {
      if (Math.abs(dy) > minSwipeDistance) {
        changeDirection(dy > 0 ? { x: 0, y: 1 } : { x: 0, y: -1 });
      }
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {/* 상단 헤더 & 스코어보드 */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              RETRO NOSTALGIC SNAKE GAME
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              레트로 스네이크 게임
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              벽과 꼬리를 피해 사과를 먹고 뱀을 키우세요! PC 방향키 및 모바일 스와이프 완벽 지원
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-emerald-50 px-3.5 py-2 text-center border border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-800">
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase">점수</span>
              <div className="font-mono text-base font-extrabold text-emerald-800 dark:text-emerald-300">{score}</div>
            </div>

            <div className="rounded-xl bg-slate-100 px-3.5 py-2 text-center border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
              <span className="text-[10px] font-bold text-slate-500 uppercase">최고 기록</span>
              <div className="font-mono text-base font-extrabold text-slate-800 dark:text-slate-200">{bestScore}</div>
            </div>

            <button
              onClick={startNewGame}
              className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3.5 py-3 text-xs font-bold text-white shadow-sm transition active:scale-95"
            >
              🔄 재시작
            </button>
          </div>
        </div>

        {/* 속도 난이도 선택 & 일시정지 */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-slate-500 font-medium">속도:</span>
            {[
              { label: '보통', ms: 120 },
              { label: '빠름', ms: 90 },
              { label: '초광속', ms: 60 },
            ].map((s) => (
              <button
                key={s.ms}
                onClick={() => setSpeed(s.ms)}
                className={`rounded-lg px-2.5 py-1 font-bold transition ${
                  speed === s.ms
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsPaused(!isPaused)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1 font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
          >
            {isPaused ? '▶ 계속하기' : '⏸ 일시정지 (Space)'}
          </button>
        </div>

        {/* 게임 캔버스 뷰포트 (정사각형 모바일 100% 반응형) */}
        <div className="mt-6 flex flex-col items-center">
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative w-full max-w-[360px] sm:max-w-[400px] aspect-square rounded-2xl overflow-hidden border-4 border-slate-800 shadow-2xl bg-slate-900 select-none touch-none"
          >
            <canvas
              ref={canvasRef}
              width={400}
              height={400}
              className="w-full h-full"
            />

            {/* 게임 오버 오버레이 */}
            {gameOver && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm p-4 text-center text-white animate-in fade-in">
                <span className="text-4xl">💥</span>
                <h3 className="mt-2 text-2xl font-black text-rose-500">게임 오버!</h3>
                <p className="mt-1 text-xs text-slate-300">벽 또는 자신의 꼬리에 부딪혔습니다.</p>
                <div className="mt-2 font-mono text-xl font-bold text-amber-400">최종 점수: {score}점</div>
                <button
                  onClick={startNewGame}
                  className="mt-4 rounded-xl bg-emerald-600 px-5 py-2 text-sm font-bold text-white shadow-lg hover:bg-emerald-700 transition"
                >
                  다시 도전하기
                </button>
              </div>
            )}

            {/* 일시 정지 오버레이 */}
            {isPaused && !gameOver && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm text-white">
                <span className="text-4xl">⏸</span>
                <h3 className="mt-2 text-xl font-bold">일시 정지됨</h3>
                <button
                  onClick={() => setIsPaused(false)}
                  className="mt-3 rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-bold shadow hover:bg-emerald-700"
                >
                  계속하기
                </button>
              </div>
            )}
          </div>

          {/* 모바일 화면용 원터치 가상 방향키 (D-Pad) */}
          <div className="mt-6 flex flex-col items-center gap-1 sm:hidden">
            <span className="text-[11px] font-medium text-slate-400 mb-1">모바일 화면 스와이프 또는 아래 버튼 터치:</span>
            <button
              onClick={() => changeDirection({ x: 0, y: -1 })}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-lg font-bold shadow-sm active:bg-slate-300 dark:bg-slate-800 dark:text-slate-200"
            >
              ▲
            </button>
            <div className="flex gap-2">
              <button
                onClick={() => changeDirection({ x: -1, y: 0 })}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-lg font-bold shadow-sm active:bg-slate-300 dark:bg-slate-800 dark:text-slate-200"
              >
                ◀
              </button>
              <button
                onClick={() => changeDirection({ x: 0, y: 1 })}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-lg font-bold shadow-sm active:bg-slate-300 dark:bg-slate-800 dark:text-slate-200"
              >
                ▼
              </button>
              <button
                onClick={() => changeDirection({ x: 1, y: 0 })}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-lg font-bold shadow-sm active:bg-slate-300 dark:bg-slate-800 dark:text-slate-200"
              >
                ▶
              </button>
            </div>
          </div>
        </div>
      </div>

      <ToolGuideArticle toolId="snake-game" />

      <AdBanner format="horizontal-responsive" label="스네이크 게임 하단 배너" />
    </div>
  );
};
