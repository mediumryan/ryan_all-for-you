import { Link } from 'react-router-dom';
import { BrandLogo } from '../common/BrandLogo';

export const Footer = () => {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link to="/" className="group transition">
              <BrandLogo iconSize="sm" />
            </Link>
            <p className="text-xs text-slate-500 dark:text-slate-400 text-center md:text-left">
              대한민국 직장인과 학생을 위한 40종 무료 웹 도구 & 실전 생활·금융 가이드 허브
            </p>
          </div>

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
        </div>
      </div>
    </footer>
  );
};
