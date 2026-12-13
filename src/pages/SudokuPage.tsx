import { useState, useEffect, useCallback } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

type Difficulty = 'easy' | 'normal' | 'hard';
type Grid = number[][];

interface PuzzleData {
  puzzle: Grid;
  solution: Grid;
  given: boolean[][];
}

interface HistoryEntry {
  board: Grid;
  notes: number[][][];
}

const DIFFICULTY_CONFIG: Record<Difficulty, { label: string; removeCount: number }> = {
  easy: { label: '쉬움', removeCount: 36 },
  normal: { label: '보통', removeCount: 46 },
  hard: { label: '어려움', removeCount: 54 },
};

function createEmptyGrid(): Grid {
  return Array.from({ length: 9 }, () => Array(9).fill(0));
}

function createEmptyNotes(): number[][][] {
  return Array.from({ length: 9 }, () => Array.from({ length: 9 }, () => []));
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function isValidPlacement(grid: Grid, row: number, col: number, num: number): boolean {
  for (let i = 0; i < 9; i++) {
    if (grid[row][i] === num || grid[i][col] === num) return false;
  }
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (grid[boxRow + r][boxCol + c] === num) return false;
    }
  }
  return true;
}

function fillSolvedBoard(grid: Grid): boolean {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (grid[r][c] === 0) {
        const nums = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        for (const num of nums) {
          if (isValidPlacement(grid, r, c, num)) {
            grid[r][c] = num;
            if (fillSolvedBoard(grid)) return true;
            grid[r][c] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}

function generateSudoku(difficulty: Difficulty): PuzzleData {
  const solution = createEmptyGrid();
  fillSolvedBoard(solution);

  const puzzle = solution.map((row) => [...row]);
  const given = Array.from({ length: 9 }, () => Array(9).fill(true));

  const positions = shuffleArray(Array.from({ length: 81 }, (_, idx) => idx));
  const removeTarget = DIFFICULTY_CONFIG[difficulty].removeCount;

  for (let i = 0; i < removeTarget; i++) {
    const pos = positions[i];
    const r = Math.floor(pos / 9);
    const c = pos % 9;
    puzzle[r][c] = 0;
    given[r][c] = false;
  }

  return { puzzle, solution, given };
}

export const SudokuPage = () => {
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [puzzleData, setPuzzleData] = useState<PuzzleData>(() => generateSudoku('easy'));
  const [board, setBoard] = useState<Grid>(() => puzzleData.puzzle.map((r) => [...r]));
  const [notes, setNotes] = useState<number[][][]>(createEmptyNotes);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const [selectedCell, setSelectedCell] = useState<[number, number] | null>(null);
  const [isNotesMode, setIsNotesMode] = useState<boolean>(false);
  const [mistakes, setMistakes] = useState<number>(0);
  const [hintsLeft, setHintsLeft] = useState<number>(3);
  const [seconds, setSeconds] = useState<number>(0);
  const [isVictory, setIsVictory] = useState<boolean>(false);
  const [isBossMode, setIsBossMode] = useState<boolean>(false);

  const startNewGame = useCallback((diff: Difficulty) => {
    const nextData = generateSudoku(diff);
    setDifficulty(diff);
    setPuzzleData(nextData);
    setBoard(nextData.puzzle.map((r) => [...r]));
    setNotes(createEmptyNotes());
    setHistory([]);
    setSelectedCell(null);
    setMistakes(0);
    setHintsLeft(3);
    setSeconds(0);
    setIsVictory(false);
  }, []);

  // 타이머
  useEffect(() => {
    if (isVictory || isBossMode) return;
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isVictory, isBossMode]);

  // 완료 체크
  const checkVictory = useCallback(
    (nextBoard: Grid) => {
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          if (nextBoard[r][c] !== puzzleData.solution[r][c]) return false;
        }
      }
      return true;
    },
    [puzzleData.solution]
  );

  // 숫자 입력 / 삭제
  const applyNumber = useCallback(
    (num: number) => {
      if (isVictory || !selectedCell) return;
      const [r, c] = selectedCell;
      if (puzzleData.given[r][c]) return;

      // Undo 기록 저장
      setHistory((prev) => [
        ...prev.slice(-29),
        {
          board: board.map((row) => [...row]),
          notes: notes.map((row) => row.map((cell) => [...cell])),
        },
      ]);

      if (num === 0) {
        const nextBoard = board.map((row) => [...row]);
        nextBoard[r][c] = 0;
        const nextNotes = notes.map((row) => row.map((cell) => [...cell]));
        nextNotes[r][c] = [];
        setBoard(nextBoard);
        setNotes(nextNotes);
        return;
      }

      if (isNotesMode) {
        const nextNotes = notes.map((row) => row.map((cell) => [...cell]));
        const cellNotes = nextNotes[r][c];
        nextNotes[r][c] = cellNotes.includes(num)
          ? cellNotes.filter((n) => n !== num)
          : [...cellNotes, num].sort((a, b) => a - b);
        setNotes(nextNotes);
        return;
      }

      const nextBoard = board.map((row) => [...row]);
      nextBoard[r][c] = num;
      const nextNotes = notes.map((row) => row.map((cell) => [...cell]));
      nextNotes[r][c] = [];

      if (num !== puzzleData.solution[r][c]) {
        setMistakes((prev) => prev + 1);
      }

      setBoard(nextBoard);
      setNotes(nextNotes);

      if (checkVictory(nextBoard)) {
        setIsVictory(true);
      }
    },
    [isVictory, selectedCell, puzzleData, board, notes, isNotesMode, checkVictory]
  );

  const handleUndo = () => {
    if (history.length === 0 || isVictory) return;
    const prev = history[history.length - 1];
    setBoard(prev.board);
    setNotes(prev.notes);
    setHistory((h) => h.slice(0, -1));
  };

  const handleHint = () => {
    if (hintsLeft <= 0 || isVictory) return;
    // 선택된 셀이 비었거나 오답이면 해당 셀에 힌트, 아니면 빈 셀 중 하나 선택
    let target: [number, number] | null = null;
    if (selectedCell) {
      const [sr, sc] = selectedCell;
      if (board[sr][sc] !== puzzleData.solution[sr][sc]) {
        target = [sr, sc];
      }
    }
    if (!target) {
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          if (board[r][c] !== puzzleData.solution[r][c]) {
            target = [r, c];
            break;
          }
        }
        if (target) break;
      }
    }
    if (!target) return;

    const [tr, tc] = target;
    const nextBoard = board.map((row) => [...row]);
    nextBoard[tr][tc] = puzzleData.solution[tr][tc];
    setBoard(nextBoard);
    setSelectedCell([tr, tc]);
    setHintsLeft((prev) => prev - 1);
    if (checkVictory(nextBoard)) setIsVictory(true);
  };

  // 데스크톱 키보드 지원
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsBossMode((prev) => !prev);
        return;
      }
      if (isBossMode || isVictory) return;

      if (e.key >= '1' && e.key <= '9') {
        applyNumber(Number(e.key));
      } else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') {
        applyNumber(0);
      } else if (e.key.toLowerCase() === 'n') {
        setIsNotesMode((prev) => !prev);
      } else if (selectedCell) {
        const [r, c] = selectedCell;
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedCell([Math.max(0, r - 1), c]);
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedCell([Math.min(8, r + 1), c]);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setSelectedCell([r, Math.max(0, c - 1)]);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          setSelectedCell([r, Math.min(8, c + 1)]);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [applyNumber, isBossMode, isVictory, selectedCell]);

  const selectedValue = selectedCell ? board[selectedCell[0]][selectedCell[1]] : 0;

  // 각 숫자 남은 개수 계산
  const numberCounts = Array.from({ length: 10 }, () => 0);
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] > 0 && board[r][c] === puzzleData.solution[r][c]) {
        numberCounts[board[r][c]] += 1;
      }
    }
  }

  const formatTimer = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  if (isBossMode) {
    return (
      <div className="rounded-2xl border border-slate-300 bg-white p-6 font-mono text-sm dark:border-slate-700 dark:bg-slate-900 shadow-sm">
        <div className="flex items-center justify-between border-b pb-3 mb-4">
          <span className="font-bold text-slate-700 dark:text-slate-300">
            [분기별_예산_매트릭스_검증_시트.xlsx]
          </span>
          <button
            type="button"
            onClick={() => setIsBossMode(false)}
            className="rounded bg-slate-100 px-3 py-1 text-xs text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400"
          >
            복귀 (Esc)
          </button>
        </div>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
          • 9x9 교차 검증 테이블 행/열 합산 정합성 검토 진행 중.<br />
          • 이상치(Outlier) 셀 인덱스 추적 완료 — 누락 항목 보정 대기.<br />
          • 최종 보고용 피벗 테이블 시트 동기화 예정.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {/* 헤더 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              CLASSIC 9×9 SUDOKU PUZZLE
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              클래식 스도쿠 (두뇌 퍼즐)
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              가로·세로·3×3 박스에 1~9가 겹치지 않게 채워보세요. 모바일 터치 패드와 보스키를 지원합니다.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsBossMode(true)}
            className="self-start sm:self-center flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 transition"
          >
            <span>💼</span>
            <span>보스키 (Esc)</span>
          </button>
        </div>

        {/* 난이도 & 상태 바 */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-slate-100 py-3 dark:border-slate-800">
          <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800 text-xs font-bold">
            {(['easy', 'normal', 'hard'] as Difficulty[]).map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => startNewGame(diff)}
                aria-pressed={difficulty === diff}
                className={`rounded-lg px-3 py-1.5 transition ${
                  difficulty === diff
                    ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                }`}
              >
                {DIFFICULTY_CONFIG[diff].label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
            <span>⏱️ {formatTimer(seconds)}</span>
            <span className={mistakes > 0 ? 'text-rose-500' : ''}>❌ 실수 {mistakes}회</span>
          </div>
        </div>

        {/* 9x9 스도쿠 보드 (고정 aspect-square + grid-rows-9 -> 출렁임/오버플로우 제로) */}
        <div className="mt-6 mx-auto w-full max-w-[420px]">
          <div
            className="grid grid-cols-9 grid-rows-9 aspect-square w-full overflow-hidden rounded-xl border-2 border-slate-800 bg-white dark:border-slate-400 dark:bg-slate-900 select-none shadow-md"
            role="grid"
            aria-label="9x9 스도쿠 보드"
          >
            {board.map((row, r) =>
              row.map((val, c) => {
                const isGiven = puzzleData.given[r][c];
                const isSelected = selectedCell?.[0] === r && selectedCell?.[1] === c;
                const isWrong = val !== 0 && val !== puzzleData.solution[r][c];
                const isSameNum = selectedValue > 0 && val === selectedValue;
                const isSamePeer =
                  selectedCell !== null &&
                  (selectedCell[0] === r ||
                    selectedCell[1] === c ||
                    (Math.floor(selectedCell[0] / 3) === Math.floor(r / 3) &&
                      Math.floor(selectedCell[1] / 3) === Math.floor(c / 3)));

                const rightBorder =
                  c === 2 || c === 5
                    ? 'border-r-2 border-r-slate-800 dark:border-r-slate-400'
                    : c < 8
                    ? 'border-r border-r-slate-200 dark:border-r-slate-700'
                    : '';

                const bottomBorder =
                  r === 2 || r === 5
                    ? 'border-b-2 border-b-slate-800 dark:border-b-slate-400'
                    : r < 8
                    ? 'border-b border-b-slate-200 dark:border-b-slate-700'
                    : '';

                let bgClass = 'bg-white dark:bg-slate-900';
                if (isSelected) bgClass = 'bg-indigo-200/80 dark:bg-indigo-800/70';
                else if (isSameNum) bgClass = 'bg-indigo-100/80 dark:bg-indigo-900/50';
                else if (isSamePeer) bgClass = 'bg-slate-100/80 dark:bg-slate-800/70';

                let textClass = 'text-indigo-600 dark:text-indigo-300 font-bold';
                if (isGiven) textClass = 'text-slate-900 dark:text-slate-100 font-extrabold';
                if (isWrong) textClass = 'text-rose-600 dark:text-rose-400 font-extrabold bg-rose-50 dark:bg-rose-950/40';

                const cellNotes = notes[r][c];

                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    onClick={() => setSelectedCell([r, c])}
                    aria-label={`${r + 1}행 ${c + 1}열 ${val ? `숫자 ${val}` : '빈칸'}`}
                    className={`aspect-square flex items-center justify-center relative text-base sm:text-xl font-mono transition-colors focus-visible:outline-2 focus-visible:outline-indigo-500 ${rightBorder} ${bottomBorder} ${bgClass} ${textClass}`}
                  >
                    {val !== 0 ? (
                      val
                    ) : cellNotes.length > 0 ? (
                      <div className="grid grid-cols-3 grid-rows-3 w-full h-full p-0.5 text-[8px] sm:text-[9px] leading-none text-slate-500 dark:text-slate-400 font-semibold">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                          <span key={n} className="flex items-center justify-center">
                            {cellNotes.includes(n) ? n : ''}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </button>
                );
              })
            )}
          </div>

          {/* 도구 버튼 바 (실행취소, 메모, 힌트, 새 게임) */}
          <div className="mt-4 grid grid-cols-4 gap-2">
            <button
              type="button"
              onClick={handleUndo}
              disabled={history.length === 0 || isVictory}
              className="min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              ↩ 되돌리기
            </button>
            <button
              type="button"
              onClick={() => setIsNotesMode((prev) => !prev)}
              aria-pressed={isNotesMode}
              className={`min-h-[44px] rounded-xl border text-xs font-bold transition ${
                isNotesMode
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              ✏️ 메모 {isNotesMode ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              onClick={handleHint}
              disabled={hintsLeft <= 0 || isVictory}
              className="min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              💡 힌트 ({hintsLeft})
            </button>
            <button
              type="button"
              onClick={() => startNewGame(difficulty)}
              className="min-h-[44px] rounded-xl bg-indigo-50 text-xs font-bold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300"
            >
              🔄 새 판
            </button>
          </div>

          {/* 모바일 엄지 터치 최적화 숫자 패드 (5열 2줄) */}
          <div className="mt-3 grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => {
              const isCompleted = numberCounts[num] >= 9;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => applyNumber(num)}
                  disabled={isCompleted || isVictory}
                  className="min-h-[48px] rounded-xl border border-slate-200 bg-white hover:bg-indigo-50 hover:border-indigo-300 active:scale-95 text-lg font-black font-mono text-slate-800 shadow-sm transition disabled:opacity-30 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700 flex flex-col items-center justify-center leading-tight"
                >
                  <span>{num}</span>
                  <span className="text-[9px] font-normal text-slate-400">
                    {Math.max(0, 9 - numberCounts[num])}
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => applyNumber(0)}
              disabled={isVictory}
              className="min-h-[48px] rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 active:scale-95 text-xs font-bold text-rose-700 shadow-sm transition dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300"
            >
              지우기
            </button>
          </div>
        </div>

        {/* 클리어 축하 배너 */}
        {isVictory && (
          <div className="mt-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 p-6 text-white text-center shadow-lg">
            <span className="text-4xl inline-block animate-bounce">🏆</span>
            <h2 className="mt-2 text-xl font-black">스도쿠 퍼즐 클리어!</h2>
            <p className="mt-1 text-xs text-emerald-100">
              난이도: <strong>{DIFFICULTY_CONFIG[difficulty].label}</strong> · 소요 시간:{' '}
              <strong>{formatTimer(seconds)}</strong> · 실수: <strong>{mistakes}회</strong>
            </p>
            <button
              type="button"
              onClick={() => startNewGame(difficulty)}
              className="mt-4 rounded-xl bg-white px-5 py-2 text-xs font-bold text-emerald-700 shadow hover:bg-emerald-50 transition"
            >
              새로운 퍼즐 풀기
            </button>
          </div>
        )}
      </div>

      <ToolGuideArticle toolId="sudoku" />

      <AdBanner slotId="sudoku-footer" />
    </div>
  );
};
