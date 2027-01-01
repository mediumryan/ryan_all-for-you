import { Link, Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { AdBanner } from '../common/AdBanner';
import { SEO } from '../common/SEO';
import { ALL_TOOLS } from '../../data/tools';
import { JA_TOOLS } from '../../data/jaTools';
import { getStatutoryRates } from '../../data/statutoryRegistry';

/** 사이드바 가이드 라벨의 연도는 법정 수치 레지스트리 적용 연도를 따른다 */
const STATUTORY_YEAR = getStatutoryRates().year;

export const RootLayout = () => {
  const hotTools = ALL_TOOLS.filter((t) => t.isHot).slice(0, 8);
  const location = useLocation();
  const isJa = location.pathname === '/ja' || location.pathname.startsWith('/ja/');

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <SEO />
      <Header />

      {/* 메인 2컬럼 레이아웃: 본문 + 사이드바 */}
      <main className="mx-auto flex w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 콘텐츠 영역 */}
          <section className="lg:col-span-8 xl:col-span-9 flex flex-col gap-6">
            <Outlet />
          </section>

          {/* 사이드바 영역 */}
          <aside className="lg:col-span-4 xl:col-span-3 flex flex-col gap-6">
            {isJa ? (
              <>
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center justify-between">
                    <span>🇯🇵 日本語ツール</span>
                    <span className="text-[10px] text-slate-400">{JA_TOOLS.length}</span>
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                    {JA_TOOLS.map((tool) => (
                      <li key={tool.id}>
                        <Link
                          to={tool.path}
                          className="flex items-center gap-2 transition hover:text-indigo-600 dark:hover:text-indigo-400"
                        >
                          <span>{tool.icon}</span>
                          <span className="truncate font-medium">{tool.shortTitle}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/ja"
                    className="mt-3 block text-[11px] font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    日本語トップへ →
                  </Link>
                </div>

                <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 text-xs text-indigo-900 dark:border-indigo-900/50 dark:bg-indigo-950/30 dark:text-indigo-200 space-y-2">
                  <div className="font-bold flex items-center gap-1.5">
                    <span>🛡️</span>
                    <span>すべてブラウザ内で計算</span>
                  </div>
                  <p className="leading-relaxed text-[11px] text-indigo-800/90 dark:text-indigo-300/90">
                    入力した年収や金額は外部に送信・保存されません。表示内容は2027年1月時点の税制・料率をもとにした概算です。
                  </p>
                  <Link to="/ja" className="inline-block font-bold text-indigo-700 hover:underline dark:text-indigo-300">
                    ご利用にあたって →
                  </Link>
                </div>

                <AdBanner format="rectangle" label="サイドバー広告" />
              </>
            ) : (
            <>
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

            {/* 사이드바 추천 가이드 & 신뢰 정보 */}
            <div className="sticky top-20 flex flex-col gap-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center justify-between">
                  <span>📚 필수 활용 가이드</span>
                  <Link to="/guides" className="text-[11px] font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
                    전체보기
                  </Link>
                </h3>
                <ul className="mt-3 space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
                  <li>
                    <Link to="/guides/2026-salary-and-tax-guide" className="block hover:text-indigo-600 dark:hover:text-indigo-400 font-medium leading-snug">
                      {STATUTORY_YEAR} 월급 실수령액 & 4대 보험 절세 가이드
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/unemployment-benefit-checklist" className="block hover:text-indigo-600 dark:hover:text-indigo-400 font-medium leading-snug">
                      실업급여 수급 조건 & {STATUTORY_YEAR} 상·하한액 정리
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/year-end-tax-card-strategy" className="block hover:text-indigo-600 dark:hover:text-indigo-400 font-medium leading-snug">
                      연말정산 신용·체크카드 황금비율 공략
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides/housing-subscription-and-rent-guide" className="block hover:text-indigo-600 dark:hover:text-indigo-400 font-medium leading-snug">
                      청약 가점 84점 & 전월세 전환율 체크리스트
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 text-xs text-indigo-900 dark:border-indigo-900/50 dark:bg-indigo-950/30 dark:text-indigo-200 space-y-2">
                <div className="font-bold flex items-center gap-1.5">
                  <span>🛡️</span>
                  <span>100% 브라우저 로컬 안전 처리</span>
                </div>
                <p className="leading-relaxed text-[11px] text-indigo-800/90 dark:text-indigo-300/90">
                  입력하신 급여, 문서, 개인정보는 외부 서버에 저장되지 않으며 대한민국 법령·고시 기준에 맞춰 정기 업데이트됩니다.
                </p>
                <Link to="/about" className="inline-block font-bold text-indigo-700 hover:underline dark:text-indigo-300">
                  운영 원칙 및 검증 기준 보기 →
                </Link>
              </div>

              <AdBanner format="rectangle" label="사이드바 배너 1" />
            </div>
            </>
            )}
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
};
