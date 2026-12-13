import { useState, useEffect, useRef, useCallback } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

type Board = number[][];

const BOARD_SIZE = 4;

const TILE_STYLES: Record<number, { bg: string; text: string }> = {
  2: { bg: 'bg-[#eee4da] dark:bg-[#3e3934]', text: 'text-[#776e65] dark:text-[#f8fafc]' },
  4: { bg: 'bg-[#ede0c8] dark:bg-[#4a423a]', text: 'text-[#776e65] dark:text-[#f8fafc]' },
  8: { bg: 'bg-[#f2b179]', text: 'text-white' },
  16: { bg: 'bg-[#f59563]', text: 'text-white' },
  32: { bg: 'bg-[#f67c5f]', text: 'text-white' },
  64: { bg: 'bg-[#f65e3b]', text: 'text-white' },
  128: { bg: 'bg-[#edcf72]', text: 'text-white shadow-md' },
  256: { bg: 'bg-[#edcc61]', text: 'text-white shadow-md' },
  512: { bg: 'bg-[#edc850]', text: 'text-white shadow-md' },
  1024: { bg: 'bg-[#edc53f]', text: 'text-white shadow-lg' },
  2048: { bg: 'bg-[#edc22e]', text: 'text-white shadow-xl animate-pulse' },
};

const getFontSize = (val: number): string => {
  if (val >= 1024) return 'text-lg sm:text-xl font-bold';
  if (val >= 128) return 'text-xl sm:text-2xl font-black';
  return 'text-2xl sm:text-3xl font-black';
};

const createEmptyBoard = (): Board =>
  Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(0));

export const Game2048Page = () => {
  const [board, setBoard] = useState<Board>(createEmptyBoard);
  const [score, setScore] = useState<number>(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    const saved = localStorage.getItem('afy_2048_best');
    return saved ? Number(saved) : 0;
  });
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [hasWon, setHasWon] = useState<boolean>(false);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  // 빈 칸 중 랜덤하게 2 또는 4 생성
  const addRandomTile = useCallback((currentBoard: Board): Board => {
    const emptyCells: [number, number][] = [];
    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE; c++) {
        if (currentBoard[r][c] === 0) emptyCells.push([r, c]);
      }
    }
    if (emptyCells.length === 0) return currentBoard;

    const [randR, randC] = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    const newBoard = currentBoard.map((row) => [...row]);
    newBoard[randR][randC] = Math.random() < 0.9 ? 2 : 4;
    return newBoard;
  }, []);

  // 새 게임 시작
  const startNewGame = useCallback(() => {
    let newBoard = createEmptyBoard();
    newBoard = addRandomTile(newBoard);
    newBoard = addRandomTile(newBoard);
    setBoard(newBoard);
    setScore(0);
    setGameOver(false);
    setHasWon(false);
  }, [addRandomTile]);

  useEffect(() => {
    startNewGame();
  }, [startNewGame]);

  // 이동 가능 여부 체크
  const canMove = (currentBoard: Board): boolean => {
    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE; c++) {
        if (currentBoard[r][c] === 0) return true;
        if (r < BOARD_SIZE - 1 && currentBoard[r][c] === currentBoard[r + 1][c]) return true;
        if (c < BOARD_SIZE - 1 && currentBoard[r][c] === currentBoard[r][c + 1]) return true;
      }
    }
    return false;
  };

  // 한 줄 압축 및 병합 로직
  const slideAndMergeRow = (row: number[]): { newRow: number[]; gainedScore: number; moved: boolean } => {
    const nonZero = row.filter((val) => val !== 0);
    const newRow: number[] = [];
    let gainedScore = 0;
    let i = 0;

    while (i < nonZero.length) {
      if (i + 1 < nonZero.length && nonZero[i] === nonZero[i + 1]) {
        const mergedVal = nonZero[i] * 2;
        newRow.push(mergedVal);
        gainedScore += mergedVal;
        if (mergedVal === 2048) setHasWon(true);
        i += 2;
      } else {
        newRow.push(nonZero[i]);
        i += 1;
      }
    }

    while (newRow.length < BOARD_SIZE) {
      newRow.push(0);
    }

    const moved = row.some((val, idx) => val !== newRow[idx]);
    return { newRow, gainedScore, moved };
  };

  // 방향별 슬라이드 실행
  const handleMove = useCallback(
    (direction: 'left' | 'right' | 'up' | 'down') => {
      if (gameOver) return;

      let moved = false;
      let totalGained = 0;
      const newBoard = board.map((r) => [...r]);

      if (direction === 'left') {
        for (let r = 0; r < BOARD_SIZE; r++) {
          const res = slideAndMergeRow(newBoard[r]);
          if (res.moved) moved = true;
          totalGained += res.gainedScore;
          newBoard[r] = res.newRow;
        }
      } else if (direction === 'right') {
        for (let r = 0; r < BOARD_SIZE; r++) {
          const reversed = [...newBoard[r]].reverse();
          const res = slideAndMergeRow(reversed);
          if (res.moved) moved = true;
          totalGained += res.gainedScore;
          newBoard[r] = res.newRow.reverse();
        }
      } else if (direction === 'up') {
        for (let c = 0; c < BOARD_SIZE; c++) {
          const col = [newBoard[0][c], newBoard[1][c], newBoard[2][c], newBoard[3][c]];
          const res = slideAndMergeRow(col);
          if (res.moved) moved = true;
          totalGained += res.gainedScore;
          for (let r = 0; r < BOARD_SIZE; r++) {
            newBoard[r][c] = res.newRow[r];
          }
        }
      } else if (direction === 'down') {
        for (let c = 0; c < BOARD_SIZE; c++) {
          const col = [newBoard[3][c], newBoard[2][c], newBoard[1][c], newBoard[0][c]];
          const res = slideAndMergeRow(col);
          if (res.moved) moved = true;
          totalGained += res.gainedScore;
          for (let r = 0; r < BOARD_SIZE; r++) {
            newBoard[r][c] = res.newRow[3 - r];
          }
        }
      }

      if (moved) {
        const boardWithTile = addRandomTile(newBoard);
        setBoard(boardWithTile);

        const nextScore = score + totalGained;
        setScore(nextScore);
        if (nextScore > bestScore) {
          setBestScore(nextScore);
          localStorage.setItem('afy_2048_best', String(nextScore));
        }

        if (!canMove(boardWithTile)) {
          setGameOver(true);
        }
      }
    },
    [board, gameOver, score, bestScore, addRandomTile]
  );

  // 키보드 이벤트 리스너
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'KeyW'].includes(e.code)) {
        e.preventDefault();
        handleMove('up');
      } else if (['ArrowDown', 'KeyS'].includes(e.code)) {
        e.preventDefault();
        handleMove('down');
      } else if (['ArrowLeft', 'KeyA'].includes(e.code)) {
        e.preventDefault();
        handleMove('left');
      } else if (['ArrowRight', 'KeyD'].includes(e.code)) {
        e.preventDefault();
        handleMove('right');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleMove]);

  // 터치 스와이프 리스너 (모바일 지원)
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

    const minSwipeDistance = 30;
    if (Math.abs(dx) > Math.abs(dy)) {
      if (Math.abs(dx) > minSwipeDistance) {
        handleMove(dx > 0 ? 'right' : 'left');
      }
    } else {
      if (Math.abs(dy) > minSwipeDistance) {
        handleMove(dy > 0 ? 'down' : 'up');
      }
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {/* 상단 타이틀 & 스코어보드 */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
              CLASSIC 2048 PUZZLE GAME
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              2048 퍼즐 게임
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              상하좌우 스와이프 또는 방향키로 같은 숫자를 합쳐 2048 타일을 만드세요!
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-amber-50 px-3.5 py-2 text-center border border-amber-200 dark:bg-amber-950/40 dark:border-amber-800">
              <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase">점수</span>
              <div className="font-mono text-base font-extrabold text-amber-800 dark:text-amber-300">{score}</div>
            </div>

            <div className="rounded-xl bg-slate-100 px-3.5 py-2 text-center border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
              <span className="text-[10px] font-bold text-slate-500 uppercase">최고 기록</span>
              <div className="font-mono text-base font-extrabold text-slate-800 dark:text-slate-200">{bestScore}</div>
            </div>

            <button
              onClick={startNewGame}
              className="rounded-xl bg-amber-500 hover:bg-amber-600 px-3.5 py-3 text-xs font-bold text-white shadow-sm transition active:scale-95"
            >
              🔄 새 게임
            </button>
          </div>
        </div>

        {/* 메인 4x4 2048 보드 */}
        <div className="mt-8 flex flex-col items-center">
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative w-full max-w-[360px] sm:max-w-[400px] aspect-square rounded-2xl bg-[#bbada0] p-3 sm:p-4 shadow-xl select-none dark:bg-[#2e2925] touch-none"
          >
            <div className="grid h-full w-full grid-cols-4 grid-rows-4 gap-2 sm:gap-3">
              {board.map((row, r) =>
                row.map((val, c) => {
                  const style = TILE_STYLES[val] || {
                    bg: 'bg-[#cdc1b4]/40 dark:bg-[#3d3834]/40',
                    text: 'text-transparent',
                  };
                  const fontSize = getFontSize(val);

                  return (
                    <div
                      key={`${r}-${c}`}
                      className={`w-full h-full aspect-square flex items-center justify-center rounded-xl font-mono overflow-hidden select-none transition-colors duration-100 ${fontSize} ${
                        val > 0
                          ? `${style.bg} ${style.text}`
                          : 'bg-[#cdc1b4]/40 dark:bg-[#3d3834]/40 text-transparent'
                      }`}
                    >
                      {val > 0 ? val : ''}
                    </div>
                  );
                })
              )}
            </div>

            {/* 게임 오버 오버레이 */}
            {gameOver && (
              <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-black/70 backdrop-blur-sm p-4 text-center text-white animate-in fade-in">
                <span className="text-4xl">😵</span>
                <h3 className="mt-2 text-2xl font-black">게임 종료!</h3>
                <p className="mt-1 text-xs text-slate-300">더 이상 합칠 수 있는 타일이 없습니다.</p>
                <div className="mt-2 font-mono text-xl font-bold text-amber-400">최종 점수: {score}점</div>
                <button
                  onClick={startNewGame}
                  className="mt-4 rounded-xl bg-amber-500 px-5 py-2 text-sm font-bold text-white shadow-lg hover:bg-amber-600 transition"
                >
                  다시 도전하기
                </button>
              </div>
            )}

            {/* 2048 달성 축하 오버레이 */}
            {hasWon && !gameOver && (
              <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-amber-500/90 backdrop-blur-sm p-4 text-center text-white animate-in zoom-in-95">
                <span className="text-5xl animate-bounce">🏆</span>
                <h3 className="mt-2 text-2xl font-black">2048 달성 축하합니다!</h3>
                <p className="mt-1 text-xs text-amber-100">놀라운 집중력입니다! 계속 이어서 높은 점수에 도전하세요.</p>
                <button
                  onClick={() => setHasWon(false)}
                  className="mt-4 rounded-xl bg-white px-5 py-2 text-sm font-bold text-amber-900 shadow-lg hover:bg-amber-50"
                >
                  계속 플레이하기
                </button>
              </div>
            )}
          </div>

          {/* 모바일 화면용 원터치 가상 방향키 (D-Pad) */}
          <div className="mt-6 flex flex-col items-center gap-1 sm:hidden">
            <span className="text-[11px] font-medium text-slate-400 mb-1">모바일 화면 스와이프 또는 아래 버튼 터치:</span>
            <button
              onClick={() => handleMove('up')}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-lg font-bold shadow-sm active:bg-slate-300 dark:bg-slate-800 dark:text-slate-200"
            >
              ▲
            </button>
            <div className="flex gap-2">
              <button
                onClick={() => handleMove('left')}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-lg font-bold shadow-sm active:bg-slate-300 dark:bg-slate-800 dark:text-slate-200"
              >
                ◀
              </button>
              <button
                onClick={() => handleMove('down')}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-lg font-bold shadow-sm active:bg-slate-300 dark:bg-slate-800 dark:text-slate-200"
              >
                ▼
              </button>
              <button
                onClick={() => handleMove('right')}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-lg font-bold shadow-sm active:bg-slate-300 dark:bg-slate-800 dark:text-slate-200"
              >
                ▶
              </button>
            </div>
          </div>
        </div>
      </div>

      <ToolGuideArticle toolId="game-2048" />

      <AdBanner format="horizontal-responsive" label="2048 게임 하단 배너" />
    </div>
  );
};
