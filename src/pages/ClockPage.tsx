import { useState, useEffect, useRef } from 'react';
import { AdBanner } from '../components/common/AdBanner';

interface TimezoneOption {
  id: string;
  label: string;
  city: string;
  zone: string;
  flag: string;
}

const POPULAR_TIMEZONES: TimezoneOption[] = [
  {
    id: 'local',
    label: '내 기기 시간',
    city: '로컬 타임존',
    zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    flag: '📍',
  },
  {
    id: 'seoul',
    label: '대한민국 (KST)',
    city: '서울',
    zone: 'Asia/Seoul',
    flag: '🇰🇷',
  },
  {
    id: 'tokyo',
    label: '일본 (JST)',
    city: '도쿄',
    zone: 'Asia/Tokyo',
    flag: '🇯🇵',
  },
  {
    id: 'new_york',
    label: '미국 동부 (EST/EDT)',
    city: '뉴욕 / 워싱턴 D.C.',
    zone: 'America/New_York',
    flag: '🇺🇸',
  },
  {
    id: 'los_angeles',
    label: '미국 서부 (PST/PDT)',
    city: '로스앤젤레스 / 샌프란시스코',
    zone: 'America/Los_Angeles',
    flag: '🇺🇸',
  },
  {
    id: 'london',
    label: '영국 (GMT/BST)',
    city: '런던',
    zone: 'Europe/London',
    flag: '🇬🇧',
  },
  {
    id: 'paris',
    label: '유럽 중부 (CET/CEST)',
    city: '파리 / 베를린',
    zone: 'Europe/Paris',
    flag: '🇫🇷',
  },
  {
    id: 'singapore',
    label: '싱가포르 (SGT)',
    city: '싱가포르',
    zone: 'Asia/Singapore',
    flag: '🇸🇬',
  },
  {
    id: 'sydney',
    label: '호주 동부 (AEST/AEDT)',
    city: '시드니 / 멜버른',
    zone: 'Australia/Sydney',
    flag: '🇦🇺',
  },
  {
    id: 'dubai',
    label: '아랍에미리트 (GST)',
    city: '두바이',
    zone: 'Asia/Dubai',
    flag: '🇦🇪',
  },
];

export const ClockPage = () => {
  const [activeTab, setActiveTab] = useState<
    'clock' | 'pomodoro' | 'stopwatch'
  >('clock');

  // 1. 디지털 시계 & 타임존 상태
  const [time, setTime] = useState(new Date());
  const [is24Hour, setIs24Hour] = useState(true);
  const [selectedZone, setSelectedZone] = useState<string>('Asia/Seoul');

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
      alert(
        pomoMode === 'work'
          ? '집중 시간이 끝났습니다! 5분간 휴식하세요.'
          : '휴식이 끝났습니다! 다시 집중을 시작하세요.',
      );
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

  const getTimeString = (date: Date, zone: string, is24h: boolean) => {
    return date.toLocaleTimeString('ko-KR', {
      timeZone: zone,
      hour12: !is24h,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const getDateString = (date: Date, zone: string) => {
    return date.toLocaleDateString('ko-KR', {
      timeZone: zone,
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    });
  };

  const formatStopwatch = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
  };

  const currentZoneObj =
    POPULAR_TIMEZONES.find((tz) => tz.zone === selectedZone) ||
    POPULAR_TIMEZONES[1];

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
            ⏰ 실시간 시계 & 세계 시간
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

        {/* 탭 1: 디지털 시계 & 타임존 선택 */}
        {activeTab === 'clock' && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center max-w-xl mx-auto gap-3 mb-4">
              <span className="text-xs font-bold text-slate-500 uppercase">
                현재 타임존 선택:
              </span>
              <select
                value={selectedZone}
                onChange={(e) => setSelectedZone(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {POPULAR_TIMEZONES.map((tz) => (
                  <option key={tz.id} value={tz.zone}>
                    {tz.flag} {tz.label} - {tz.city}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
              {currentZoneObj.flag} {currentZoneObj.label} (
              {currentZoneObj.city})
            </div>
            <p className="mt-1 text-sm text-slate-500">
              {getDateString(time, selectedZone)}
            </p>

            {/* 대형 디지털 디스플레이 */}
            <div className="my-6 inline-block rounded-2xl bg-slate-900 px-8 py-6 text-emerald-400 shadow-inner sm:px-12 sm:py-10">
              <span className="font-mono text-5xl font-extrabold tracking-widest sm:text-7xl">
                {getTimeString(time, selectedZone, is24Hour)}
              </span>
              <div className="mt-2 text-right font-mono text-xs text-emerald-600 sm:text-sm">
                .{String(time.getMilliseconds()).padStart(3, '0')}
              </div>
            </div>

            <div className="flex justify-center mb-8">
              <button
                onClick={() => setIs24Hour((prev) => !prev)}
                className="rounded-lg border border-slate-300 bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 transition"
              >
                {is24Hour ? '12시간제로 변경 (오전/오후)' : '24시간제로 변경'}
              </button>
            </div>

            {/* 주요 세계 도시 시간 그리드 비교 */}
            <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 text-left mb-4 flex items-center gap-2">
                <span>🌐 주요 글로벌 도시 실시간 비교</span>
                <span className="text-xs font-normal text-slate-400">
                  (카드를 클릭하면 메인 시계로 전환됩니다)
                </span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-left">
                {POPULAR_TIMEZONES.filter((tz) => tz.id !== 'local').map(
                  (tz) => {
                    const isSelected = tz.zone === selectedZone;
                    return (
                      <button
                        key={tz.id}
                        onClick={() => setSelectedZone(tz.zone)}
                        className={`rounded-xl border p-3.5 transition text-left ${
                          isSelected
                            ? 'border-indigo-500 bg-indigo-50/70 shadow-sm dark:bg-indigo-950/40 dark:border-indigo-400'
                            : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                          <span>
                            {tz.flag} {tz.city}
                          </span>
                          {isSelected && (
                            <span className="text-indigo-600 dark:text-indigo-400 font-bold">
                              선택됨
                            </span>
                          )}
                        </div>
                        <div className="mt-2 font-mono text-lg font-bold text-slate-900 dark:text-white">
                          {getTimeString(time, tz.zone, is24Hour)}
                        </div>
                      </button>
                    );
                  },
                )}
              </div>
            </div>
          </div>
        )}

        {/* 탭 2: 뽀모도로 타이머 */}
        {activeTab === 'pomodoro' && (
          <div>
            <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-700 dark:bg-rose-950/60 dark:text-rose-400">
              {pomoMode === 'work'
                ? '🔥 25분 초집중 시간'
                : '☕ 5분 꿀맛 휴식 시간'}
            </span>
            <div className="my-6 font-mono text-6xl sm:text-7xl font-black text-slate-900 dark:text-white">
              {String(Math.floor(pomoSeconds / 60)).padStart(2, '0')}:
              {String(pomoSeconds % 60).padStart(2, '0')}
            </div>

            <div className="flex justify-center gap-3">
              <button
                onClick={() => setPomoRunning(!pomoRunning)}
                className={`rounded-xl px-6 py-2.5 text-sm font-bold text-white shadow transition ${
                  pomoRunning
                    ? 'bg-amber-600 hover:bg-amber-700'
                    : 'bg-rose-600 hover:bg-rose-700'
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
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              정밀 스톱워치
            </h2>
            <div className="my-6 font-mono text-6xl sm:text-7xl font-black text-indigo-600 dark:text-indigo-400">
              {formatStopwatch(stopwatchMs)}
            </div>

            <div className="flex justify-center gap-3">
              <button
                onClick={() => setStopwatchRunning(!stopwatchRunning)}
                className={`rounded-xl px-6 py-2.5 text-sm font-bold text-white shadow transition ${
                  stopwatchRunning
                    ? 'bg-amber-600 hover:bg-amber-700'
                    : 'bg-indigo-600 hover:bg-indigo-700'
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

      {/* SEO & 이용 팁 가이드 */}
      <article className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 leading-relaxed space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          🌐 글로벌 타임존 및 서머타임(DST) 자동 계산 안내
        </h2>
        <p>
          본 시계는 브라우저 내장 국제화 표준(Intl API)을 사용하여 뉴욕, 런던,
          파리, 시드니 등 세계 주요 도시의 서머타임(Daylight Saving Time) 적용
          여부를 실시간으로 반영합니다. 해외 거래처와의 화상회의나 미국 증시
          개장 시간(뉴욕 현지 09:30 기준) 확인 시 유용합니다.
        </p>
      </article>
    </div>
  );
};
