import { useState, useEffect } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

export const MeetingTimerPage = () => {
  const [totalSeconds, setTotalSeconds] = useState<number>(3 * 60); // 3분 기본
  const [remaining, setRemaining] = useState<number>(3 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    let timer: number;
    if (isRunning && remaining > 0) {
      timer = window.setInterval(() => {
        setRemaining((prev) => prev - 1);
      }, 1000);
    } else if (remaining === 0 && isRunning) {
      setIsRunning(false);
      alert('발언 시간이 종료되었습니다!');
    }
    return () => clearInterval(timer);
  }, [isRunning, remaining]);

  const handleSelectPreset = (minutes: number) => {
    setIsRunning(false);
    setTotalSeconds(minutes * 60);
    setRemaining(minutes * 60);
  };

  const progressPercent = totalSeconds > 0 ? (remaining / totalSeconds) * 100 : 0;
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            MEETING & SPEECH TIMER
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            회의 & 발표 스피치 타이머
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            스탠드업 미팅, 1인 3분 스피치, 조별과제 발표 시간 준수를 위한 대형 프로그레스 타이머
          </p>
        </div>

        {/* 프리셋 버튼 */}
        <div className="mt-6 flex justify-center gap-2">
          {[1, 3, 5, 10, 15].map((m) => (
            <button
              key={m}
              onClick={() => handleSelectPreset(m)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                totalSeconds === m * 60
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {m}분 스피치
            </button>
          ))}
        </div>

        {/* 대형 타이머 및 프로그레스 바 */}
        <div className="my-8">
          <div className="font-mono text-7xl sm:text-8xl font-black text-slate-900 dark:text-white">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>

          <div className="mt-6 mx-auto max-w-md h-3 rounded-full bg-slate-100 overflow-hidden dark:bg-slate-800">
            <div
              className={`h-full transition-all duration-1000 ${
                progressPercent > 50
                  ? 'bg-indigo-600'
                  : progressPercent > 20
                  ? 'bg-amber-500'
                  : 'bg-rose-600'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* 조작 버튼 */}
        <div className="flex justify-center gap-3">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`rounded-xl px-8 py-3 text-sm font-bold text-white shadow-md transition ${
              isRunning ? 'bg-amber-600 hover:bg-amber-700' : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {isRunning ? '일시 정지' : '발언 시작'}
          </button>
          <button
            onClick={() => {
              setIsRunning(false);
              setRemaining(totalSeconds);
            }}
            className="rounded-xl border border-slate-300 bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            리셋
          </button>
        </div>
      </div>

      <ToolGuideArticle toolId="meeting-timer" />

      <AdBanner format="horizontal-responsive" label="회의 타이머 하단 광고" />
    </div>
  );
};
