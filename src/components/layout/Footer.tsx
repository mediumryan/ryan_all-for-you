import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              All For You - 직장인과 학생을 위한 실용 웹 툴킷
            </div>
            <p className="text-xs text-slate-500">
              시계, 타이머, D-Day, 글자수 세기, 급여 실수령액 및 연차 플래너를 무료로 이용하세요.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
            <Link to="/privacy" className="font-semibold text-indigo-600 hover:underline">
              개인정보처리방침
            </Link>
            <span className="text-slate-300">|</span>
            <Link to="/holidays" className="hover:text-slate-900 dark:hover:text-slate-200 transition">
              공휴일 안내
            </Link>
            <span className="text-slate-300">|</span>
            <span>© {new Date().getFullYear()} All For You. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
