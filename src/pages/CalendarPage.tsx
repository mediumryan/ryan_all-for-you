import { useState, useEffect } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

interface DDayItem {
  id: string;
  title: string;
  date: string;
}

// 기본 예시 일정의 "올해의 마지막 날"은 해가 바뀌어도 현재 연도를 따른다
const DEFAULT_ITEMS: DDayItem[] = [
  { id: '1', title: '올해의 마지막 날', date: `${new Date().getFullYear()}-12-31` },
  { id: '2', title: '설날 연휴', date: '2027-02-06' },
];

export const CalendarPage = () => {
  const [items, setItems] = useState<DDayItem[]>(() => {
    const saved = localStorage.getItem('afy_ddays');
    return saved ? JSON.parse(saved) : DEFAULT_ITEMS;
  });

  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');

  useEffect(() => {
    localStorage.setItem('afy_ddays', JSON.stringify(items));
  }, [items]);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDate) return;
    const newItem: DDayItem = {
      id: Date.now().toString(),
      title: newTitle.trim(),
      date: newDate,
    };
    setItems((prev) => [newItem, ...prev]);
    setNewTitle('');
    setNewDate('');
  };

  const handleDeleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const getDiffDays = (targetDateStr: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(targetDateStr);
    target.setHours(0, 0, 0, 0);
    const diffTime = target.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-purple-600 dark:text-purple-400">
            D-DAY PLANNER & COUNTER
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            스마트 D-Day 플래너
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            자격증 시험, 중요한 프로젝트 마감, 휴가, 월급날 등 목표 일정을 등록하고 실시간으로 관리하세요.
          </p>
        </div>

        {/* 새 D-Day 추가 폼 */}
        <form onSubmit={handleAddItem} className="mt-6 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div className="sm:col-span-5">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                목표 일정 이름
              </label>
              <input
                type="text"
                placeholder="예: 정처기 실기 시험, 휴가 출발"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-purple-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <div className="sm:col-span-4">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                목표 날짜
              </label>
              <input
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-purple-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
            <div className="sm:col-span-3">
              <button
                type="submit"
                disabled={!newTitle.trim() || !newDate}
                className="w-full rounded-lg bg-purple-600 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-purple-700 disabled:opacity-50 transition"
              >
                + D-Day 등록
              </button>
            </div>
          </div>
        </form>

        {/* D-Day 카드 목록 */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map((item) => {
            const diff = getDiffDays(item.date);
            return (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-purple-300 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-slate-100">{item.title}</h3>
                  <div className="mt-1 text-xs text-slate-500">{item.date}</div>
                </div>

                <div className="flex items-center gap-4">
                  <div
                    className={`font-mono text-2xl font-black ${
                      diff > 0
                        ? 'text-purple-600 dark:text-purple-400'
                        : diff === 0
                        ? 'text-rose-600 animate-pulse'
                        : 'text-slate-400'
                    }`}
                  >
                    {diff > 0 ? `D-${diff}` : diff === 0 ? 'D-Day' : `D+${Math.abs(diff)}`}
                  </div>
                  <button
                    onClick={() => handleDeleteItem(item.id)}
                    className="text-slate-300 hover:text-rose-500 text-sm transition"
                    title="삭제"
                  >
                    ✕
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ToolGuideArticle toolId="calendar" />

      <AdBanner format="horizontal-responsive" label="D-Day 플래너 하단 광고" />
    </div>
  );
};
