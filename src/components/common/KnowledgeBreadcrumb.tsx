import { Link } from 'react-router-dom';
import { KNOWLEDGE_SUBCATEGORIES, type KnowledgeSubCategory } from '../../data/tools';

interface KnowledgeBreadcrumbProps {
  subCategory: KnowledgeSubCategory;
  title: string;
}

export const KnowledgeBreadcrumb = ({ subCategory, title }: KnowledgeBreadcrumbProps) => {
  const encodedCategory = encodeURIComponent(subCategory);

  return (
    <nav aria-label="경로 탐색" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
      <Link to="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">
        홈
      </Link>
      <span aria-hidden="true">/</span>
      <Link to="/knowledge" className="hover:text-indigo-600 dark:hover:text-indigo-400 font-medium">
        📖 알쓸지식
      </Link>
      <span aria-hidden="true">/</span>
      <Link
        to={`/knowledge?category=${encodedCategory}`}
        className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-bold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300"
      >
        {KNOWLEDGE_SUBCATEGORIES.find((s) => s.key === subCategory)?.icon ?? '📖'} {subCategory}
      </Link>
      <span aria-hidden="true" className="hidden sm:inline">/</span>
      <span className="hidden sm:inline truncate max-w-[220px] text-slate-400">{title}</span>
    </nav>
  );
};
