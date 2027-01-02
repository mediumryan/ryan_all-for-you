import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ALL_TOOLS, KNOWLEDGE_SUBCATEGORIES, TOOL_CATEGORIES } from '../../data/tools';
import { JA_TOOLS } from '../../data/jaTools';
import { BrandLogo } from '../common/BrandLogo';

interface NavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
  isJa: boolean;
}

export const NavigationDrawer = ({
  isOpen,
  onClose,
  onOpenSearch,
  isJa,
}: NavigationDrawerProps) => {
  const { pathname } = useLocation();
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  const matchedTool = ALL_TOOLS.find((t) => t.path === pathname);
  const activeGroupKey = matchedTool
    ? matchedTool.category === 'knowledge' && matchedTool.subCategory
      ? `knowledge:${matchedTool.subCategory}`
      : `tool:${matchedTool.category}`
    : null;

  // Esc 키로 닫기
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isGroupExpanded = (key: string) =>
    openGroups[key] !== undefined ? openGroups[key] : key === activeGroupKey;

  const toggleGroup = (key: string) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !isGroupExpanded(key) }));
  };

  const utilityCategories = TOOL_CATEGORIES.filter((c) => c.key !== 'knowledge');
  const knowledgeTools = ALL_TOOLS.filter((t) => t.category === 'knowledge');

  return (
    <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="전체 메뉴">
      {/* 반투명 백드롭 */}
      <div
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* 좌측 사이드바 패널 */}
      <aside className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col border-r border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        {/* 상단 헤더 */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 px-4 dark:border-slate-800">
          <Link to={isJa ? '/ja' : '/'} onClick={onClose} className="flex items-center">
            <BrandLogo />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="메뉴 닫기"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white transition"
          >
            ✕
          </button>
        </div>

        {/* 사이드바 본문 (세로 스크롤) */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {!isJa && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSearch();
              }}
              className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-500 hover:border-indigo-300 hover:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 transition"
            >
              <span className="flex items-center gap-2">
                <span>🔍</span>
                <span>도구 · 지식 빠른 검색...</span>
              </span>
              <kbd className="rounded bg-white px-1.5 py-0.5 text-[10px] font-mono text-slate-400 border border-slate-200 dark:bg-slate-700 dark:border-slate-600">
                ⌘K
              </kbd>
            </button>
          )}

          {isJa ? (
            <div className="space-y-2">
              <Link
                to="/ja"
                onClick={onClose}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-bold transition ${
                  pathname === '/ja'
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <span>🇯🇵</span>
                <span>日本語ツール一覧</span>
              </Link>

              <div className="pt-2">
                <div className="px-3 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  ツール一覧 ({JA_TOOLS.length})
                </div>
                <div className="space-y-1">
                  {JA_TOOLS.map((tool) => {
                    const active = pathname === tool.path;
                    return (
                      <Link
                        key={tool.id}
                        to={tool.path}
                        onClick={onClose}
                        className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-medium transition ${
                          active
                            ? 'bg-indigo-50 text-indigo-700 font-bold dark:bg-indigo-950/60 dark:text-indigo-300'
                            : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span>{tool.icon}</span>
                          <span className="truncate">{tool.shortTitle}</span>
                        </span>
                        <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                          {tool.category}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* 주요 바로가기 */}
              <div className="space-y-1">
                {[
                  { to: '/', icon: '🏠', label: '홈' },
                  { to: '/knowledge', icon: '📖', label: '알쓸지식 블로그 전체보기' },
                  { to: '/guides', icon: '📚', label: '실전 생활·금융 가이드' },
                ].map((item) => {
                  const active = pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={onClose}
                      className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                        active
                          ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span>{item.icon}</span>
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>

              {/* 실용 도구 카테고리 아코디언 */}
              <div className="space-y-1">
                <div className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  실용 도구 &amp; 놀이터
                </div>
                {utilityCategories.map((cat) => {
                  const groupKey = `tool:${cat.key}`;
                  const items = ALL_TOOLS.filter((t) => t.category === cat.key);
                  const isExpanded = isGroupExpanded(groupKey);

                  return (
                    <div key={cat.key} className="rounded-xl">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => toggleGroup(groupKey)}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 transition"
                      >
                        <span className="flex items-center gap-2">
                          <span>{cat.icon}</span>
                          <span>{cat.label}</span>
                          <span className="text-[10px] font-normal text-slate-400">({items.length})</span>
                        </span>
                        <span className="text-[10px] text-slate-400">{isExpanded ? '▴' : '▾'}</span>
                      </button>

                      {isExpanded && (
                        <div className="mt-0.5 space-y-0.5 pl-4">
                          {items.map((tool) => {
                            const active = pathname === tool.path;
                            return (
                              <Link
                                key={tool.id}
                                to={tool.path}
                                onClick={onClose}
                                className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs transition ${
                                  active
                                    ? 'bg-indigo-50 font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                                }`}
                              >
                                <span className="flex items-center gap-2 min-w-0">
                                  <span>{tool.icon}</span>
                                  <span className="truncate">{tool.title}</span>
                                </span>
                                {tool.isHot && (
                                  <span className="shrink-0 rounded bg-rose-100 px-1 text-[9px] font-bold text-rose-600 dark:bg-rose-950 dark:text-rose-400">
                                    HOT
                                  </span>
                                )}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* 알쓸지식 서브카테고리 아코디언 */}
              <div className="space-y-1">
                <div className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  알쓸지식 카테고리
                </div>
                {KNOWLEDGE_SUBCATEGORIES.map((sub) => {
                  const groupKey = `knowledge:${sub.key}`;
                  const items = knowledgeTools.filter((t) => t.subCategory === sub.key);
                  if (items.length === 0) return null;
                  const isExpanded = isGroupExpanded(groupKey);

                  return (
                    <div key={sub.key} className="rounded-xl">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => toggleGroup(groupKey)}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 transition"
                      >
                        <span className="flex items-center gap-2">
                          <span>{sub.icon}</span>
                          <span>{sub.label}</span>
                          <span className="text-[10px] font-normal text-slate-400">({items.length})</span>
                        </span>
                        <span className="text-[10px] text-slate-400">{isExpanded ? '▴' : '▾'}</span>
                      </button>

                      {isExpanded && (
                        <div className="mt-0.5 space-y-0.5 pl-4">
                          {items.map((tool) => {
                            const active = pathname === tool.path;
                            return (
                              <Link
                                key={tool.id}
                                to={tool.path}
                                onClick={onClose}
                                className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs transition ${
                                  active
                                    ? 'bg-indigo-50 font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                                }`}
                              >
                                <span className="flex items-center gap-2 min-w-0">
                                  <span>{tool.icon}</span>
                                  <span className="truncate">{tool.title}</span>
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* 사이드바 하단 링크 */}
        <div className="shrink-0 border-t border-slate-200 p-3 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 px-1">
            {isJa ? (
              <Link to="/" onClick={onClose} className="font-bold text-indigo-600 hover:underline dark:text-indigo-400">
                🇰🇷 韓国語版トップへ
              </Link>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/about" onClick={onClose} className="hover:text-slate-800 dark:hover:text-slate-200">
                  소개
                </Link>
                <Link to="/contact" onClick={onClose} className="hover:text-slate-800 dark:hover:text-slate-200">
                  문의
                </Link>
                <Link to="/privacy" onClick={onClose} className="hover:text-slate-800 dark:hover:text-slate-200">
                  개인정보
                </Link>
              </div>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
};
