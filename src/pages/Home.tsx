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
          All For You All-In-One Toolkit
        </span>
        <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
          직장인 & 학생을 위한 올인원 웹 툴킷
        </h1>
        <p className="mt-2 text-indigo-100 text-sm sm:text-base max-w-2xl">
          로그인이나 앱 설치 없이 브라우저에서 바로 사용하는 실용적인 도구 모음입니다.
          사다리 게임, 점심 룰렛, 연차·주휴수당·퇴직금 계산기, 학점 계산기까지 간편하게 이용하세요.
        </p>

        {/* 미니 시계 위젯 프리뷰 */}
        <div className="mt-6 inline-flex items-baseline gap-3 rounded-xl bg-black/20 px-5 py-3 backdrop-blur-md">
          <span className="text-xs text-indigo-200">현재 대한민국 시각</span>
          <span className="font-mono text-2xl sm:text-3xl font-bold tracking-wider">
            {time.toLocaleTimeString('ko-KR')}
          </span>
        </div>
      </section>

      {/* 카테고리 1: 바이럴 & 단체 내기/편의 도구 */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
            🎲 단체 내기 & 일상 편의 도구
          </h2>
          <span className="text-xs text-amber-600 font-semibold">인기 바이럴 도구</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/ladder-game"
            className="group rounded-xl border border-indigo-200 bg-indigo-50/40 p-5 shadow-sm transition hover:-translate-y-1 hover:border-indigo-400 hover:shadow-md dark:border-indigo-900 dark:bg-indigo-950/20"
          >
            <div className="text-3xl">🪜</div>
            <h3 className="mt-3 font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
              사다리 타기 게임
            </h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              커피 내기, 발표 순서 정하기! 1:1 매칭 애니메이션
            </p>
          </Link>

          <Link
            to="/lunch-roulette"
            className="group rounded-xl border border-amber-200 bg-amber-50/40 p-5 shadow-sm transition hover:-translate-y-1 hover:border-amber-400 hover:shadow-md dark:border-amber-900 dark:bg-amber-950/20"
          >
            <div className="text-3xl">🎯</div>
            <h3 className="mt-3 font-bold text-slate-900 group-hover:text-amber-600 dark:text-white dark:group-hover:text-amber-400">
              점심 메뉴 추천 룰렛
            </h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              메뉴 선택 장애 해결! 원클릭 회전 룰렛
            </p>
          </Link>

          <Link
            to="/qr-generator"
            className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-indigo-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="text-3xl">📱</div>
            <h3 className="mt-3 font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
              초간단 QR 코드 생성
            </h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              URL, 와이파이 비번 즉시 QR 변환 및 다운로드
            </p>
          </Link>

          <Link
            to="/clock"
            className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-indigo-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="text-3xl">⏰</div>
            <h3 className="mt-3 font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
              세계 시계 & 뽀모도로
            </h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              글로벌 타임존 비교와 25분 집중 타이머
            </p>
          </Link>
        </div>
      </section>

      {/* 카테고리 2: 직장인 & 고단가 계산기 */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
            💼 직장인 & 근로자 필수 계산기
          </h2>
          <span className="text-xs text-emerald-600 font-semibold">100% 무료 정적 연산</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/vacation-calculator"
            className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-indigo-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="text-3xl">🏝️</div>
            <h3 className="mt-3 font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
              연차 일수 & 수당 계산
            </h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              근로기준법 기준 발생 연차와 미사용 수당 산출
            </p>
          </Link>

          <Link
            to="/parttime-calculator"
            className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-emerald-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="text-3xl">⏱️</div>
            <h3 className="mt-3 font-bold text-slate-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
              주휴수당 & 알바 시급
            </h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              2026년 최저시급(10,030원) 및 주휴수당 산출
            </p>
          </Link>

          <Link
            to="/severance-pay-calculator"
            className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="text-3xl">💼</div>
            <h3 className="mt-3 font-bold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
              퇴직금 모의 계산기
            </h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              3개월 급여 기반 1일 평균임금 및 법정 퇴직금
            </p>
          </Link>

          <Link
            to="/salary-calculator"
            className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="text-3xl">💰</div>
            <h3 className="mt-3 font-bold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
              급여 & 실수령액 계산
            </h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              4대 보험 및 세금 공제액 상세 분석과 월 실수령액
            </p>
          </Link>
        </div>
      </section>

      {/* 카테고리 3: 학생 & 취준생 도구 */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
            🎓 학생 & 취준생 필수 툴
          </h2>
          <span className="text-xs text-purple-600 font-semibold">학기·취업 대비</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <Link
            to="/gpa-calculator"
            className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-purple-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="text-3xl">📚</div>
            <h3 className="mt-3 font-bold text-slate-900 group-hover:text-purple-600 dark:text-white dark:group-hover:text-purple-400">
              대학생 학점·평점 계산기
            </h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              4.5 / 4.3 만점 선택, 전공 평점 및 백분율 환산
            </p>
          </Link>

          <Link
            to="/character-counter"
            className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="text-3xl">📝</div>
            <h3 className="mt-3 font-bold text-slate-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
              글자수 & 바이트 세기
            </h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              자소서 및 레포트용 EUC-KR(2바이트) / UTF-8 계산
            </p>
          </Link>

          <Link
            to="/age-calculator"
            className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-rose-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="text-3xl">🎂</div>
            <h3 className="mt-3 font-bold text-slate-900 group-hover:text-rose-600 dark:text-white dark:group-hover:text-rose-400">
              만 나이 & 띠/별자리 계산기
            </h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              만 나이 통일법 공식 나이와 다음 생일 D-Day 확인
            </p>
          </Link>
        </div>
      </section>

      {/* 본문 광고 영역 */}
      <AdBanner format="horizontal-responsive" label="대시보드 추천 스폰서 배너" />
    </div>
  );
};
