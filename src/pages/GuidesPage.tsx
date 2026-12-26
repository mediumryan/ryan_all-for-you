import { Link, useParams } from 'react-router-dom';
import { GUIDE_ARTICLES } from '../data/guides';

export const GuidesPage = () => {
  const { slug } = useParams<{ slug?: string }>();

  // 상세 가이드 뷰
  if (slug) {
    const article = GUIDE_ARTICLES.find((g) => g.slug === slug);

    if (!article) {
      return (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            요청하신 가이드를 찾을 수 없습니다.
          </h1>
          <Link
            to="/guides"
            className="mt-4 inline-block rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white"
          >
            전체 가이드 목록으로 이동
          </Link>
        </div>
      );
    }

    const otherGuides = GUIDE_ARTICLES.filter((g) => g.slug !== slug);

    return (
      <div className="space-y-8">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-6">
          <nav aria-label="경로 탐색" className="text-xs text-slate-500 flex items-center gap-1.5">
            <Link to="/" className="hover:text-indigo-600">홈</Link>
            <span>/</span>
            <Link to="/guides" className="hover:text-indigo-600">실전 가이드</Link>
            <span>/</span>
            <span className="text-slate-700 dark:text-slate-300 font-semibold truncate">{article.category}</span>
          </nav>

          <header className="border-b border-slate-100 pb-6 dark:border-slate-800">
            <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
              {article.category}
            </span>
            <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-snug">
              {article.title}
            </h1>
            <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {article.summary}
            </p>
            <div className="mt-3 flex items-center gap-3 text-xs text-slate-400">
              <span>최종 검수: {article.updatedAt}</span>
              <span>•</span>
              <span>읽는 시간 약 {article.readMinutes}분</span>
            </div>
          </header>

          {/* 본문 섹션 */}
          <div className="space-y-7 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                {section.bullets && (
                  <ul className="list-disc pl-5 space-y-1.5 rounded-xl bg-slate-50 p-4 border border-slate-100 dark:bg-slate-800/40 dark:border-slate-800">
                    {section.bullets.map((b) => (
                      <li key={b} className="text-xs sm:text-sm font-medium">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {section.table && (
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-slate-50 text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header} scope="col" className="px-4 py-3 font-bold whitespace-nowrap">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-2.5 ${cIdx === 0 ? 'font-semibold text-slate-900 dark:text-white whitespace-nowrap' : ''}`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* 연관 계산기 바로가기 */}
          <section className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/30">
            <h2 className="text-sm font-bold text-indigo-950 dark:text-indigo-100 mb-3">
              🔗 이 가이드와 함께 바로 계산해보기
            </h2>
            <div className="flex flex-wrap gap-2">
              {article.relatedTools.map((tool) => (
                <Link
                  key={tool.path}
                  to={tool.path}
                  className="rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-xs font-bold text-white shadow-sm transition"
                >
                  {tool.label} →
                </Link>
              ))}
            </div>
          </section>
        </article>

        {/* 다른 추천 가이드 */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">
            📚 다른 실전 가이드 더 보기
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {otherGuides.slice(0, 4).map((g) => (
              <Link
                key={g.slug}
                to={`/guides/${g.slug}`}
                className="rounded-xl border border-slate-200 p-4 hover:border-indigo-400 transition dark:border-slate-800"
              >
                <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                  {g.category}
                </span>
                <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
                  {g.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // 가이드 허브 목록 뷰
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          ALL FOR YOU EDITORIAL GUIDES
        </span>
        <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          직장인 · 학생 실전 생활 & 금융 가이드
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
          단순 계산 결과만 확인하고 끝내는 것이 아니라, 4대 보험·실업급여·연말정산·청약 가점·근로기준법·환전 수수료의 핵심 원리와 절세 팁까지 체계적으로 이해할 수 있는 실전 칼럼 모음입니다.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {GUIDE_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              to={`/guides/${article.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-5 hover:border-indigo-400 hover:bg-white hover:shadow-md transition dark:border-slate-800 dark:bg-slate-800/30 dark:hover:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    {article.category}
                  </span>
                  <span className="text-slate-400 font-mono">약 {article.readMinutes}분</span>
                </div>
                <h2 className="mt-3 text-base font-extrabold text-slate-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400 leading-snug">
                  {article.title}
                </h2>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                  {article.summary}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-700/60 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                <span>자세히 읽기 →</span>
                <span className="text-[11px] text-slate-400 font-normal">검수 {article.updatedAt}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
