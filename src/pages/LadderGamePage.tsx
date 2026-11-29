import { useState, useRef, useEffect, useCallback } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { useTheme } from '../context/ThemeContext';

interface LadderBridge {
  col: number; // 0-indexed column (connecting col and col + 1)
  y: number; // vertical position in pixels
}

interface PathPoint {
  x: number;
  y: number;
}

const PRESETS = [
  {
    name: '☕ 커피 쏘기',
    players: ['김대리', '이과장', '박사원', '최팀장'],
    results: ['☕ 커피 당첨', '통과', '통과', '통과'],
  },
  {
    name: '🍕 점심 쏘기',
    players: ['철수', '영희', '민수', '지수'],
    results: ['🍕 점심 쏘기', '디저트 쏘기', '무료 식사', '무료 식사'],
  },
  {
    name: '🎤 발표 순서',
    players: ['1조', '2조', '3조', '4조'],
    results: ['1번째 발표', '2번째 발표', '3번째 발표', '4번째 발표'],
  },
  {
    name: '🧹 청소 당번',
    players: ['팀원 1', '팀원 2', '팀원 3', '팀원 4'],
    results: ['분리수거', '바닥 청소', '화장실', '휴식 (면제)'],
  },
];

const COLORS = [
  '#ef4444',
  '#f59e0b',
  '#10b981',
  '#3b82f6',
  '#8b5cf6',
  '#ec4899',
  '#06b6d4',
  '#84cc16',
];

export const LadderGamePage = () => {
  const { resolvedTheme } = useTheme();
  const [players, setPlayers] = useState<string[]>(['참가자 1', '참가자 2', '참가자 3', '참가자 4']);
  const [results, setResults] = useState<string[]>(['당첨', '꽝', '꽝', '꽝']);
  const [activePlayerIndex, setActivePlayerIndex] = useState<number | null>(null);
  const [finalMapping, setFinalMapping] = useState<{ [player: string]: string }>({});
  const [bridges, setBridges] = useState<LadderBridge[]>([]);
  const [isTracing, setIsTracing] = useState<boolean>(false);
  const [traceProgress, setTraceProgress] = useState<number>(0);
  const [currentPath, setCurrentPath] = useState<PathPoint[]>([]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const canvasHeight = 360;
  const topPadding = 20;
  const bottomPadding = 20;

  // 사다리 가로 다리(Bridges) 랜덤 생성
  const generateLadder = useCallback((numCols: number) => {
    const newBridges: LadderBridge[] = [];
    const minRows = 4;
    const maxRows = 7;
    const numRows = Math.floor(Math.random() * (maxRows - minRows + 1)) + minRows;
    const rowHeight = (canvasHeight - topPadding - bottomPadding) / (numRows + 1);

    for (let r = 1; r <= numRows; r++) {
      const baseY = topPadding + r * rowHeight;
      for (let c = 0; c < numCols - 1; c++) {
        // 인접한 컬럼에 같은 높이로 연속 배치 방지
        const alreadyAdjacent = newBridges.some(
          (b) => Math.abs(b.y - baseY) < 15 && (b.col === c - 1 || b.col === c + 1)
        );
        if (!alreadyAdjacent && Math.random() > 0.45) {
          const jitter = (Math.random() - 0.5) * 10;
          newBridges.push({ col: c, y: baseY + jitter });
        }
      }
    }
    setBridges(newBridges);
    setFinalMapping({});
    setActivePlayerIndex(null);
    setCurrentPath([]);
  }, [canvasHeight, topPadding, bottomPadding]);

  // 초기 사다리 생성
  useEffect(() => {
    generateLadder(players.length);
  }, [players.length, generateLadder]);

  // 플레이어별 최종 도달 인덱스 계산 함수
  const calculateFinalIndex = useCallback((startIndex: number, numCols: number, allBridges: LadderBridge[]) => {
    let currentCol = startIndex;
    let currentY = topPadding;
    const sortedBridges = [...allBridges].sort((a, b) => a.y - b.y);

    const path: PathPoint[] = [];
    const canvasWidth = canvasRef.current?.width || 500;
    const colSpacing = canvasWidth / numCols;
    const getX = (col: number) => col * colSpacing + colSpacing / 2;

    path.push({ x: getX(currentCol), y: currentY });

    for (const bridge of sortedBridges) {
      if (bridge.col === currentCol) {
        // 오른쪽으로 이동
        path.push({ x: getX(currentCol), y: bridge.y });
        currentCol += 1;
        path.push({ x: getX(currentCol), y: bridge.y });
      } else if (bridge.col === currentCol - 1) {
        // 왼쪽으로 이동
        path.push({ x: getX(currentCol), y: bridge.y });
        currentCol -= 1;
        path.push({ x: getX(currentCol), y: bridge.y });
      }
    }

    path.push({ x: getX(currentCol), y: canvasHeight - bottomPadding });
    return { finalCol: currentCol, path };
  }, [topPadding, bottomPadding, canvasHeight]);

  // 사다리 캔버스 그리기
  const drawLadder = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const numCols = players.length;
    const colSpacing = width / numCols;
    const getX = (col: number) => col * colSpacing + colSpacing / 2;

    ctx.clearRect(0, 0, width, height);

    const isDark = resolvedTheme === 'dark';

    // 1. 세로선 그리기
    ctx.lineWidth = 3;
    ctx.strokeStyle = isDark ? '#475569' : '#cbd5e1';
    for (let c = 0; c < numCols; c++) {
      const x = getX(c);
      ctx.beginPath();
      ctx.moveTo(x, topPadding);
      ctx.lineTo(x, height - bottomPadding);
      ctx.stroke();
    }

    // 2. 가로선(Bridges) 그리기
    ctx.lineWidth = 3;
    ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8';
    for (const bridge of bridges) {
      const x1 = getX(bridge.col);
      const x2 = getX(bridge.col + 1);
      ctx.beginPath();
      ctx.moveTo(x1, bridge.y);
      ctx.lineTo(x2, bridge.y);
      ctx.stroke();
    }

    // 3. 이동 경로 하이라이트 애니메이션
    if (currentPath.length > 1 && traceProgress > 0) {
      ctx.lineWidth = 6;
      ctx.strokeStyle = activePlayerIndex !== null ? COLORS[activePlayerIndex % COLORS.length] : '#6366f1';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // 경로 총 길이 계산
      let totalLength = 0;
      const lengths: number[] = [];
      for (let i = 0; i < currentPath.length - 1; i++) {
        const dx = currentPath[i + 1].x - currentPath[i].x;
        const dy = currentPath[i + 1].y - currentPath[i].y;
        const segLen = Math.sqrt(dx * dx + dy * dy);
        lengths.push(segLen);
        totalLength += segLen;
      }

      const targetLen = totalLength * traceProgress;
      let drawnLen = 0;

      ctx.beginPath();
      ctx.moveTo(currentPath[0].x, currentPath[0].y);

      for (let i = 0; i < lengths.length; i++) {
        const segLen = lengths[i];
        if (drawnLen + segLen <= targetLen) {
          ctx.lineTo(currentPath[i + 1].x, currentPath[i + 1].y);
          drawnLen += segLen;
        } else {
          const remain = targetLen - drawnLen;
          const ratio = remain / segLen;
          const cx = currentPath[i].x + (currentPath[i + 1].x - currentPath[i].x) * ratio;
          const cy = currentPath[i].y + (currentPath[i + 1].y - currentPath[i].y) * ratio;
          ctx.lineTo(cx, cy);
          break;
        }
      }
      ctx.stroke();
    }
  }, [players.length, bridges, currentPath, traceProgress, activePlayerIndex, topPadding, bottomPadding, resolvedTheme]);

  useEffect(() => {
    drawLadder();
  }, [drawLadder]);

  // 특정 참가자 사다리 타기
  const handleTracePlayer = (playerIndex: number) => {
    if (isTracing) return;
    const { finalCol, path } = calculateFinalIndex(playerIndex, players.length, bridges);

    setActivePlayerIndex(playerIndex);
    setCurrentPath(path);
    setIsTracing(true);
    setTraceProgress(0);

    const startTime = performance.now();
    const duration = 1500; // 1.5초 애니메이션

    const animate = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setTraceProgress(progress);

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        setIsTracing(false);
        setFinalMapping((prev) => ({
          ...prev,
          [players[playerIndex]]: results[finalCol],
        }));
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);
  };

  // 전체 결과 한 번에 공개
  const handleRevealAll = () => {
    const newMapping: { [player: string]: string } = {};
    for (let i = 0; i < players.length; i++) {
      const { finalCol } = calculateFinalIndex(i, players.length, bridges);
      newMapping[players[i]] = results[finalCol];
    }
    setFinalMapping(newMapping);
    setTraceProgress(0);
    setCurrentPath([]);
    setActivePlayerIndex(null);
  };

  // 참가자 수 조절
  const handleAddPlayer = () => {
    if (players.length >= 8) {
      alert('사다리는 최대 8명까지 지원합니다.');
      return;
    }
    const idx = players.length + 1;
    setPlayers([...players, `참가자 ${idx}`]);
    setResults([...results, '꽝']);
  };

  const handleRemovePlayer = () => {
    if (players.length <= 2) {
      alert('최소 2명 이상이어야 합니다.');
      return;
    }
    setPlayers(players.slice(0, -1));
    setResults(results.slice(0, -1));
  };

  // 프리셋 적용
  const handleApplyPreset = (preset: typeof PRESETS[0]) => {
    setPlayers(preset.players);
    setResults(preset.results);
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              INTERACTIVE GHOST LEG GAME
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              온라인 사다리 타기 게임
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              커피 내기, 점심 쏘기, 발표 순서 정하기! 공정하고 투명한 원클릭 사다리 게임
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => generateLadder(players.length)}
              disabled={isTracing}
              className="rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              🔄 사다리 다시 그리기
            </button>
          </div>
        </div>

        {/* 빠른 프리셋 선택 버튼 */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-500 mr-1">추천 프리셋:</span>
          {PRESETS.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleApplyPreset(p)}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 transition"
            >
              {p.name}
            </button>
          ))}
        </div>

        {/* 참가자 수 조절 버튼 */}
        <div className="mt-4 flex items-center gap-3">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
            참가 인원 ({players.length}명):
          </span>
          <div className="flex gap-1.5">
            <button
              onClick={handleRemovePlayer}
              disabled={players.length <= 2 || isTracing}
              className="h-7 w-7 rounded border border-slate-300 bg-slate-100 text-xs font-bold text-slate-700 hover:bg-slate-200 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              -
            </button>
            <button
              onClick={handleAddPlayer}
              disabled={players.length >= 8 || isTracing}
              className="h-7 w-7 rounded border border-slate-300 bg-slate-100 text-xs font-bold text-slate-700 hover:bg-slate-200 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              +
            </button>
          </div>
        </div>

        {/* 사다리 인터랙티브 보드 */}
        <div className="mt-8 rounded-2xl bg-slate-50 p-4 sm:p-6 border border-slate-200/80 dark:bg-slate-800/40 dark:border-slate-800">
          {/* 상단 참가자 이름 입력 & 클릭 버튼 */}
          <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${players.length}, minmax(0, 1fr))` }}>
            {players.map((player, idx) => {
              const isSelected = activePlayerIndex === idx;
              return (
                <div key={idx} className="flex flex-col items-center gap-1.5">
                  <input
                    type="text"
                    value={player}
                    onChange={(e) => {
                      const updated = [...players];
                      updated[idx] = e.target.value;
                      setPlayers(updated);
                    }}
                    disabled={isTracing}
                    className="w-full text-center rounded border border-slate-200 py-1 text-xs font-bold dark:border-slate-700 dark:bg-slate-800"
                  />
                  <button
                    onClick={() => handleTracePlayer(idx)}
                    disabled={isTracing}
                    style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                    className={`w-full py-1.5 text-[11px] font-black text-white rounded-lg shadow-sm hover:brightness-110 disabled:opacity-50 transition ${
                      isSelected ? 'ring-2 ring-indigo-500 scale-105' : ''
                    }`}
                  >
                    출발 ↓
                  </button>
                </div>
              );
            })}
          </div>

          {/* 사다리 캔버스 영역 */}
          <div className="my-2 flex justify-center">
            <canvas
              ref={canvasRef}
              width={Math.min(650, players.length * 90)}
              height={canvasHeight}
              className="w-full max-w-[650px]"
            />
          </div>

          {/* 하단 결과값 입력 */}
          <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${results.length}, minmax(0, 1fr))` }}>
            {results.map((result, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <input
                  type="text"
                  value={result}
                  onChange={(e) => {
                    const updated = [...results];
                    updated[idx] = e.target.value;
                    setResults(updated);
                  }}
                  disabled={isTracing}
                  className="w-full text-center rounded border border-slate-200 py-1 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                />
              </div>
            ))}
          </div>

          {/* 컨트롤 버튼 */}
          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={handleRevealAll}
              disabled={isTracing}
              className="rounded-xl bg-indigo-600 px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50 transition"
            >
              🎉 전체 결과 한 번에 보기
            </button>
          </div>
        </div>

        {/* 결과 집계 표 */}
        {Object.keys(finalMapping).length > 0 && (
          <div className="mt-8 rounded-xl border border-indigo-200 bg-indigo-50/60 p-6 dark:border-indigo-900/60 dark:bg-indigo-950/40">
            <h3 className="text-base font-bold text-indigo-900 dark:text-indigo-200 mb-4">
              🏆 사다리 타기 최종 결과
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {Object.entries(finalMapping).map(([p, res], idx) => (
                <div
                  key={idx}
                  className="rounded-lg bg-white p-3.5 shadow-sm border border-indigo-100 dark:bg-slate-800 dark:border-slate-700 text-center"
                >
                  <div className="text-xs text-slate-500 font-medium">{p}</div>
                  <div className="mt-1 font-bold text-base text-indigo-600 dark:text-indigo-400">
                    {res}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <AdBanner format="horizontal-responsive" label="사다리 게임 하단 배너" />

      {/* SEO & 사다리 게임의 수학적 원리 해설 */}
      <article className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 leading-relaxed space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          💡 사다리 타기 게임의 수학적 원리 (1:1 대응)
        </h2>
        <p>
          사다리 타기는 수학의 함수론에서 <strong>전단사 함수(Bijective function, 일대일 대응)</strong>의 대표적인 예시입니다.
          가로선이 아무리 복잡하게 얽혀 있어도 출발점과 도착점은 항상 <strong>1:1로만 매칭</strong>되며, 절대 두 명이 한 결과에
          중복 당첨되거나 누락되는 일이 수학적으로 불가능합니다.
        </p>
        <p>
          가로선 하나를 통과할 때마다 두 세로선의 위치가 서로 바뀌는 치환(Transposition) 과정이 일어나므로,
          완전한 무작위성과 공정성이 보장됩니다.
        </p>
      </article>
    </div>
  );
};
