import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { AdBanner } from '../common/AdBanner';

export const RootLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header />

      {/* 상단 리더보드 광고 영역 (데스크톱 최적화: 728x90) */}
      <div className="border-b border-slate-200/60 bg-white/40 py-2.5 dark:border-slate-800/60 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4">
          <AdBanner format="leaderboard" label="상단 리더보드 광고" />
        </div>
      </div>

      {/* 메인 2컬럼 레이아웃: 콘텐츠(본문) + 우측 고정/스티키 사이드바 광고/유틸리티 */}
      <main className="mx-auto flex w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 주요 콘텐츠 영역 (8~9 그리드) */}
          <section className="lg:col-span-8 xl:col-span-9 flex flex-col gap-6">
            <Outlet />
          </section>

          {/* 사이드바 영역 (3~4 그리드: 스티키 배너 및 퀵 위젯) */}
          <aside className="lg:col-span-4 xl:col-span-3 flex flex-col gap-6">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                ⚡ 빠른 도구 바로가기
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <li>• 전체화면 디지털 시계</li>
                <li>• 오늘부터 목표일까지 D-Day 계산</li>
                <li>• 2026/2027 연간 공휴일 및 황금연휴</li>
              </ul>
            </div>

            {/* 사이드바 스티키 광고 (AdSense 체류 시간 및 클릭률이 가장 높은 300x600 또는 300x250) */}
            <div className="sticky top-20 flex flex-col gap-4">
              <AdBanner format="rectangle" label="사이드바 광고 1" />
              <AdBanner format="rectangle" label="사이드바 광고 2" />
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
};
