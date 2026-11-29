import { useState, useEffect, useRef, useCallback } from 'react';
import { AdBanner } from '../components/common/AdBanner';

type Difficulty = 'beginner' | 'intermediate' | 'expert';

interface Cell {
  r: number;
  c: number;
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  neighborMines: number;
}

interface DifficultyConfig {
  rows: number;
  cols: number;
  mines: number;
  label: string;
}

const DIFFICULTIES: Record<Difficulty, DifficultyConfig> = {
  beginner: { rows: 9, cols: 9, mines: 10, label: '초급 (9×9, 지뢰 10개)' },
  intermediate: { rows: 16, cols: 16, mines: 40, label: '중급 (16×16, 지뢰 40개)' },
  expert: { rows: 16, cols: 24, mines: 65, label: '고급 (16×24, 지뢰 65개)' },
};

const NUMBER_COLORS = [
  '',
  'text-blue-600',
  'text-emerald-600',
  'text-rose-600',
  'text-indigo-900 dark:text-indigo-400',
  'text-amber-800 dark:text-amber-500',
  'text-teal-600',
  'text-black dark:text-white',
  'text-slate-500',
];

export const MinesweeperPage = () => {
  const [difficulty, setDifficulty] = useState<Difficulty>('beginner');
  const [grid, setGrid] = useState<Cell[][]>([]);
  const [gameStatus, setGameStatus] = useState<'idle' | 'playing' | 'won' | 'lost'>('idle');
  const [isFaceScared, setIsFaceScared] = useState<boolean>(false);
  const [flagMode, setFlagMode] = useState<boolean>(false); // 모바일용 깃발 모드 토글
  const [timer, setTimer] = useState<number>(0);
  const [flagCount, setFlagCount] = useState<number>(0);

  const timerRef = useRef<number | null>(null);

  const config = DIFFICULTIES[difficulty];

  // 빈 그리드 생성
  const initializeGrid = useCallback((rows: number, cols: number): Cell[][] => {
    const newGrid: Cell[][] = [];
    for (let r = 0; r < rows; r++) {
      const row: Cell[] = [];
      for (let c = 0; c < cols; c++) {
        row.push({
          r,
          c,
          isMine: false,
          isRevealed: false,
          isFlagged: false,
          neighborMines: 0,
        });
      }
      newGrid.push(row);
    }
    return newGrid;
  }, []);

  // 새 게임 초기화
  const startNewGame = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    const newGrid = initializeGrid(config.rows, config.cols);
    setGrid(newGrid);
    setGameStatus('idle');
    setTimer(0);
    setFlagCount(0);
  }, [config, initializeGrid]);

  useEffect(() => {
    startNewGame();
  }, [difficulty, startNewGame]);

  // 타이머 실행
  useEffect(() => {
    if (gameStatus === 'playing') {
      timerRef.current = window.setInterval(() => {
        setTimer((t) => Math.min(t + 1, 999));
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameStatus]);

  // 첫 번째 클릭 시 지뢰 배치 (첫 클릭은 무조건 안전 보장)
  const placeMines = (firstR: number, firstC: number, currentGrid: Cell[][]) => {
    const { rows, cols, mines } = config;
    let placed = 0;

    while (placed < mines) {
      const r = Math.floor(Math.random() * rows);
      const c = Math.floor(Math.random() * cols);

      // 첫 클릭 위치 및 주변 8칸에는 지뢰 배치 배제
      const isFirstSafeZone = Math.abs(r - firstR) <= 1 && Math.abs(c - firstC) <= 1;

      if (!currentGrid[r][c].isMine && !isFirstSafeZone) {
        currentGrid[r][c].isMine = true;
        placed++;
      }
    }

    // 인접 지뢰 수 계산
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (currentGrid[r][c].isMine) continue;
        let count = 0;
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && currentGrid[nr][nc].isMine) {
              count++;
            }
          }
        }
        currentGrid[r][c].neighborMines = count;
      }
    }
  };

  // 0인 인접 빈 칸 연속 공개 (Flood Fill)
  const revealEmptyCells = (r: number, c: number, newGrid: Cell[][]) => {
    const { rows, cols } = config;
    const queue: [number, number][] = [[r, c]];

    while (queue.length > 0) {
      const [currR, currC] = queue.shift()!;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = currR + dr;
          const nc = currC + dc;
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
            const cell = newGrid[nr][nc];
            if (!cell.isRevealed && !cell.isFlagged && !cell.isMine) {
              cell.isRevealed = true;
              if (cell.neighborMines === 0) {
                queue.push([nr, nc]);
              }
            }
          }
        }
      }
    }
  };

  // 승리 조건 체크
  const checkWinCondition = (newGrid: Cell[][]) => {
    const { rows, cols, mines } = config;
    let revealedCount = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (newGrid[r][c].isRevealed) revealedCount++;
      }
    }
    return revealedCount === rows * cols - mines;
  };

  // 셀 좌클릭 (열기)
  const handleCellClick = (r: number, c: number) => {
    if (gameStatus === 'won' || gameStatus === 'lost') return;

    // 모바일 깃발 모드인 경우 우클릭 대신 깃발 토글 동작
    if (flagMode) {
      handleToggleFlag(r, c);
      return;
    }

    const newGrid = grid.map((row) => row.map((cell) => ({ ...cell })));
    const target = newGrid[r][c];

    if (target.isRevealed || target.isFlagged) return;

    // 첫 클릭이면 지뢰 배치 후 게임 시작
    if (gameStatus === 'idle') {
      placeMines(r, c, newGrid);
      setGameStatus('playing');
    }

    // 지뢰 밟음 (패배)
    if (target.isMine) {
      target.isRevealed = true;
      setGameStatus('lost');
      // 모든 지뢰 공개
      for (let row = 0; row < config.rows; row++) {
        for (let col = 0; col < config.cols; col++) {
          if (newGrid[row][col].isMine) {
            newGrid[row][col].isRevealed = true;
          }
        }
      }
      setGrid(newGrid);
      return;
    }

    // 일반 셀 열기
    target.isRevealed = true;
    if (target.neighborMines === 0) {
      revealEmptyCells(r, c, newGrid);
    }

    // 승리 여부 확인
    if (checkWinCondition(newGrid)) {
      setGameStatus('won');
    }

    setGrid(newGrid);
  };

  // 셀 우클릭 (깃발 꽂기/해제)
  const handleToggleFlag = (r: number, c: number, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    if (gameStatus === 'won' || gameStatus === 'lost') return;

    const newGrid = grid.map((row) => row.map((cell) => ({ ...cell })));
    const target = newGrid[r][c];

    if (target.isRevealed) return;

    target.isFlagged = !target.isFlagged;
    const diff = target.isFlagged ? 1 : -1;
    setFlagCount((prev) => prev + diff);
    setGrid(newGrid);
  };

  const remainingMines = Math.max(0, config.mines - flagCount);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
              RETRO WINDOWS MINESWEEPER
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              클래식 윈도우 지뢰찾기
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              추억의 윈도우 레트로 감성 그대로! 설치 없이 브라우저에서 바로 즐기는 킬링타임 지뢰찾기
            </p>
          </div>

          {/* 난이도 선택 버튼 */}
          <div className="flex items-center gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800 text-xs font-semibold">
            {(['beginner', 'intermediate', 'expert'] as Difficulty[]).map((d) => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                className={`rounded-lg px-3 py-1.5 transition ${
                  difficulty === d
                    ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-300 font-bold'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
                }`}
              >
                {d === 'beginner' ? '초급' : d === 'intermediate' ? '중급' : '고급'}
              </button>
            ))}
          </div>
        </div>

        {/* 모바일 깃발 모드 토글 안내 바 */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-3 border border-slate-200 dark:bg-slate-800/60 dark:border-slate-700 text-xs">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <span>💡 PC는 마우스 우클릭으로 깃발(🚩)을 꽂을 수 있습니다.</span>
          </div>

          <button
            onClick={() => setFlagMode(!flagMode)}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-bold transition ${
              flagMode
                ? 'bg-rose-500 text-white shadow'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <span>🚩 깃발 모드:</span>
            <span>{flagMode ? 'ON (클릭 시 깃발)' : 'OFF (클릭 시 열기)'}</span>
          </button>
        </div>

        {/* 윈도우 레트로 지뢰찾기 본체 프레임 */}
        <div className="mt-6 inline-block mx-auto rounded-lg bg-[#c0c0c0] p-4 border-4 border-t-white border-l-white border-r-[#808080] border-b-[#808080] shadow-xl select-none">
          {/* 상단 컨트롤 보드 (남은 지뢰 수, 스마일리 페이스, 타이머) */}
          <div className="flex items-center justify-between bg-[#c0c0c0] p-2 border-3 border-t-[#808080] border-l-[#808080] border-r-white border-b-white mb-3">
            {/* 남은 지뢰 수 LED */}
            <div className="bg-black px-2 py-1 font-mono text-xl font-bold text-red-600 tracking-widest border border-[#808080]">
              {String(remainingMines).padStart(3, '0')}
            </div>

            {/* 스마일리 리셋 버튼 */}
            <button
              onClick={startNewGame}
              className="flex h-10 w-10 items-center justify-center rounded border-2 border-t-white border-l-white border-r-[#808080] border-b-[#808080] bg-[#c0c0c0] text-xl active:border-t-[#808080] active:border-l-[#808080] active:border-r-white active:border-b-white"
            >
              {gameStatus === 'lost' ? '😵' : gameStatus === 'won' ? '😎' : isFaceScared ? '😮' : '🙂'}
            </button>

            {/* 타이머 LED */}
            <div className="bg-black px-2 py-1 font-mono text-xl font-bold text-red-600 tracking-widest border border-[#808080]">
              {String(timer).padStart(3, '0')}
            </div>
          </div>

          {/* 지뢰 그리드 보드 */}
          <div
            className="overflow-auto border-3 border-t-[#808080] border-l-[#808080] border-r-white border-b-white bg-[#808080] p-0.5"
            onContextMenu={(e) => e.preventDefault()}
          >
            <div
              className="grid gap-[1px]"
              style={{
                gridTemplateColumns: `repeat(${config.cols}, 28px)`,
                gridTemplateRows: `repeat(${config.rows}, 28px)`,
              }}
            >
              {grid.map((row, r) =>
                row.map((cell, c) => {
                  const isRevealed = cell.isRevealed;
                  const isFlagged = cell.isFlagged;
                  const isMine = cell.isMine;

                  return (
                    <button
                      key={`${r}-${c}`}
                      onClick={() => handleCellClick(r, c)}
                      onContextMenu={(e) => handleToggleFlag(r, c, e)}
                      onMouseDown={() => setIsFaceScared(true)}
                      onMouseUp={() => setIsFaceScared(false)}
                      className={`h-7 w-7 text-xs font-black flex items-center justify-center transition-none ${
                        isRevealed
                          ? isMine
                            ? 'bg-red-500 border border-slate-400'
                            : 'bg-[#c0c0c0] border border-slate-300'
                          : 'bg-[#c0c0c0] border-2 border-t-white border-l-white border-r-[#808080] border-b-[#808080] active:border-none'
                      }`}
                    >
                      {isRevealed ? (
                        isMine ? (
                          '💣'
                        ) : cell.neighborMines > 0 ? (
                          <span className={NUMBER_COLORS[cell.neighborMines]}>{cell.neighborMines}</span>
                        ) : null
                      ) : isFlagged ? (
                        '🚩'
                      ) : null}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* 게임 종료 배너 */}
        {gameStatus === 'won' && (
          <div className="mt-6 rounded-2xl bg-emerald-500 p-4 text-center font-bold text-white shadow-lg animate-bounce">
            🎉 축하합니다! {timer}초 만에 모든 지뢰를 찾아 안전하게 클리어했습니다!
          </div>
        )}
        {gameStatus === 'lost' && (
          <div className="mt-6 rounded-2xl bg-rose-600 p-4 text-center font-bold text-white shadow-lg">
            💥 쾅! 지뢰를 밟았습니다. 스마일 버튼(😵)을 눌러 다시 도전하세요!
          </div>
        )}
      </div>

      <AdBanner format="horizontal-responsive" label="지뢰찾기 하단 배너" />
    </div>
  );
};
