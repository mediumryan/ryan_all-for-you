import { useState, useEffect } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { getStatutoryRates } from '../data/statutoryRegistry';

export const SalaryTimerPage = () => {
  const rates = getStatutoryRates();

  const [calcMode, setCalcMode] = useState<'annual' | 'hourly'>('annual');
  const [annualSalary, setAnnualSalary] = useState<number>(42000000); // 4,200만원
  const [hourlyWage, setHourlyWage] = useState<number>(rates.minimumWage.hourly); // 법정 최저시급 기본값

  // 근무 시간 설정
  const [startTime, setStartTime] = useState<string>('09:00');
  const [endTime, setEndTime] = useState<string>('18:00');
  const [lunchMinutes, setLunchMinutes] = useState<number>(60);

  // 실시간 시각
  const [now, setNow] = useState<Date>(new Date());
  const [isBossMode, setIsBossMode] = useState<boolean>(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 100);
    return () => clearInterval(timer);
  }, []);

  // 총 근로시간 계산 (분)
  const getWorkMinutes = () => {
    const [startH, startM] = startTime.split(':').map(Number);
    const [endH, endM] = endTime.split(':').map(Number);
    const startTotal = startH * 60 + startM;
    const endTotal = endH * 60 + endM;
    return Math.max(1, endTotal - startTotal - lunchMinutes);
  };

  const workMinutes = getWorkMinutes();
  const workSeconds = workMinutes * 60;

  // 일당 계산 (연봉은 1년 209시간 * 12개월 또는 250일 근무 기준)
  // 1년 근무일수 약 245일 기준 1일 수당
  const dailyIncome =
    calcMode === 'annual'
      ? Math.floor(annualSalary / 245)
      : Math.floor(hourlyWage * (workMinutes / 60));

  const perSecondIncome = dailyIncome / workSeconds;
  const perMinuteIncome = dailyIncome / workMinutes;

  // 현재 시점의 오늘 일한 시간 계산
  const getCurrentProgress = () => {
    const [startH, startM] = startTime.split(':').map(Number);
    const [endH, endM] = endTime.split(':').map(Number);

    const todayStart = new Date(now);
    todayStart.setHours(startH, startM, 0, 0);

    const todayEnd = new Date(now);
    todayEnd.setHours(endH, endM, 0, 0);

    const nowTime = now.getTime();
    const startTimeMs = todayStart.getTime();
    const endTimeMs = todayEnd.getTime();

    if (nowTime < startTimeMs) {
      return {
        status: 'before_work',
        workedSeconds: 0,
        earned: 0,
        progressPercent: 0,
        remainingSec: (endTimeMs - startTimeMs) / 1000,
      };
    }

    if (nowTime >= endTimeMs) {
      return {
        status: 'after_work',
        workedSeconds: workSeconds,
        earned: dailyIncome,
        progressPercent: 100,
        remainingSec: 0,
      };
    }

    // 근무 중 (점심시간 비례 차감)
    const elapsedSeconds = (nowTime - startTimeMs) / 1000;
    const totalSpanSeconds = (endTimeMs - startTimeMs) / 1000;
    const effectiveWorkedSec = Math.min(
      workSeconds,
      Math.max(0, elapsedSeconds - (lunchMinutes * 60 * (elapsedSeconds / totalSpanSeconds)))
    );

    const earned = Math.floor(effectiveWorkedSec * perSecondIncome);
    const progressPercent = Math.min(100, Math.max(0, (elapsedSeconds / totalSpanSeconds) * 100));
    const remainingSec = Math.max(0, (endTimeMs - nowTime) / 1000);

    return {
      status: 'working',
      workedSeconds: effectiveWorkedSec,
      earned,
      progressPercent,
      remainingSec,
    };
  };

  const progress = getCurrentProgress();

  const formatRemaining = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return `${h}시간 ${m}분 ${s}초`;
  };

  // 환산 지표
  const coffeeCount = (progress.earned / 4500).toFixed(1);
  const mealCount = (progress.earned / 10000).toFixed(1);
  const chickenCount = (progress.earned / 22000).toFixed(1);

  if (isBossMode) {
    return (
      <div className="rounded-2xl border border-slate-300 bg-white p-6 font-mono text-sm dark:border-slate-700 dark:bg-slate-900 shadow-sm">
        <div className="flex items-center justify-between border-b pb-3 mb-4">
          <span className="font-bold text-slate-700 dark:text-slate-300">
            [사내 회의록 및 Q3 스프린트 우선순위 검토서.docx]
          </span>
          <button
            onClick={() => setIsBossMode(false)}
            className="rounded bg-slate-100 px-3 py-1 text-xs text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400"
          >
            복귀 (Esc)
          </button>
        </div>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
          1. 3분기 KPI 달성을 위한 파이프라인 리팩토링 검토 중.<br />
          2. 유관 부서 간 커뮤니케이션 오버헤드 최소화 전략 수립 필요.<br />
          3. 다음 주 월요일 10시 본사 대회의실에서 최종 데모 진행 예정.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              REALTIME SALARY & WORK TIMER
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              실시간 퇴근 타이머 & 월급 카운터
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              오늘 출근 후 지금까지 실시간으로 번 돈과 남은 퇴근 시간을 1초 단위로 계산합니다.
            </p>
          </div>

          <button
            onClick={() => setIsBossMode(true)}
            className="self-start sm:self-center flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 transition"
          >
            <span>💼</span>
            <span>보스키 (회의록 위장)</span>
          </button>
        </div>

        {/* 대형 전광판: 오늘 지금까지 번 돈 */}
        <div className="mt-8 relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-700 to-cyan-800 p-6 sm:p-10 text-white shadow-xl">
          <div className="absolute right-0 top-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"></div>

          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
              실시간 급여 적립 진행 중
            </span>

            <div className="mt-4 text-xs sm:text-sm text-emerald-100">
              오늘 출근 이후 지금까지 적립된 소득
            </div>

            <div className="mt-2 text-4xl sm:text-6xl font-black tracking-tight font-mono">
              ₩{progress.earned.toLocaleString()}
            </div>

            <div className="mt-2 flex items-center gap-4 text-xs text-emerald-200/90 font-mono">
              <span>초당 +₩{perSecondIncome.toFixed(2)}</span>
              <span>•</span>
              <span>분당 +₩{Math.floor(perMinuteIncome).toLocaleString()}</span>
            </div>

            {/* 퇴근 진행 바 */}
            <div className="mt-6 w-full max-w-md">
              <div className="flex justify-between text-xs font-semibold mb-1 text-emerald-100">
                <span>퇴근 진행률</span>
                <span>{progress.progressPercent.toFixed(1)}%</span>
              </div>
              <div className="h-3 w-full rounded-full bg-black/20 overflow-hidden p-0.5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-200 transition-all duration-300"
                  style={{ width: `${progress.progressPercent}%` }}
                ></div>
              </div>
              <div className="mt-2 flex justify-between text-[11px] text-emerald-200 font-mono">
                <span>출근 {startTime}</span>
                <span>
                  {progress.status === 'after_work'
                    ? '🎉 퇴근 완료!'
                    : `퇴근까지 ${formatRemaining(progress.remainingSec)}`}
                </span>
                <span>퇴근 {endTime}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 도파민 환산 위젯 (음식/커피 환산) */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/50">
            <span className="text-2xl">☕</span>
            <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">카페 아메리카노 (4,500원)</div>
            <div className="mt-1 text-lg font-bold text-slate-800 dark:text-slate-100 font-mono">
              {coffeeCount}잔 확보
            </div>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/50">
            <span className="text-2xl">🍲</span>
            <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">든든한 국밥 (10,000원)</div>
            <div className="mt-1 text-lg font-bold text-slate-800 dark:text-slate-100 font-mono">
              {mealCount}그릇 확보
            </div>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/50">
            <span className="text-2xl">🍗</span>
            <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">바삭한 치킨 (22,000원)</div>
            <div className="mt-1 text-lg font-bold text-slate-800 dark:text-slate-100 font-mono">
              {chickenCount}마리 확보
            </div>
          </div>
        </div>

        {/* 근무 및 급여 설정 폼 */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/30">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-4">
            <span>⚙️</span>
            <span>나의 근무 및 급여 기준 설정</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                급여 형태
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setCalcMode('annual')}
                  className={`rounded-lg py-2 text-xs font-bold transition ${
                    calcMode === 'annual'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
                  }`}
                >
                  연봉 기준
                </button>
                <button
                  onClick={() => setCalcMode('hourly')}
                  className={`rounded-lg py-2 text-xs font-bold transition ${
                    calcMode === 'hourly'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
                  }`}
                >
                  시급 기준
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                {calcMode === 'annual' ? '연봉 금액 (원)' : '시급 금액 (원)'}
              </label>
              <input
                type="number"
                value={calcMode === 'annual' ? annualSalary : hourlyWage}
                onChange={(e) =>
                  calcMode === 'annual'
                    ? setAnnualSalary(Number(e.target.value))
                    : setHourlyWage(Number(e.target.value))
                }
                step={calcMode === 'annual' ? 1000000 : 100}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                출퇴근 시간
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-2 py-2 text-xs text-slate-900 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <span className="text-slate-400">~</span>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-2 py-2 text-xs text-slate-900 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                점심/휴게 시간 (분)
              </label>
              <input
                type="number"
                value={lunchMinutes}
                onChange={(e) => setLunchMinutes(Number(e.target.value))}
                step={10}
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* 팁 안내 */}
        <div className="mt-8 rounded-2xl bg-amber-50 p-4 border border-amber-200/60 text-xs text-amber-800 dark:bg-amber-950/30 dark:border-amber-900/40 dark:text-amber-300">
          💡 <strong>직장인 꿀팁</strong>: 듀얼 모니터 창 한편에 띄워두고 업무를 진행해 보세요. 실시간으로 올라가는 수당을 보며 오늘 하루도 힘차게 버텨낼 수 있습니다!
        </div>
      </div>

      <ToolGuideArticle toolId="salary-timer" />

      <AdBanner slotId="salary-timer-footer" />
    </div>
  );
};
