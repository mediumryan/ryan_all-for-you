import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AdBanner } from '../components/common/AdBanner';

export const Home = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-8">
      {/* 히어로 영역 */}
      <section className="rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 p-8 text-white shadow-lg">
        <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-100 backdrop-blur-sm">
          All For You Dashboard
        </span>
        <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
          직장인 & 학생을 위한 올인원 유틸리티
        </h1>
        <p className="mt-2 text-indigo-100 text-sm sm:text-base max-w-2xl">
          업무와 학업에 매일 필요한 시계, 달력, 디데이 계산기, 연간 공휴일 표를 한곳에서 간편하게 확인하세요.
        </p>

        {/* 미니 시계 위젯 프리뷰 */}
        <div className="mt-6 inline-flex items-baseline gap-3 rounded-xl bg-black/20 px-5 py-3 backdrop-blur-md">
          <span className="text-xs text-indigo-200">현재 시간</span>
          <span className="font-mono text-2xl sm:text-3xl font-bold tracking-wider">
            {time.toLocaleTimeString('ko-KR')}
          </span>
        </div>
      </section>

      {/* 추천 도구 카드 그리드 */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
            주요 기능 모음
          </h2>
          <span className="text-xs text-slate-500">빠른 접근</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <Link
            to="/clock"
            className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-50 text-2xl text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
              ⏰
            </div>
            <h3 className="mt-4 font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
              디지털 시계 & 스톱워치
            </h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              초 단위 밀리초 표시, 전체화면 모드 및 집중 타이머 지원
            </p>
          </Link>

          <Link
            to="/calendar"
            className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-50 text-2xl text-purple-600 dark:bg-purple-950/60 dark:text-purple-400">
              📅
            </div>
            <h3 className="mt-4 font-bold text-slate-900 group-hover:text-purple-600 dark:text-white dark:group-hover:text-purple-400">
              월간 달력 & D-Day 계산
            </h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              시험일, 마감일, 월급날, 휴가 등 남은 날짜 실시간 계산
            </p>
          </Link>

          <Link
            to="/holidays"
            className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-rose-50 text-2xl text-rose-600 dark:bg-rose-950/60 dark:text-rose-400">
              🏖️
            </div>
            <h3 className="mt-4 font-bold text-slate-900 group-hover:text-rose-600 dark:text-white dark:group-hover:text-rose-400">
              연도별 공휴일 & 징검다리
            </h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              대체공휴일 포함 연차 최적화 팁 및 공휴일 총정리
            </p>
          </Link>
        </div>
      </section>

      {/* 콘텐츠 중간 광고 영역 (반응형 인피드) */}
      <AdBanner format="horizontal-responsive" label="본문 중간 인피드 광고" />

      {/* SEO & 애드센스 심사용 설명 텍스트 섹션 */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">
          All For You 가이드 & 활용법
        </h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          별도의 로그인이나 복잡한 설정 없이 브라우저에서 바로 열어둘 수 있는 실용적인 웹 툴킷입니다.
          듀얼 모니터 한 켠에 띄워두고 현재 시간과 업무 일정을 점검하거나, 연초 및 분기별 연차 계획을 세울 때
          공휴일 표를 통해 가장 효율적인 휴가 계획을 세워보세요.
        </p>
      </section>
    </div>
  );
};
