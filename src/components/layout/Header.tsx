import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { SearchModal } from '../common/SearchModal';
import { BrandLogo } from '../common/BrandLogo';
import { ThemeToggle } from '../common/ThemeToggle';
import { NavigationDrawer } from './NavigationDrawer';

export const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // /ja 경로에서는 일본어 툴 메뉴와 JA↔KO 전환 링크를 보여준다
  const location = useLocation();
  const isJa = location.pathname === '/ja' || location.pathname.startsWith('/ja/');

  // Ctrl+K / Cmd+K 단축키 리스너
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isJa) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isJa]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* 좌측: 사이드바 토글 버튼 & 로고 & 핵심 대분류 */}
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-4">
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-expanded={isDrawerOpen}
              aria-label={isJa ? 'メニューを開く' : '전체 카테고리 메뉴 열기'}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-bold text-slate-700 hover:border-indigo-300 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 transition"
            >
              <span className="text-sm leading-none">☰</span>
              <span className="hidden sm:inline whitespace-nowrap">{isJa ? 'メニュー' : '전체 메뉴'}</span>
            </button>

            <NavLink
              to={isJa ? '/ja' : '/'}
              className="group flex shrink-0 items-center transition"
            >
              <BrandLogo />
            </NavLink>

            {/* 데스크톱 핵심 대분류 (항상 한 줄 유지) */}
            {isJa ? (
              <nav className="hidden md:flex items-center gap-1">
                <NavLink
                  to="/ja"
                  end
                  className={({ isActive }) =>
                    `whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400'
                    }`
                  }
                >
                  🇯🇵 日本語ツール一覧
                </NavLink>
              </nav>
            ) : (
              <nav className="hidden md:flex items-center gap-1">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400'
                    }`
                  }
                >
                  🏠 홈
                </NavLink>
                <NavLink
                  to="/knowledge"
                  className={({ isActive }) =>
                    `whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400'
                    }`
                  }
                >
                  📖 알쓸지식
                </NavLink>
                <NavLink
                  to="/guides"
                  className={({ isActive }) =>
                    `whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400'
                    }`
                  }
                >
                  📚 가이드
                </NavLink>
              </nav>
            )}
          </div>

          {/* 우측: 빠른 검색 버튼 & 테마 토글 & JA/KO 전환 */}
          <div className="flex shrink-0 items-center gap-2">
            {!isJa && (
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-slate-100/80 px-3 sm:px-3.5 py-1.5 text-xs text-slate-500 hover:border-indigo-300 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 transition"
              >
                <span>🔍</span>
                <span className="hidden sm:inline">기능 빠른 검색...</span>
                <kbd className="hidden sm:inline-block rounded bg-white px-1.5 py-0.5 text-[10px] font-mono text-slate-400 shadow-sm border border-slate-200 dark:bg-slate-700 dark:border-slate-600">
                  ⌘K
                </kbd>
              </button>
            )}

            {/* 다크/라이트 모드 토글 */}
            <ThemeToggle />

            {/* 일본어/한국어 버전 전환 링크 */}
            <Link
              to={isJa ? '/' : '/ja'}
              title={isJa ? '韓国語版トップページへ' : '日本語版ツールへ'}
              aria-label={isJa ? '韓国語版トップページへ' : '日本語版ツールへ'}
              className="inline-flex shrink-0 whitespace-nowrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 px-2.5 py-1.5 text-xs font-bold text-slate-600 transition hover:border-indigo-300 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {isJa ? '🇰🇷 KO' : '🇯🇵 JA'}
            </Link>
          </div>
        </div>
      </header>

      {/* 좌측 아코디언 사이드바 드로어 */}
      <NavigationDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onOpenSearch={() => setIsSearchOpen(true)}
        isJa={isJa}
      />

      {/* 글로벌 검색 모달 */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};
