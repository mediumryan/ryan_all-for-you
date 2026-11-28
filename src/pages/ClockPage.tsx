import { useState, useEffect } from 'react';
import { AdBanner } from '../components/common/AdBanner';

export const ClockPage = () => {
  const [time, setTime] = useState(new Date());
  const [is24Hour, setIs24Hour] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 50);
    return () => clearInterval(timer);
  }, []);

  const formatOptions: Intl.DateTimeFormatOptions = {
    hour12: !is24Hour,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  };

  const formattedDate = time.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  });

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          DIGITAL CLOCK & WORK DESK
        </span>
        <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          실시간 디지털 시계
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          정확한 시각 확인 및 업무·공부 모니터링 데스크 클락
        </p>

        {/* 날짜 표시 */}
        <div className="mt-8 text-lg font-medium text-slate-600 dark:text-slate-300">
          {formattedDate}
        </div>

        {/* 대형 시계 디스플레이 */}
        <div className="my-6 inline-block rounded-2xl bg-slate-900 px-8 py-6 text-emerald-400 shadow-inner sm:px-12 sm:py-10">
          <span className="font-mono text-5xl font-extrabold tracking-widest sm:text-7xl">
            {time.toLocaleTimeString('ko-KR', formatOptions)}
          </span>
          <div className="mt-2 text-right font-mono text-xs text-emerald-600 sm:text-sm">
            .{String(time.getMilliseconds()).padStart(3, '0')}
          </div>
        </div>

        {/* 옵션 버튼 */}
        <div className="flex justify-center gap-3">
          <button
            onClick={() => setIs24Hour((prev) => !prev)}
            className="rounded-lg border border-slate-300 bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {is24Hour ? '12시간제로 변경 (오전/오후)' : '24시간제로 변경'}
          </button>
        </div>
      </div>

      {/* 도구 하단 반응형 광고 */}
      <AdBanner format="horizontal-responsive" label="시계 하단 추천 스폰서 광고" />

      {/* 설명문 (애드센스 가치 창출 텍스트) */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600 leading-relaxed dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <h2 className="font-bold text-slate-900 dark:text-white mb-2">
          ⏰ 시계 도구의 주요 활용 팁
        </h2>
        <p>
          밀리초 단위까지 정밀하게 갱신되므로 수강신청, 티켓팅, 한정판 예매 등 정각을 정확히 측정해야 하는 순간에
          서브 화면에 띄워두고 활용할 수 있습니다. 상단 24시간 표기와 12시간 표기를 선택하여 취향에 맞게 화면을 구성할 수 있습니다.
        </p>
      </div>
    </div>
  );
};
