import { useState, useRef, useEffect, useCallback } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

type ToolMode = 'pen' | 'highlighter' | 'eraser';
type BackgroundPattern = 'blank' | 'grid' | 'lined';

const PRESET_COLORS = [
  '#0f172a', // Black/Slate
  '#ef4444', // Red
  '#f97316', // Orange
  '#eab308', // Yellow
  '#10b981', // Green
  '#06b6d4', // Cyan
  '#3b82f6', // Blue
  '#8b5cf6', // Violet
  '#ec4899', // Pink
  '#ffffff', // White
];

export const DoodlePage = () => {
  const [tool, setTool] = useState<ToolMode>('pen');
  const [color, setColor] = useState<string>('#0f172a');
  const [lineWidth, setLineWidth] = useState<number>(3);
  const [bgPattern, setBgPattern] = useState<BackgroundPattern>('grid');

  // 🔥 몰컴 모드 (Boss Key) 상태
  const [isBossMode, setIsBossMode] = useState<boolean>(false);
  const [disguiseType, setDisguiseType] = useState<'excel' | 'meeting'>('excel');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef<boolean>(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const historyRef = useRef<ImageData[]>([]);

  // 단축키 ESC 감지하여 몰컴 모드 즉시 전환
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsBossMode((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // 캔버스 초기화 및 배경 패턴 그리기
  const drawBackground = useCallback((ctx: CanvasRenderingContext2D, width: number, height: number, pattern: BackgroundPattern) => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    if (pattern === 'grid') {
      ctx.lineWidth = 1;
      ctx.strokeStyle = '#f1f5f9';
      const gridSize = 24;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    } else if (pattern === 'lined') {
      ctx.lineWidth = 1;
      ctx.strokeStyle = '#e2e8f0';
      const lineSpacing = 32;
      for (let y = lineSpacing; y < height; y += lineSpacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    }
  }, []);

  // 캔버스 사이즈 설정 및 초기화
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 부모 컨테이너 기준 사이즈
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = 540 * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    drawBackground(ctx, rect.width, 540, bgPattern);

    // 초기 히스토리 저장
    historyRef.current = [ctx.getImageData(0, 0, canvas.width, canvas.height)];
  }, [bgPattern, drawBackground]);

  // 좌표 계산 (마우스 및 터치 지원)
  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();

    if ('touches' in e) {
      const touch = e.touches[0];
      return {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top,
      };
    }
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  // 드로잉 시작
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    isDrawingRef.current = true;
    const coords = getCoordinates(e);
    lastPointRef.current = coords;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(coords.x, coords.y);
  };

  // 드로잉 중
  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx || !lastPointRef.current) return;

    const coords = getCoordinates(e);

    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
    } else if (tool === 'highlighter') {
      ctx.globalCompositeOperation = 'multiply';
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.35;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = color;
      ctx.globalAlpha = 1.0;
    }

    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();

    lastPointRef.current = coords;
  };

  // 드로잉 종료 & 히스토리 스택 추가
  const stopDrawing = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 히스토리 최대 15개 유지
    const currentData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    historyRef.current = [...historyRef.current.slice(-14), currentData];
  };

  // 이전으로 되돌리기 (Undo)
  const handleUndo = () => {
    if (historyRef.current.length <= 1) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    historyRef.current.pop();
    const previousData = historyRef.current[historyRef.current.length - 1];
    ctx.putImageData(previousData, 0, 0);
  };

  // 전체 지우기
  const handleClear = () => {
    if (!confirm('낙서장 내용을 모두 지우시겠습니까?')) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    drawBackground(ctx, rect.width, 540, bgPattern);
    historyRef.current = [ctx.getImageData(0, 0, canvas.width, canvas.height)];
  };

  // 이미지로 저장 (PNG)
  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `doodle_${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="space-y-8">
      {/* ============================================================== */}
      {/* 🚨 몰컴 모드 (Boss Key 위장 레이어)                           */}
      {/* ============================================================== */}
      {isBossMode && (
        <div className="fixed inset-0 z-50 flex flex-col bg-slate-100 text-slate-800 font-sans select-none overflow-auto">
          {/* 상단 윈도우 타이틀바 & 탈출 바 */}
          <div className="flex items-center justify-between bg-[#107c41] px-4 py-2 text-white text-xs font-semibold shadow">
            <div className="flex items-center gap-2">
              <span className="rounded bg-white/20 px-1.5 py-0.5 font-bold">XLSX</span>
              <span>2026_1Q_사업계획_핵심지표_실적분석보고서.xlsx - Microsoft Excel</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 bg-black/20 rounded-lg px-2.5 py-1">
                <span>위장 테마:</span>
                <button
                  onClick={() => setDisguiseType('excel')}
                  className={`rounded px-2 py-0.5 text-[11px] ${disguiseType === 'excel' ? 'bg-white text-emerald-900 font-bold' : 'hover:bg-white/20'}`}
                >
                  📊 엑셀 화면
                </button>
                <button
                  onClick={() => setDisguiseType('meeting')}
                  className={`rounded px-2 py-0.5 text-[11px] ${disguiseType === 'meeting' ? 'bg-white text-emerald-900 font-bold' : 'hover:bg-white/20'}`}
                >
                  📝 주간 회의록
                </button>
              </div>

              <button
                onClick={() => setIsBossMode(false)}
                className="rounded bg-rose-500 hover:bg-rose-600 px-3 py-1 font-bold shadow text-white transition active:scale-95"
              >
                낙서장으로 복귀 (ESC)
              </button>
            </div>
          </div>

          {/* 위장 1: 마이크로소프트 엑셀 시트 */}
          {disguiseType === 'excel' && (
            <div className="flex-1 p-3 bg-white">
              {/* 엑셀 리본 탭 헤더 */}
              <div className="flex gap-4 border-b border-slate-200 pb-2 text-xs text-slate-600">
                <span className="font-bold text-emerald-800 border-b-2 border-emerald-700 pb-2">홈</span>
                <span>삽입</span>
                <span>페이지 레이아웃</span>
                <span>수식</span>
                <span>데이터</span>
                <span>검토</span>
                <span>보기</span>
              </div>

              {/* 수식 입력줄 */}
              <div className="my-2 flex items-center gap-2 border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-mono">
                <span className="font-bold text-slate-400">fx</span>
                <span className="text-slate-700">=SUM(D4:D18)*1.15</span>
              </div>

              {/* 엑셀 데이터 테이블 */}
              <div className="overflow-x-auto border border-slate-300">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-100 text-slate-500 font-mono text-center">
                      <th className="border border-slate-300 w-10 py-1"></th>
                      <th className="border border-slate-300 px-4 py-1">A (부서구분)</th>
                      <th className="border border-slate-300 px-4 py-1">B (1분기 목표치)</th>
                      <th className="border border-slate-300 px-4 py-1">C (현재 실적달성액)</th>
                      <th className="border border-slate-300 px-4 py-1">D (달성률)</th>
                      <th className="border border-slate-300 px-4 py-1">E (진척상태)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { dept: '경영기획본부', target: '450,000,000', actual: '468,500,000', rate: '104.1%', status: '초과달성 (정상)' },
                      { dept: '신규사업TF팀', target: '280,000,000', actual: '265,000,000', rate: '94.6%', status: '진행중' },
                      { dept: '마케팅전략실', target: '320,000,000', actual: '342,800,000', rate: '107.1%', status: '우수' },
                      { dept: '글로벌영업1팀', target: '600,000,000', actual: '592,000,000', rate: '98.6%', status: '정상진행' },
                      { dept: '기술연구소 개발팀', target: '520,000,000', actual: '535,400,000', rate: '102.9%', status: '초과달성' },
                      { dept: '고객성공 CS본부', target: '190,000,000', actual: '188,200,000', rate: '99.0%', status: '정상진행' },
                      { dept: '재무회계팀', target: '150,000,000', actual: '151,200,000', rate: '100.8%', status: '마감완료' },
                    ].map((row, idx) => (
                      <tr key={idx} className="hover:bg-emerald-50/50">
                        <td className="border border-slate-300 bg-slate-50 font-mono text-center text-slate-400 py-1.5">{idx + 1}</td>
                        <td className="border border-slate-300 px-4 py-1.5 font-medium">{row.dept}</td>
                        <td className="border border-slate-300 px-4 py-1.5 text-right font-mono">{row.target}</td>
                        <td className="border border-slate-300 px-4 py-1.5 text-right font-mono font-bold text-emerald-700">{row.actual}</td>
                        <td className="border border-slate-300 px-4 py-1.5 text-center font-bold">{row.rate}</td>
                        <td className="border border-slate-300 px-4 py-1.5 text-center text-slate-600">{row.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 위장 2: 주간 업무 회의록 */}
          {disguiseType === 'meeting' && (
            <div className="flex-1 p-8 bg-white max-w-4xl mx-auto my-4 rounded shadow border border-slate-300">
              <h1 className="text-xl font-bold text-slate-900 border-b-2 border-slate-800 pb-2">
                [주간 업무 회의록] 2026년도 상반기 전사 프로젝트 진척 현황 보고
              </h1>
              <div className="mt-4 space-y-4 text-xs text-slate-700 leading-relaxed">
                <div>
                  <strong>1. 회의 일시:</strong> 2026년 11월 29일(일) 14:00 ~ 15:30
                </div>
                <div>
                  <strong>2. 참석자:</strong> 기획팀장, 수석 엔지니어, UI/UX 디자이너 외 5명
                </div>
                <div>
                  <strong>3. 주요 안건 및 결정 사항:</strong>
                  <ul className="mt-2 list-disc pl-5 space-y-1 text-slate-600">
                    <li>고객 편의 증대를 위한 반응형 웹 코어 최적화 및 로딩 속도 0.2초 단축 달성</li>
                    <li>웹 표준 준수 및 크로스 브라우징 QA 테스트 결과 결함 0건 완료</li>
                    <li>차주 월요일 정기 배포 일정에 맞추어 인프라 모니터링 체계 점검 예정</li>
                  </ul>
                </div>
                <div className="border-t border-slate-200 pt-3 text-[11px] text-slate-400">
                  ※ 본 문서는 사내 대외비 자료이므로 무단 배포를 엄금합니다.
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================== */}
      {/* 🎨 실제 비밀 캔버스 낙서장 UI                                  */}
      {/* ============================================================== */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-pink-600 dark:text-pink-400">
              SECRET DOODLE PAD & BOSS KEY
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              비밀 캔버스 낙서장
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              업무나 수업 중 머리를 식히며 자유롭게 낙서하세요! 상사가 올 땐 ESC를 누르면 엑셀로 변신합니다.
            </p>
          </div>

          {/* 🔥 긴급 몰컴 위장 버튼 */}
          <button
            onClick={() => setIsBossMode(true)}
            className="group relative flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-xs font-bold text-white shadow-md hover:from-emerald-700 hover:to-teal-700 transition active:scale-95"
          >
            <span className="animate-pulse">🚨</span>
            <span>몰컴 모드 (ESC)</span>
            <span className="rounded bg-black/20 px-1.5 py-0.5 text-[10px] text-emerald-100">엑셀 위장</span>
          </button>
        </div>

        {/* 툴바 컨트롤러 */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-slate-50 p-3.5 border border-slate-200/80 dark:bg-slate-800/60 dark:border-slate-700">
          {/* 도구 선택 (펜 / 형광펜 / 지우개) */}
          <div className="flex items-center gap-1.5">
            {[
              { id: 'pen', label: '✏️ 일반 펜' },
              { id: 'highlighter', label: '🖍️ 형광펜' },
              { id: 'eraser', label: '🧹 지우개' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTool(t.id as ToolMode)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  tool === t.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* 굵기 조절 */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">굵기:</span>
            {[2, 5, 12, 24].map((w) => (
              <button
                key={w}
                onClick={() => setLineWidth(w)}
                className={`flex h-7 w-7 items-center justify-center rounded-lg border text-xs font-bold transition ${
                  lineWidth === w
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:border-indigo-400 dark:text-indigo-300'
                    : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {w}
              </button>
            ))}
          </div>

          {/* 컬러 팔레트 */}
          <div className="flex items-center gap-1.5">
            {PRESET_COLORS.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`h-6 w-6 rounded-full border-2 transition ${
                  color === c ? 'scale-110 border-indigo-600 ring-2 ring-indigo-300' : 'border-slate-300 dark:border-slate-600'
                }`}
                style={{ backgroundColor: c }}
                aria-label={`색상 ${c}`}
              />
            ))}
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="h-6 w-6 cursor-pointer rounded-full border border-slate-300 p-0"
              title="커스텀 컬러 선택"
            />
          </div>

          {/* 배경 패턴 & 실행 취소 / 지우기 / 다운로드 */}
          <div className="flex items-center gap-2">
            <select
              value={bgPattern}
              onChange={(e) => setBgPattern(e.target.value as BackgroundPattern)}
              className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="grid">모눈종이 (Grid)</option>
              <option value="lined">줄노트 (Lined)</option>
              <option value="blank">순백색 (Blank)</option>
            </select>

            <button
              onClick={handleUndo}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              title="실행 취소"
            >
              ↩ 되돌리기
            </button>

            <button
              onClick={handleClear}
              className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-400"
            >
              전체 지우기
            </button>

            <button
              onClick={handleDownload}
              className="rounded-lg bg-indigo-600 px-3 py-1 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 transition"
            >
              💾 저장 (PNG)
            </button>
          </div>
        </div>

        {/* 캔버스 드로잉 영역 */}
        <div className="mt-4 relative rounded-2xl overflow-hidden border border-slate-300 shadow-inner bg-white dark:border-slate-700 cursor-crosshair">
          <canvas
            ref={canvasRef}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
            className="w-full touch-none"
            style={{ height: '540px' }}
          />
        </div>
      </div>

      <ToolGuideArticle toolId="doodle" />

      <AdBanner format="horizontal-responsive" label="낙서장 하단 추천 배너" />
    </div>
  );
};
