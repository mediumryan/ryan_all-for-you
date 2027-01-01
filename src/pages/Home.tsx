import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TOOL_CATEGORIES, ALL_TOOLS, KNOWLEDGE_SUBCATEGORIES } from '../data/tools';
import { AdBanner } from '../components/common/AdBanner';
import { searchTools } from '../utils/search';
import { formatPercent, getStatutoryRates } from '../data/statutoryRegistry';

export const Home = () => {
  const statutory = getStatutoryRates();
  const [time, setTime] = useState(new Date());
  const [searchFilter, setSearchFilter] = useState('');
  const [knowledgeSubFilter, setKnowledgeSubFilter] = useState<string>('all');

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const filteredTools = searchFilter.trim() ? searchTools(searchFilter) : null;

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
          회원가입이나 복잡한 설치 없이 브라우저에서 즉시 실행되는 {ALL_TOOLS.length}종의 실용적인 도구 모음입니다.
          연차·퇴직금·대출 계산부터 한국 달력, 스도쿠, 학점 계산, 이미지 압축까지 간편하게 이용하세요.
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
            {['연차 계산', '월급 실수령액', '사다리 타기', '점심 룰렛', '학점 계산', '이미지 압축', `${statutory.year} 공휴일`, 'QR 코드'].map((keyword) => (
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
            const isKnowledge = category.key === 'knowledge';
            const categoryTools = ALL_TOOLS.filter((t) => {
              if (t.category !== category.key) return false;
              if (isKnowledge && knowledgeSubFilter !== 'all') {
                return t.subCategory === knowledgeSubFilter;
              }
              return true;
            });

            return (
              <section key={category.key} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{category.icon}</span>
                    <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                      {category.label}
                    </h2>
                    {isKnowledge && (
                      <Link
                        to="/knowledge"
                        className="ml-2 rounded-lg bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300"
                      >
                        블로그 보기 →
                      </Link>
                    )}
                  </div>
                  <span className="text-xs text-slate-500">{category.description}</span>
                </div>

                {isKnowledge && (
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setKnowledgeSubFilter('all')}
                      className={`rounded-xl px-3 py-1.5 text-xs font-bold border transition ${
                        knowledgeSubFilter === 'all'
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      전체
                    </button>
                    {KNOWLEDGE_SUBCATEGORIES.map((sub) => (
                      <button
                        key={sub.key}
                        type="button"
                        onClick={() => setKnowledgeSubFilter(sub.key)}
                        className={`rounded-xl px-3 py-1.5 text-xs font-bold border transition ${
                          knowledgeSubFilter === sub.key
                            ? 'border-indigo-600 bg-indigo-600 text-white'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                        }`}
                      >
                        {sub.icon} {sub.label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {categoryTools.map((tool) => (
                    <Link
                      key={tool.id}
                      to={tool.path}
                      className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-indigo-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-3xl">{tool.icon}</span>
                        <div className="flex items-center gap-1.5">
                          {tool.subCategory && (
                            <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                              {tool.subCategory}
                            </span>
                          )}
                          {tool.isHot && (
                            <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-600 dark:bg-rose-950 dark:text-rose-400">
                              HOT 인기
                            </span>
                          )}
                        </div>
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

      {/* 서비스 소개 및 실전 가이드/FAQ 섹션 */}
      <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-6">
        <div className="border-b border-slate-100 pb-4 dark:border-slate-800">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            All For You — 직장인과 학생을 위한 실전 웹 유틸리티 허브
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            All For You(`afyneed.com`)는 급여·세금·금융 계산부터 학업·취업 준비, 일정·달력 관리, 그리고 두뇌 휴식용 미니게임까지 대한민국 사용자 환경과 법령·고시 기준에 맞춰 설계된 무료 웹 서비스입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/40">
            <h3 className="font-bold text-slate-900 dark:text-white">💼 최신 대한민국 법령 반영</h3>
            <p className="mt-1.5 text-slate-600 dark:text-slate-300 leading-relaxed">
              {statutory.year}년 최저임금({statutory.minimumWage.hourly.toLocaleString()}원), 4대 보험 요율(국민연금{' '}
              {formatPercent(statutory.nationalPension.employeeRate)}, 건강보험{' '}
              {formatPercent(statutory.healthInsurance.employeeRate, 3)}), 실업급여 상·하한액, 연말정산 공제율,
              주택 청약 가점 등 변동되는 법령 수치를 정기 점검하여 반영합니다.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/40">
            <h3 className="font-bold text-slate-900 dark:text-white">🔒 개인정보 유출 걱정 제로</h3>
            <p className="mt-1.5 text-slate-600 dark:text-slate-300 leading-relaxed">
              회원가입이 없으며 입력한 급여·자소서·사내 문서 비교·사진 압축 데이터는 서버에 저장되지 않고 브라우저 내부에서만 안전하게 연산됩니다.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/40">
            <h3 className="font-bold text-slate-900 dark:text-white">📚 실전 생활·금융 가이드</h3>
            <p className="mt-1.5 text-slate-600 dark:text-slate-300 leading-relaxed">
              단순 계산 결과뿐 아니라 왜 그런 결과가 나오는지 이해할 수 있도록{' '}
              <Link to="/guides" className="font-bold text-indigo-600 hover:underline dark:text-indigo-400">
                실전 가이드 칼럼
              </Link>
              과 각 도구별 상세 FAQ를 함께 제공합니다.
            </p>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-slate-700 dark:text-slate-200">추천 읽을거리:</span>
          <Link to="/guides/2026-salary-and-tax-guide" className="rounded-lg bg-indigo-50 px-3 py-1 font-semibold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300">
            {statutory.year} 월급 실수령액 & 절세 가이드
          </Link>
          <Link to="/guides/unemployment-benefit-checklist" className="rounded-lg bg-indigo-50 px-3 py-1 font-semibold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300">
            실업급여 수급 조건 총정리
          </Link>
          <Link to="/guides/year-end-tax-card-strategy" className="rounded-lg bg-indigo-50 px-3 py-1 font-semibold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300">
            연말정산 카드 황금비율
          </Link>
          <Link to="/about" className="rounded-lg bg-slate-100 px-3 py-1 font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300">
            서비스 운영 원칙 보기
          </Link>
        </div>
      </article>

      {/* 본문 하단 스폰서 배너 */}
      <AdBanner format="horizontal-responsive" label="대시보드 추천 스폰서 배너" />
    </div>
  );
};
