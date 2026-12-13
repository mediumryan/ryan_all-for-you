import { Link } from 'react-router-dom';
import { TOOL_GUIDE_ARTICLES } from '../../data/toolGuides';

interface ToolGuideArticleProps {
  toolId: string;
}

export const ToolGuideArticle = ({ toolId }: ToolGuideArticleProps) => {
  const guide = TOOL_GUIDE_ARTICLES[toolId];
  if (!guide) return null;

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-sm text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 leading-relaxed space-y-6">
      <header className="border-b border-slate-100 pb-4 dark:border-slate-800">
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
          {guide.title}
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          {guide.intro}
        </p>
      </header>

      <section className="space-y-2.5">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          📌 주요 기준 및 활용 포인트
        </h3>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
          {guide.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          ❓ 자주 묻는 질문 (FAQ)
        </h3>
        <div className="space-y-2.5">
          {guide.faqs.map((faq) => (
            <div
              key={faq.q}
              className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
            >
              <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                Q. {faq.q}
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                A. {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {guide.relatedLinks && guide.relatedLinks.length > 0 && (
        <footer className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-slate-500">함께 보기:</span>
          {guide.relatedLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="rounded-lg bg-indigo-50 px-2.5 py-1 font-semibold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300"
            >
              {link.label} →
            </Link>
          ))}
        </footer>
      )}
    </article>
  );
};
