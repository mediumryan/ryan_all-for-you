import { Link, Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { AdBanner } from '../common/AdBanner';
import { SEO } from '../common/SEO';
import { ALL_TOOLS } from '../../data/tools';

export const RootLayout = () => {
  const hotTools = ALL_TOOLS.filter((t) => t.isHot).slice(0, 8);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <SEO />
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
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center justify-between">
                <span>🔥 실시간 인기 도구</span>
                <span className="text-[10px] text-slate-400">HOT</span>
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                {hotTools.map((tool) => (
                  <li key={tool.id}>
                    <Link
                      to={tool.path}
                      className="flex items-center gap-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                    >
                      <span>{tool.icon}</span>
                      <span className="font-medium truncate">{tool.title}</span>
                    </Link>
                  </li>
                ))}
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
