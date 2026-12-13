import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

type MilitaryBranch = 'army' | 'navy' | 'airforce' | 'social';

interface BranchConfig {
  label: string;
  months: number;
  icon: string;
}

const BRANCHES: Record<MilitaryBranch, BranchConfig> = {
  army: { label: '육군 / 해병대 / 카투사', months: 18, icon: '🪖' },
  navy: { label: '해군 / 해양경찰', months: 20, icon: '⚓' },
  airforce: { label: '공군', months: 21, icon: '✈️' },
  social: { label: '사회복무요원 (공익)', months: 21, icon: '🏢' },
};

export const MilitaryCalculatorPage = () => {
  const [branch, setBranch] = useState<MilitaryBranch>('army');
  const [enlistDate, setEnlistDate] = useState<string>('2025-06-01');

  const config = BRANCHES[branch];

  // 전역일 계산 (입대일 + 개월 수 - 1일)
  const calculateDischarge = (dateStr: string, months: number): Date => {
    const date = new Date(dateStr);
    date.setMonth(date.getMonth() + months);
    date.setDate(date.getDate() - 1);
    return date;
  };

  const enlist = new Date(enlistDate);
  enlist.setHours(0, 0, 0, 0);

  const discharge = calculateDischarge(enlistDate, config.months);
  discharge.setHours(0, 0, 0, 0);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // 일수 계산
  const totalDays = Math.max(1, Math.round((discharge.getTime() - enlist.getTime()) / (1000 * 60 * 60 * 24)) + 1);
  const servedDays = Math.max(0, Math.round((today.getTime() - enlist.getTime()) / (1000 * 60 * 60 * 24)) + 1);
  const remainingDays = Math.max(0, Math.round((discharge.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));

  // 복무율 (%)
  let progressPercent = (servedDays / totalDays) * 100;
  progressPercent = Math.min(100, Math.max(0, progressPercent));

  // 날짜 포맷
  const formatDate = (d: Date) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const dayOfWeek = ['일', '월', '화', '수', '목', '금', '토'][d.getDay()];
    return `${year}년 ${month}월 ${day}일 (${dayOfWeek})`;
  };

  // 계급별 진급일 추정 (2개월 / 6개월 / 6개월 / 잔여)
  const getRankDates = () => {
    const privateFirst = new Date(enlist);
    privateFirst.setMonth(privateFirst.getMonth() + 2); // 일병 진급

    const corporal = new Date(privateFirst);
    corporal.setMonth(corporal.getMonth() + 6); // 상병 진급

    const sergeant = new Date(corporal);
    sergeant.setMonth(sergeant.getMonth() + 6); // 병장 진급

    return [
      { rank: '이등병', period: '입대 ~ 2개월', date: formatDate(enlist) },
      { rank: '일등병', period: '2개월 ~ 8개월', date: formatDate(privateFirst) },
      { rank: '상등병', period: '8개월 ~ 14개월', date: formatDate(corporal) },
      { rank: '병장', period: '14개월 ~ 전역', date: formatDate(sergeant) },
    ];
  };

  const ranks = getRankDates();

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            MILITARY SERVICE & DISCHARGE CALCULATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            군대 전역일 & 복무율 계산기
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            육군, 해군, 공군, 해병대, 사회복무요원의 전역일, 남은 일수(D-Day), 계급별 진급일 및 실시간 복무율을 산출합니다.
          </p>
        </div>

        {/* 군종 선택 탭 & 입대일 폼 */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
          {/* 군종 선택 (7 cols) */}
          <div className="md:col-span-7">
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              군종 / 복무 형태
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(Object.keys(BRANCHES) as MilitaryBranch[]).map((key) => {
                const b = BRANCHES[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setBranch(key)}
                    className={`rounded-xl p-2.5 text-center border transition ${
                      branch === key
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-800 font-bold dark:bg-emerald-950/60 dark:border-emerald-500 dark:text-emerald-300 shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    <span className="text-xl">{b.icon}</span>
                    <div className="text-xs mt-1 truncate">{b.label.split('/')[0]}</div>
                    <div className="text-[10px] text-slate-400">{b.months}개월</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 입대일 선택 (5 cols) */}
          <div className="md:col-span-5">
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              입대일 (복무 시작일)
            </label>
            <input
              type="date"
              value={enlistDate}
              onChange={(e) => setEnlistDate(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
            />
          </div>
        </div>

        {/* 메인 전역일 & 복무율 대시보드 */}
        <div className="mt-8 rounded-3xl bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 p-6 sm:p-8 text-white shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-wider text-emerald-200 font-semibold">
                예상 전역일 ({config.months}개월 복무)
              </span>
              <div className="mt-1 text-2xl sm:text-4xl font-black text-white">
                {formatDate(discharge)}
              </div>
            </div>

            <div className="rounded-2xl bg-black/20 backdrop-blur-md px-5 py-3 text-center border border-white/10">
              <span className="text-xs font-medium text-emerald-200">전역까지</span>
              <div className="font-mono text-3xl sm:text-4xl font-black text-amber-300">
                {remainingDays > 0 ? `D-${remainingDays}` : '전역 완료 🎉'}
              </div>
            </div>
          </div>

          {/* 실시간 프로그레스 바 */}
          <div className="mt-8">
            <div className="flex justify-between text-xs font-bold text-emerald-100 mb-2">
              <span>복무 진척도</span>
              <span className="font-mono text-sm text-amber-300">{progressPercent.toFixed(2)}%</span>
            </div>

            <div className="h-4 w-full rounded-full bg-black/30 overflow-hidden p-0.5 border border-white/20">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-300 transition-all duration-500 shadow"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="mt-3 flex justify-between text-[11px] text-emerald-200 font-mono">
              <span>복무일수: {servedDays}일</span>
              <span>총 복무기간: {totalDays}일</span>
            </div>
          </div>
        </div>

        {/* 계급별 진급일 테이블 */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="bg-slate-50 px-5 py-3.5 border-b border-slate-200 dark:bg-slate-800/80 dark:border-slate-700">
            <h3 className="text-xs font-bold uppercase text-slate-700 dark:text-slate-200">
              계급별 예상 진급 일정표
            </h3>
          </div>
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 dark:bg-slate-800/40 dark:text-slate-400">
              <tr>
                <th className="px-5 py-2.5">계급</th>
                <th className="px-5 py-2.5">복무 기간</th>
                <th className="px-5 py-2.5">진급 예정일</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {ranks.map((r, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                  <td className="px-5 py-3 font-bold text-emerald-600 dark:text-emerald-400">{r.rank}</td>
                  <td className="px-5 py-3 text-slate-500">{r.period}</td>
                  <td className="px-5 py-3 font-mono font-medium">{r.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ToolGuideArticle toolId="military" />

      <AdBanner format="horizontal-responsive" label="전역일 계산기 하단 배너" />
    </div>
  );
};
