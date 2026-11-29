import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TOOL_CATEGORIES, ALL_TOOLS } from '../data/tools';
import { AdBanner } from '../components/common/AdBanner';

export const Home = () => {
  const [time, setTime] = useState(new Date());
  const [searchFilter, setSearchFilter] = useState('');

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const filteredTools = searchFilter.trim()
    ? ALL_TOOLS.filter((t) => {
        const q = searchFilter.toLowerCase();
        return (
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.keywords.some((k) => k.toLowerCase().includes(q))
        );
      })
    : null;

  return (
    <div className="space-y-10">
      {/* 히어로 영역 */}
      <section className="rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 p-8 sm:p-10 text-white shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="rounded-full bg-white/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-100 backdrop-blur-sm">
            All For You • All-in-One Utility Hub
          </span>
          <div className="inline-flex items-center gap-2 rounded-xl bg-black/20 px-4 py-1.5 text-xs text-indigo-100 backdrop-blur-md">
            <span>대한민국 표준시</span>
            <span className="font-mono text-base font-bold text-white">
              {time.toLocaleTimeString('ko-KR')}
            </span>
          </div>
        </div>

        <h1 className="mt-5 text-3xl font-extrabold sm:text-4xl lg:text-5xl tracking-tight">
          직장인 & 학생을 위한 올인원 웹 툴킷
        </h1>
        <p className="mt-3 text-indigo-100 text-sm sm:text-base max-w-2xl leading-relaxed">
          회원가입이나 복잡한 설치 없이 브라우저에서 즉시 실행되는 19종의 실용적인 도구 모음입니다.
          연차·퇴직금·대출 계산부터 사다리 게임, 학점 계산, 이미지 압축까지 간편하게 이용하세요.
        </p>

        {/* 메인 인라인 빠른 검색바 */}
        <div className="mt-8 max-w-xl">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400">
              🔍
            </span>
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="원하는 기능을 검색해보세요 (예: 연차, 사다리, 대출, 학점, 환전...)"
              className="w-full rounded-2xl bg-white/95 py-3.5 pl-12 pr-10 text-sm text-slate-900 placeholder-slate-400 shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-300 dark:bg-slate-900/95 dark:text-white dark:focus:ring-indigo-700"
            />
            {searchFilter && (
              <button
                type="button"
                onClick={() => setSearchFilter('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                ✕
              </button>
            )}
          </div>

          {/* 추천 인기 검색어 칩 */}
          <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-medium text-indigo-200 mr-1">인기 검색:</span>
            {['연차 계산', '월급 실수령액', '사다리 타기', '점심 룰렛', '학점 계산', '이미지 압축', '2026 공휴일', 'QR 코드'].map((keyword) => (
              <button
                key={keyword}
                type="button"
                onClick={() => setSearchFilter(keyword)}
                className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-white/25 active:scale-95"
              >
                {keyword}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 검색 결과가 있을 때 */}
      {filteredTools && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              🔍 '{searchFilter}' 검색 결과 ({filteredTools.length}개)
            </h2>
            <button
              onClick={() => setSearchFilter('')}
              className="text-xs text-indigo-600 hover:underline"
            >
              전체 카테고리 보기
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTools.map((tool) => (
              <Link
                key={tool.id}
                to={tool.path}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-indigo-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{tool.icon}</span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                    {tool.categoryLabel}
                  </span>
                </div>
                <h3 className="mt-3 font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                  {tool.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {tool.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 전체 그룹화 카테고리별 그리드 */}
      {!filteredTools && (
        <div className="space-y-12">
          {TOOL_CATEGORIES.map((category) => {
            const categoryTools = ALL_TOOLS.filter((t) => t.category === category.key);

            return (
              <section key={category.key} className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200/80 pb-3 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{category.icon}</span>
                    <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                      {category.label}
                    </h2>
                  </div>
                  <span className="text-xs text-slate-500">{category.description}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {categoryTools.map((tool) => (
                    <Link
                      key={tool.id}
                      to={tool.path}
                      className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-indigo-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-3xl">{tool.icon}</span>
                        {tool.isHot && (
                          <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-600 dark:bg-rose-950 dark:text-rose-400">
                            HOT 인기
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3 font-bold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                        {tool.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {tool.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* 본문 하단 스폰서 배너 */}
      <AdBanner format="horizontal-responsive" label="대시보드 추천 스폰서 배너" />
    </div>
  );
};
