import { Link, Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { AdBanner } from '../common/AdBanner';

export const RootLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header />

      {/* 상단 리더보드 광고 영역 (728x90) */}
      <div className="border-b border-slate-200/60 bg-white/40 py-2.5 dark:border-slate-800/60 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4">
          <AdBanner format="leaderboard" label="상단 리더보드 광고" />
        </div>
      </div>

      {/* 메인 2컬럼 레이아웃: 본문 + 사이드바 */}
      <main className="mx-auto flex w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 콘텐츠 영역 */}
          <section className="lg:col-span-8 xl:col-span-9 flex flex-col gap-6">
            <Outlet />
          </section>

          {/* 사이드바 영역 */}
          <aside className="lg:col-span-4 xl:col-span-3 flex flex-col gap-6">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                ⚡ 빠른 도구 바로가기
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                <li>
                  <Link to="/character-counter" className="hover:text-indigo-600 transition">
                    • 자소서 글자수 & 바이트 세기
                  </Link>
                </li>
                <li>
                  <Link to="/salary-calculator" className="hover:text-indigo-600 transition">
                    • 월급 & 연봉 실수령액 계산기
                  </Link>
                </li>
                <li>
                  <Link to="/clock" className="hover:text-indigo-600 transition">
                    • 뽀모도로 25분 집중 타이머
                  </Link>
                </li>
                <li>
                  <Link to="/calendar" className="hover:text-indigo-600 transition">
                    • D-Day 디데이 플래너
                  </Link>
                </li>
                <li>
                  <Link to="/holidays" className="hover:text-indigo-600 transition">
                    • 2026/2027 공휴일 및 연차 팁
                  </Link>
                </li>
              </ul>
            </div>

            {/* 사이드바 스티키 광고 */}
            <div className="sticky top-20 flex flex-col gap-4">
              <AdBanner format="rectangle" label="사이드바 배너 1" />
              <AdBanner format="rectangle" label="사이드바 배너 2" />
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
};
