import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ALL_TOOLS, KNOWLEDGE_SUBCATEGORIES } from '../data/tools';
import { AdBanner } from '../components/common/AdBanner';

export const KnowledgeHubPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const [activeSubCat, setActiveSubCat] = useState<string>(initialCat);

  const knowledgePosts = useMemo(
    () => ALL_TOOLS.filter((t) => t.category === 'knowledge'),
    []
  );

  const filteredPosts = useMemo(() => {
    if (activeSubCat === 'all') return knowledgePosts;
    return knowledgePosts.filter((p) => p.subCategory === activeSubCat);
  }, [knowledgePosts, activeSubCat]);

  const handleSelectCategory = (cat: string) => {
    setActiveSubCat(cat);
    if (cat === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-100 pb-6 dark:border-slate-800">
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            ALL FOR YOU KNOWLEDGE BLOG
          </span>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <span>📖</span>
            <span>알쓸지식</span>
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            알아두면 쓸모있는 모든 지식은 여기에! 경제·주식 기초 상식부터 직장인 기초 실무 노하우까지 카테고리별로 깔끔하게 모아보세요.
          </p>
        </div>

        {/* 블로그 카테고리 탭 */}
        <div className="mt-6 flex flex-wrap items-center gap-2" role="tablist" aria-label="알쓸지식 카테고리">
          <button
            type="button"
            role="tab"
            aria-selected={activeSubCat === 'all'}
            onClick={() => handleSelectCategory('all')}
            className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-bold border transition ${
              activeSubCat === 'all'
                ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            전체 ({knowledgePosts.length})
          </button>

          {KNOWLEDGE_SUBCATEGORIES.map((sub) => {
            const count = knowledgePosts.filter((p) => p.subCategory === sub.key).length;
            const selected = activeSubCat === sub.key;
            return (
              <button
                key={sub.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSelectCategory(sub.key)}
                className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-bold border transition flex items-center gap-1.5 ${
                  selected
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <span>{sub.icon}</span>
                <span>{sub.label}</span>
                <span className="opacity-80 font-mono">({count})</span>
              </button>
            );
          })}
        </div>

        {/* 블로그 포스트 카드 리스트 */}
        {filteredPosts.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-10 text-center dark:border-slate-700 dark:bg-slate-800/20">
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
              {activeSubCat} 카테고리에 곧 유익한 읽을거리가 업데이트될 예정입니다.
            </p>
            <button
              type="button"
              onClick={() => handleSelectCategory('all')}
              className="mt-3 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 transition"
            >
              전체 글 보기
            </button>
          </div>
        ) : (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredPosts.map((post) => (
            <Link
              key={post.id}
              to={post.path}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/40 p-5 hover:border-indigo-400 hover:bg-white hover:shadow-md transition dark:border-slate-800 dark:bg-slate-800/30 dark:hover:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    {KNOWLEDGE_SUBCATEGORIES.find((s) => s.key === post.subCategory)?.icon ?? '📖'} {post.subCategory}
                  </span>
                  <span className="text-2xl">{post.icon}</span>
                </div>

                <h2 className="mt-3 text-base font-extrabold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400 leading-snug">
                  {post.title}
                </h2>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {post.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-700/60 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                <span>글 읽어보기 →</span>
                {post.isHot && (
                  <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-600 dark:bg-rose-950 dark:text-rose-400">
                    인기
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
        )}
      </section>

      <AdBanner slotId="knowledge-hub-footer" />
    </div>
  );
};
