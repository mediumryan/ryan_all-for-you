import { Link, useLocation } from 'react-router-dom';
import { BrandLogo } from '../common/BrandLogo';
import { ALL_TOOLS } from '../../data/tools';

export const Footer = () => {
  const location = useLocation();
  const isJa = location.pathname === '/ja' || location.pathname.startsWith('/ja/');

  return (
    <footer className="mt-16 border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link to={isJa ? '/ja' : '/'} className="group transition">
              <BrandLogo iconSize="sm" />
            </Link>
            <p className="text-xs text-slate-500 dark:text-slate-400 text-center md:text-left">
              {isJa
                ? '日本の暮らしとお金のための無料計算ツール5選（ふるさと納税・手取り・消費税・年収の壁・新NISA）'
                : `대한민국 직장인과 학생을 위한 ${ALL_TOOLS.length}종 무료 웹 도구 & 실전 생활·금융 가이드 허브`}
            </p>
          </div>

          {isJa ? (
            <nav
              aria-label="フッターメニュー"
              className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400"
            >
              <Link to="/ja" className="hover:text-slate-900 dark:hover:text-slate-200 transition">
                日本語ツール一覧
              </Link>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">|</span>
              <Link to="/" className="hover:text-slate-900 dark:hover:text-slate-200 transition">
                韓国語版トップ
              </Link>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">|</span>
              <a
                href="mailto:contact@afyneed.com"
                className="hover:text-slate-900 dark:hover:text-slate-200 transition"
              >
                お問い合わせ
              </a>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">|</span>
              <Link to="/privacy" className="hover:text-slate-900 dark:hover:text-slate-200 transition">
                プライバシーポリシー（韓国語）
              </Link>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">|</span>
              <span>© {new Date().getFullYear()} All For You.</span>
            </nav>
          ) : (
            <nav aria-label="푸터 메뉴" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
              <Link to="/about" className="hover:text-slate-900 dark:hover:text-slate-200 transition">
                서비스 소개
              </Link>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">|</span>
              <Link to="/guides" className="hover:text-slate-900 dark:hover:text-slate-200 transition">
                활용 가이드
              </Link>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">|</span>
              <Link to="/contact" className="hover:text-slate-900 dark:hover:text-slate-200 transition">
                문의·오류제보
              </Link>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">|</span>
              <Link to="/terms" className="hover:text-slate-900 dark:hover:text-slate-200 transition">
                이용약관
              </Link>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">|</span>
              <Link to="/privacy" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
                개인정보처리방침
              </Link>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">|</span>
              <Link to="/holidays" className="hover:text-slate-900 dark:hover:text-slate-200 transition">
                공휴일 안내
              </Link>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">|</span>
              <span>© {new Date().getFullYear()} All For You.</span>
            </nav>
          )}
        </div>
      </div>
    </footer>
  );
};
