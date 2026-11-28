import { useState, useEffect, useRef } from 'react';
import { AdBanner } from '../components/common/AdBanner';

export const ClockPage = () => {
  const [activeTab, setActiveTab] = useState<'clock' | 'pomodoro' | 'stopwatch'>('clock');

  // 1. 디지털 시계 상태
  const [time, setTime] = useState(new Date());
  const [is24Hour, setIs24Hour] = useState(true);

  // 2. 뽀모도로 타이머 상태 (기본 25분)
  const [pomoSeconds, setPomoSeconds] = useState(25 * 60);
  const [pomoRunning, setPomoRunning] = useState(false);
  const [pomoMode, setPomoMode] = useState<'work' | 'break'>('work');

  // 3. 스톱워치 상태
  const [stopwatchMs, setStopwatchMs] = useState(0);
  const [stopwatchRunning, setStopwatchRunning] = useState(false);
  const stopwatchRef = useRef<number | null>(null);

  // 시계 타이머
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 50);
    return () => clearInterval(timer);
  }, []);

  // 뽀모도로 타이머
  useEffect(() => {
    let interval: number;
    if (pomoRunning && pomoSeconds > 0) {
      interval = window.setInterval(() => {
        setPomoSeconds((prev) => prev - 1);
      }, 1000);
    } else if (pomoSeconds === 0 && pomoRunning) {
      setPomoRunning(false);
      alert(pomoMode === 'work' ? '집중 시간이 끝났습니다! 5분간 휴식하세요.' : '휴식이 끝났습니다! 다시 집중을 시작하세요.');
      if (pomoMode === 'work') {
        setPomoMode('break');
        setPomoSeconds(5 * 60);
      } else {
        setPomoMode('work');
        setPomoSeconds(25 * 60);
      }
    }
    return () => clearInterval(interval);
  }, [pomoRunning, pomoSeconds, pomoMode]);

  // 스톱워치 타이머
  useEffect(() => {
    if (stopwatchRunning) {
      const startTime = Date.now() - stopwatchMs;
      stopwatchRef.current = window.setInterval(() => {
        setStopwatchMs(Date.now() - startTime);
      }, 10);
    } else if (stopwatchRef.current) {
      clearInterval(stopwatchRef.current);
    }
    return () => {
      if (stopwatchRef.current) clearInterval(stopwatchRef.current);
    };
  }, [stopwatchRunning]);

  const formattedDate = time.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  });

  const formatStopwatch = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {/* 상단 탭 전환 버튼 */}
        <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800 text-xs font-semibold mb-6">
          <button
            onClick={() => setActiveTab('clock')}
            className={`rounded-lg px-4 py-2 transition ${
              activeTab === 'clock'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-300 font-bold'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            ⏰ 실시간 시계
          </button>
          <button
            onClick={() => setActiveTab('pomodoro')}
            className={`rounded-lg px-4 py-2 transition ${
              activeTab === 'pomodoro'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-300 font-bold'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            🍅 뽀모도로 집중 타이머
          </button>
          <button
            onClick={() => setActiveTab('stopwatch')}
            className={`rounded-lg px-4 py-2 transition ${
              activeTab === 'stopwatch'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-300 font-bold'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400'
            }`}
          >
            ⏱️ 정밀 스톱워치
          </button>
        </div>

        {/* 탭 1: 디지털 시계 */}
        {activeTab === 'clock' && (
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              실시간 디지털 시계
            </h1>
            <p className="mt-1 text-sm text-slate-500">{formattedDate}</p>

            <div className="my-6 inline-block rounded-2xl bg-slate-900 px-8 py-6 text-emerald-400 shadow-inner sm:px-12 sm:py-10">
              <span className="font-mono text-5xl font-extrabold tracking-widest sm:text-7xl">
                {time.toLocaleTimeString('ko-KR', {
                  hour12: !is24Hour,
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                })}
              </span>
              <div className="mt-2 text-right font-mono text-xs text-emerald-600 sm:text-sm">
                .{String(time.getMilliseconds()).padStart(3, '0')}
              </div>
            </div>

            <div className="flex justify-center">
              <button
                onClick={() => setIs24Hour((prev) => !prev)}
                className="rounded-lg border border-slate-300 bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {is24Hour ? '12시간제로 변경' : '24시간제로 변경'}
              </button>
            </div>
          </div>
        )}

        {/* 탭 2: 뽀모도로 타이머 */}
        {activeTab === 'pomodoro' && (
          <div>
            <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-700 dark:bg-rose-950/60 dark:text-rose-400">
              {pomoMode === 'work' ? '🔥 25분 초집중 시간' : '☕ 5분 꿀맛 휴식 시간'}
            </span>
            <div className="my-6 font-mono text-6xl sm:text-7xl font-black text-slate-900 dark:text-white">
              {String(Math.floor(pomoSeconds / 60)).padStart(2, '0')}:
              {String(pomoSeconds % 60).padStart(2, '0')}
            </div>

            <div className="flex justify-center gap-3">
              <button
                onClick={() => setPomoRunning(!pomoRunning)}
                className={`rounded-xl px-6 py-2.5 text-sm font-bold text-white shadow transition ${
                  pomoRunning ? 'bg-amber-600 hover:bg-amber-700' : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                {pomoRunning ? '일시 정지' : '타이머 시작'}
              </button>
              <button
                onClick={() => {
                  setPomoRunning(false);
                  setPomoSeconds(pomoMode === 'work' ? 25 * 60 : 5 * 60);
                }}
                className="rounded-xl border border-slate-300 bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                리셋
              </button>
            </div>
          </div>
        )}

        {/* 탭 3: 스톱워치 */}
        {activeTab === 'stopwatch' && (
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">정밀 스톱워치</h2>
            <div className="my-6 font-mono text-6xl sm:text-7xl font-black text-indigo-600 dark:text-indigo-400">
              {formatStopwatch(stopwatchMs)}
            </div>

            <div className="flex justify-center gap-3">
              <button
                onClick={() => setStopwatchRunning(!stopwatchRunning)}
                className={`rounded-xl px-6 py-2.5 text-sm font-bold text-white shadow transition ${
                  stopwatchRunning ? 'bg-amber-600 hover:bg-amber-700' : 'bg-indigo-600 hover:bg-indigo-700'
                }`}
              >
                {stopwatchRunning ? '기록 정지' : '측정 시작'}
              </button>
              <button
                onClick={() => {
                  setStopwatchRunning(false);
                  setStopwatchMs(0);
                }}
                className="rounded-xl border border-slate-300 bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                초기화
              </button>
            </div>
          </div>
        )}
      </div>

      <AdBanner format="horizontal-responsive" label="시계 하단 스폰서 광고" />
    </div>
  );
};
