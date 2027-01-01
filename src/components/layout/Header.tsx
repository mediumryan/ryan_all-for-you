import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { TOOL_CATEGORIES, ALL_TOOLS, KNOWLEDGE_SUBCATEGORIES } from '../../data/tools';
import { JA_TOOLS } from '../../data/jaTools';
import { SearchModal } from '../common/SearchModal';
import { BrandLogo } from '../common/BrandLogo';
import { ThemeToggle } from '../common/ThemeToggle';

export const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* 로고 & 메인 드롭다운 네비게이션 */}
          <div className="flex items-center gap-3 xl:gap-5">
            <NavLink
              to={isJa ? '/ja' : '/'}
              className="group flex shrink-0 items-center transition"
            >
              <BrandLogo />
            </NavLink>

            {/* 데스크톱 그룹화 드롭다운 네비게이션 (일본어 경로에서는 일본어 툴 링크) */}
            {isJa ? (
              <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
                <NavLink
                  to="/ja"
                  end
                  className={({ isActive }) =>
                    `whitespace-nowrap rounded-lg px-2 xl:px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400'
                    }`
                  }
                >
                  🇯🇵 日本語ツール
                </NavLink>
                {JA_TOOLS.map((tool) => (
                  <NavLink
                    key={tool.id}
                    to={tool.path}
                    className={({ isActive }) =>
                      `whitespace-nowrap rounded-lg px-2 xl:px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                        isActive
                          ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400'
                      }`
                    }
                  >
                    {tool.icon} {tool.shortTitle}
                  </NavLink>
                ))}
              </nav>
            ) : (
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-lg px-2 xl:px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400'
                  }`
                }
              >
                홈
              </NavLink>

              {TOOL_CATEGORIES.map((category) => {
                const categoryTools = ALL_TOOLS.filter((t) => t.category === category.key);
                const isOpen = activeDropdown === category.key;

                return (
                  <div
                    key={category.key}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(category.key)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      type="button"
                      className="flex items-center gap-1 whitespace-nowrap rounded-lg px-2 xl:px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition"
                    >
                      <span>{category.icon}</span>
                      <span>{category.label}</span>
                      <span className="text-[10px] text-slate-400">▾</span>
                    </button>

                    {/* 드롭다운 메뉴 레이어 */}
                    {isOpen && (
                      <div className="absolute left-0 top-full w-64 rounded-2xl bg-white p-2 shadow-xl border border-slate-200 dark:bg-slate-900 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-100">
                        <div className="flex items-center justify-between px-2.5 py-1.5 text-[10px] font-bold text-slate-400 tracking-wider">
                          <span>{category.description}</span>
                          {category.key === 'knowledge' && (
                            <Link
                              to="/knowledge"
                              onClick={() => setActiveDropdown(null)}
                              className="shrink-0 text-indigo-600 hover:underline dark:text-indigo-400 ml-2"
                            >
                              전체보기
                            </Link>
                          )}
                        </div>

                        {category.key === 'knowledge' ? (
                          <div className="space-y-2 mt-1">
                            {KNOWLEDGE_SUBCATEGORIES.map((sub) => {
                              const subItems = categoryTools.filter((t) => t.subCategory === sub.key);
                              if (subItems.length === 0) return null;
                              return (
                                <div key={sub.key}>
                                  <div className="px-2.5 py-1 text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                                    <span>{sub.icon}</span>
                                    <span>{sub.label}</span>
                                  </div>
                                  <div className="space-y-0.5">
                                    {subItems.map((tool) => (
                                      <Link
                                        key={tool.id}
                                        to={tool.path}
                                        onClick={() => setActiveDropdown(null)}
                                        className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800 transition"
                                      >
                                        <div className="flex items-center gap-2 min-w-0">
                                          <span>{tool.icon}</span>
                                          <span className="truncate">{tool.title}</span>
                                        </div>
                                        {tool.isHot && (
                                          <span className="shrink-0 rounded bg-rose-100 px-1 text-[9px] font-bold text-rose-600 dark:bg-rose-950 dark:text-rose-400">
                                            HOT
                                          </span>
                                        )}
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="space-y-0.5">
                            {categoryTools.map((tool) => (
                              <Link
                                key={tool.id}
                                to={tool.path}
                                onClick={() => setActiveDropdown(null)}
                                className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800 transition"
                              >
                                <div className="flex items-center gap-2">
                                  <span>{tool.icon}</span>
                                  <span>{tool.title}</span>
                                </div>
                                {tool.isHot && (
                                  <span className="rounded bg-rose-100 px-1 py-0.2 text-[9px] font-bold text-rose-600 dark:bg-rose-950 dark:text-rose-400">
                                    HOT
                                  </span>
                                )}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              <NavLink
                to="/guides"
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-lg px-2 xl:px-2.5 py-1.5 text-xs font-semibold transition-colors ${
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

          {/* 우측 검색 버튼 & 테마 토글 & JA/KO 전환 & 모바일 햄버거 토글 */}
          <div className="flex items-center gap-2">
            {!isJa && (
              <button
                onClick={() => setIsSearchOpen(true)}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-100/80 px-3.5 py-1.5 text-xs text-slate-500 hover:border-indigo-300 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 transition"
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
              className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 px-2.5 py-1.5 text-xs font-bold text-slate-600 transition hover:border-indigo-300 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {isJa ? '🇰🇷 KO' : '🇯🇵 JA'}
            </Link>

            {/* 모바일 메뉴 버튼 */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              ☰
            </button>
          </div>
        </div>

        {/* 모바일 전체 카테고리 드로어 */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 space-y-4 max-h-[75vh] overflow-y-auto">
            {isJa ? (
              <>
                <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                  <Link
                    to="/ja"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
                  >
                    🇯🇵 日本語ツール一覧
                  </Link>
                  <Link
                    to="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    🇰🇷 韓国語版トップ
                  </Link>
                </div>
                <div className="space-y-1.5">
                  <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                    <span>🧰</span>
                    <span>日本語の無料ツール</span>
                  </div>
                  <div className="grid grid-cols-1 gap-1.5 pl-2">
                    {JA_TOOLS.map((tool) => (
                      <Link
                        key={tool.id}
                        to={tool.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className="rounded-lg p-1.5 text-xs text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        {tool.icon} {tool.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </>
            ) : (
            <>
            <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
              <Link
                to="/guides"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
              >
                📚 실전 가이드
              </Link>
              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                서비스 소개
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                문의하기
              </Link>
            </div>
            {TOOL_CATEGORIES.map((category) => {
              const categoryTools = ALL_TOOLS.filter((t) => t.category === category.key);
              return (
                <div key={category.key} className="space-y-1.5">
                  <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                    <span>{category.icon}</span>
                    <span>{category.label}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 pl-2">
                    {categoryTools.map((tool) => (
                      <Link
                        key={tool.id}
                        to={tool.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className="rounded-lg p-1.5 text-xs text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        {tool.icon} {tool.title}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
            </>
            )}
          </div>
        )}
      </header>

      {/* 검색 모달 */}
      <SearchModal isOpen={isSearchOpen && !isJa} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};
