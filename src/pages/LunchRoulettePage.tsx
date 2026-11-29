import { useState, useRef, useEffect } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { useTheme } from '../context/ThemeContext';

const DEFAULT_MENUS = [
  '제육볶음',
  '돈까스',
  '김치찌개',
  '짜장면 / 짬뽕',
  '수제버거 / 패스트푸드',
  '샐러드 / 샌드위치',
  '순대국밥 / 뼈해장국',
  '초밥 / 일식 덮밥',
  '칼국수 / 수제비',
  '마라탕',
];

const COLORS = [
  '#4f46e5',
  '#06b6d4',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#ec4899',
  '#8b5cf6',
  '#3b82f6',
  '#14b8a6',
  '#f97316',
];

export const LunchRoulettePage = () => {
  const { resolvedTheme } = useTheme();
  const [menus, setMenus] = useState<string[]>(() => {
    const saved = localStorage.getItem('afy_lunch_menus');
    return saved ? JSON.parse(saved) : DEFAULT_MENUS;
  });

  const [newMenu, setNewMenu] = useState('');
  const [selectedWinner, setSelectedWinner] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotationRef = useRef<number>(0);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    localStorage.setItem('afy_lunch_menus', JSON.stringify(menus));
    drawWheel();
  }, [menus, resolvedTheme]);

  const drawWheel = (currentRotation = rotationRef.current) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const numSlices = menus.length;
    if (numSlices === 0) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = width / 2 - 15;
    const arc = (2 * Math.PI) / numSlices;
    const isDark = resolvedTheme === 'dark';

    ctx.clearRect(0, 0, width, height);

    // 원판 슬라이스 그리기
    for (let i = 0; i < numSlices; i++) {
      const angle = currentRotation + i * arc;
      ctx.beginPath();
      ctx.fillStyle = COLORS[i % COLORS.length];
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, angle, angle + arc);
      ctx.lineTo(centerX, centerY);
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = isDark ? '#1e293b' : '#ffffff';
      ctx.stroke();

      // 텍스트 라벨
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(angle + arc / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px system-ui, sans-serif';
      ctx.shadowColor = 'rgba(0,0,0,0.5)';
      ctx.shadowBlur = 4;
      ctx.fillText(menus[i], radius - 20, 5);
      ctx.restore();
    }

    // 중앙 원형 캡
    ctx.beginPath();
    ctx.arc(centerX, centerY, 24, 0, 2 * Math.PI);
    ctx.fillStyle = isDark ? '#0f172a' : '#ffffff';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = isDark ? '#64748b' : '#cbd5e1';
    ctx.stroke();

    ctx.fillStyle = isDark ? '#f8fafc' : '#0f172a';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('START', centerX, centerY + 4);
  };

  const handleSpin = () => {
    if (isSpinning || menus.length < 2) return;
    setIsSpinning(true);
    setSelectedWinner(null);

    const spinAngle = Math.random() * 2000 + 3000; // 3000~5000도 회전
    const duration = 4000; // 4초 회전
    const startRotation = rotationRef.current;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentRot = startRotation + (spinAngle * Math.PI) / 180 * easeOut;
      rotationRef.current = currentRot;

      drawWheel(currentRot);

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        setIsSpinning(false);
        // 당첨 계산 (상단 3시 방향이 0도, 화살표는 12시 270도 또는 3시 0도)
        // 캔버스 오른쪽 0도 기준 포인터가 3시(0 rad) 방향일 때:
        const normalizedAngle = (2 * Math.PI - (currentRot % (2 * Math.PI))) % (2 * Math.PI);
        const arc = (2 * Math.PI) / menus.length;
        const winnerIndex = Math.floor(normalizedAngle / arc);
        setSelectedWinner(menus[winnerIndex]);
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);
  };

  const handleAddMenu = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMenu.trim()) return;
    setMenus([...menus, newMenu.trim()]);
    setNewMenu('');
  };

  const handleRemoveMenu = (index: number) => {
    if (menus.length <= 2) {
      alert('룰렛은 최소 2개 이상의 메뉴가 필요합니다.');
      return;
    }
    setMenus(menus.filter((_, idx) => idx !== index));
  };

  const handleResetDefault = () => {
    setMenus(DEFAULT_MENUS);
    setSelectedWinner(null);
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
              RANDOM LUNCH & MENU ROULETTE
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              점심 메뉴 추천 룰렛
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              오늘 점심 뭐 먹지? 결정하기 힘들 때 룰렛을 돌려 메뉴를 정해보세요!
            </p>
          </div>

          <button
            onClick={handleResetDefault}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            기본 메뉴로 리셋
          </button>
        </div>

        {/* 룰렛 휠 디스플레이 */}
        <div className="mt-8 flex flex-col items-center justify-center">
          <div className="relative">
            {/* 상단/우측 포인터 화살표 (우측 3시 방향 가리킴) */}
            <div className="absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-0 h-0 border-y-[12px] border-y-transparent border-r-[22px] border-r-rose-600 drop-shadow-md"></div>

            <canvas
              ref={canvasRef}
              width={340}
              height={340}
              className="rounded-full shadow-lg border-4 border-slate-800 dark:border-slate-700 max-w-[280px] sm:max-w-[340px]"
            />
          </div>

          {/* 당첨 결과 배너 */}
          {selectedWinner && (
            <div className="mt-6 rounded-2xl bg-amber-500 px-8 py-4 text-center text-white shadow-lg animate-bounce">
              <span className="text-xs uppercase font-bold tracking-wider">오늘의 당첨 메뉴</span>
              <div className="mt-1 text-2xl sm:text-3xl font-black">🎉 {selectedWinner} 🎉</div>
            </div>
          )}

          {/* 룰렛 돌리기 버튼 */}
          <div className="mt-6">
            <button
              onClick={handleSpin}
              disabled={isSpinning || menus.length < 2}
              className="rounded-2xl bg-gradient-to-r from-amber-500 to-rose-600 px-10 py-3.5 text-base font-extrabold text-white shadow-md hover:from-amber-600 hover:to-rose-700 disabled:opacity-50 transition transform active:scale-95"
            >
              {isSpinning ? '돌아가는 중...' : '🎯 룰렛 돌리기!'}
            </button>
          </div>
        </div>

        {/* 메뉴 관리 영역 */}
        <div className="mt-10 border-t border-slate-200 pt-6 dark:border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
              📋 현재 룰렛 메뉴 목록 ({menus.length}개)
            </h3>

            <form onSubmit={handleAddMenu} className="flex gap-2">
              <input
                type="text"
                placeholder="새 메뉴 입력"
                value={newMenu}
                onChange={(e) => setNewMenu(e.target.value)}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
              />
              <button
                type="submit"
                disabled={!newMenu.trim()}
                className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-700 disabled:opacity-50"
              >
                + 추가
              </button>
            </form>
          </div>

          {/* 태그 리스트 */}
          <div className="flex flex-wrap gap-2">
            {menus.map((menu, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
              >
                <span>{menu}</span>
                <button
                  onClick={() => handleRemoveMenu(idx)}
                  className="text-slate-400 hover:text-rose-500 text-xs transition"
                  title="삭제"
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>

      <AdBanner format="horizontal-responsive" label="룰렛 하단 스폰서 배너" />

      {/* SEO & 가이드 */}
      <article className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 leading-relaxed space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          💡 점심 메뉴 룰렛 활용 팁
        </h2>
        <p>
          직장 동료들과의 점심 식사 또는 친구들과의 모임에서 메뉴 선택 장애가 올 때 원클릭으로 공정하게 결정할 수 있습니다.
          자주 가는 단골 식당이나 사내 식당 메뉴를 추가해 두면 브라우저에 자동 저장되어 매일 바로 활용할 수 있습니다.
        </p>
      </article>
    </div>
  );
};
