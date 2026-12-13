import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

export const HousingSubscriptionPage = () => {
  // 1. 무주택 기간 (0: 유주택/만30세미만 미혼, 1: 1년미만(2점), 2: 1~2년(4점) ... 15: 15년이상(32점))
  const [homelessYears, setHomelessYears] = useState<number>(5);

  // 2. 부양가족 수 (본인 제외 0~6명 이상)
  const [dependentsCount, setDependentsCount] = useState<number>(2);

  // 3. 청약통장 가입기간 (0: 6개월미만(1점), 1: 6개월~1년(2점) ... 15: 15년이상(17점))
  const [savingsYears, setSavingsYears] = useState<number>(6);

  // 무주택 기간 점수 계산 (최대 32점)
  const getHomelessScore = (val: number): number => {
    if (val === 0) return 0; // 유주택자
    if (val === 1) return 2; // 1년 미만
    return Math.min(32, val * 2);
  };

  // 부양가족 점수 계산 (기본 5점 + 1인당 5점, 최대 35점)
  const getDependentsScore = (count: number): number => {
    return Math.min(35, 5 + count * 5);
  };

  // 통장 가입기간 점수 계산 (최대 17점)
  const getSavingsScore = (val: number): number => {
    if (val === 0) return 1; // 6개월 미만
    if (val === 1) return 2; // 6개월 이상 1년 미만
    return Math.min(17, val + 2);
  };

  const homelessScore = getHomelessScore(homelessYears);
  const dependentsScore = getDependentsScore(dependentsCount);
  const savingsScore = getSavingsScore(savingsYears);

  const totalScore = homelessScore + dependentsScore + savingsScore;

  // 점수대별 청약 당첨 경쟁력 분석
  const getCompetitiveness = (score: number) => {
    if (score >= 70) {
      return {
        level: '최상위 경쟁력',
        badgeColor: 'bg-emerald-500',
        desc: '서울 강남 3구, 용산 등 주요 규제지역 및 초인기 대단지 일반공급 당첨권입니다.',
      };
    }
    if (score >= 60) {
      return {
        level: '상위 경쟁력',
        badgeColor: 'bg-blue-500',
        desc: '서울 주요 재개발/재건축 및 수도권 인기 택지지구(과천, 판교, 하남 등) 당첨권입니다.',
      };
    }
    if (score >= 45) {
      return {
        level: '중위 경쟁력',
        badgeColor: 'bg-amber-500',
        desc: '서울 외곽 및 수도권 주요 역세권 신축 아파트 선별 청약을 노려볼 만한 점수대입니다.',
      };
    }
    return {
      level: '추첨제/특공 권장',
      badgeColor: 'bg-slate-500',
      desc: '가점제보다는 신혼부부/생애최초 특별공급이나 전용 85㎡ 초과 추첨제 물량을 공략하는 것이 유리합니다.',
    };
  };

  const comp = getCompetitiveness(totalScore);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
            HOUSING SUBSCRIPTION SCORE CALCULATOR
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            주택 청약 가점 계산기 (84점 만점)
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            한국부동산원 청약홈 기준 3대 항목(무주택 기간, 부양가족 수, 통장 가입기간)으로 나의 정확한 청약 가점을 판정합니다.
          </p>
        </div>

        {/* 종합 점수 게이지 대시보드 */}
        <div className="mt-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 p-6 sm:p-8 text-white shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="text-xs text-indigo-300 font-medium">나의 총 청약 가점</span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-5xl sm:text-6xl font-black font-mono text-white">
                  {totalScore}
                </span>
                <span className="text-xl text-slate-400 font-medium font-mono">/ 84점 만점</span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className={`inline-block h-2.5 w-2.5 rounded-full ${comp.badgeColor}`}></span>
                <span className="text-sm font-bold text-slate-200">{comp.level}</span>
              </div>
              <p className="mt-1 text-xs text-slate-300/90 max-w-md">{comp.desc}</p>
            </div>

            {/* 항목별 점수 브레이크다운 */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 border-t sm:border-t-0 sm:border-l border-slate-700/80 pt-4 sm:pt-0 sm:pl-6 text-center">
              <div>
                <span className="text-[11px] text-slate-400">무주택 기간</span>
                <div className="mt-1 text-xl font-bold font-mono text-rose-300">{homelessScore}점</div>
                <span className="text-[10px] text-slate-500">최대 32점</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-400">부양가족 수</span>
                <div className="mt-1 text-xl font-bold font-mono text-amber-300">{dependentsScore}점</div>
                <span className="text-[10px] text-slate-500">최대 35점</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-400">통장 가입기간</span>
                <div className="mt-1 text-xl font-bold font-mono text-emerald-300">{savingsScore}점</div>
                <span className="text-[10px] text-slate-500">최대 17점</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3대 평가 기준 선택 영역 */}
        <div className="mt-8 space-y-6">
          {/* 1. 무주택 기간 */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/30">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">1</span>
                  <span>무주택 기간 (만 30세 이상 또는 혼인신고일 기준)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  만 30세 미만 미혼자는 무주택 기간으로 인정되지 않습니다 (0점).
                </p>
              </div>
              <span className="text-sm font-bold text-rose-600 dark:text-rose-400 font-mono">
                {homelessScore}점
              </span>
            </div>

            <select
              value={homelessYears}
              onChange={(e) => setHomelessYears(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:outline-none focus:border-rose-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value={0}>유주택자 또는 만 30세 미만 미혼 무주택자 (0점)</option>
              <option value={1}>1년 미만 무주택 (2점)</option>
              <option value={2}>1년 이상 ~ 2년 미만 (4점)</option>
              <option value={3}>2년 이상 ~ 3년 미만 (6점)</option>
              <option value={4}>3년 이상 ~ 4년 미만 (8점)</option>
              <option value={5}>4년 이상 ~ 5년 미만 (10점)</option>
              <option value={6}>5년 이상 ~ 6년 미만 (12점)</option>
              <option value={7}>6년 이상 ~ 7년 미만 (14점)</option>
              <option value={8}>7년 이상 ~ 8년 미만 (16점)</option>
              <option value={9}>8년 이상 ~ 9년 미만 (18점)</option>
              <option value={10}>9년 이상 ~ 10년 미만 (20점)</option>
              <option value={11}>10년 이상 ~ 11년 미만 (22점)</option>
              <option value={12}>11년 이상 ~ 12년 미만 (24점)</option>
              <option value={13}>12년 이상 ~ 13년 미만 (26점)</option>
              <option value={14}>13년 이상 ~ 14년 미만 (28점)</option>
              <option value={15}>14년 이상 ~ 15년 미만 (30점)</option>
              <option value={16}>15년 이상 무주택 (최고점 32점)</option>
            </select>
          </div>

          {/* 2. 부양가족 수 */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/30">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-white">2</span>
                  <span>부양가족 수 (본인 제외 주민등록등본 등재 가족)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  배우자, 3년 이상 등재된 직계존속(부모/조부모), 미혼 자녀 등이 해당됩니다.
                </p>
              </div>
              <span className="text-sm font-bold text-amber-600 dark:text-amber-400 font-mono">
                {dependentsScore}점
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
              {[0, 1, 2, 3, 4, 5, 6].map((count) => (
                <button
                  key={count}
                  onClick={() => setDependentsCount(count)}
                  className={`rounded-xl py-2.5 text-xs font-bold transition flex flex-col items-center ${
                    dependentsCount === count
                      ? 'bg-amber-500 text-white shadow-md'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
                  }`}
                >
                  <span>{count === 6 ? '6명 이상' : `${count}명`}</span>
                  <span className="text-[10px] opacity-80">{5 + count * 5}점</span>
                </button>
              ))}
            </div>
          </div>

          {/* 3. 청약통장 가입기간 */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/30">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-white">3</span>
                  <span>입주자저축(청약통장) 가입기간</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  청약종합통장 가입일로부터 청약 공고일까지의 유지 기간입니다.
                </p>
              </div>
              <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                {savingsScore}점
              </span>
            </div>

            <select
              value={savingsYears}
              onChange={(e) => setSavingsYears(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value={0}>6개월 미만 (1점)</option>
              <option value={1}>6개월 이상 ~ 1년 미만 (2점)</option>
              <option value={2}>1년 이상 ~ 2년 미만 (3점)</option>
              <option value={3}>2년 이상 ~ 3년 미만 (4점)</option>
              <option value={4}>3년 이상 ~ 4년 미만 (5점)</option>
              <option value={5}>4년 이상 ~ 5년 미만 (6점)</option>
              <option value={6}>5년 이상 ~ 6년 미만 (7점)</option>
              <option value={7}>6년 이상 ~ 7년 미만 (8점)</option>
              <option value={8}>7년 이상 ~ 8년 미만 (9점)</option>
              <option value={9}>8년 이상 ~ 9년 미만 (10점)</option>
              <option value={10}>9년 이상 ~ 10년 미만 (11점)</option>
              <option value={11}>10년 이상 ~ 11년 미만 (12점)</option>
              <option value={12}>11년 이상 ~ 12년 미만 (13점)</option>
              <option value={13}>12년 이상 ~ 13년 미만 (14점)</option>
              <option value={14}>13년 이상 ~ 14년 미만 (15점)</option>
              <option value={15}>14년 이상 ~ 15년 미만 (16점)</option>
              <option value={16}>15년 이상 (최고점 17점)</option>
            </select>
          </div>
        </div>
      </div>

      <ToolGuideArticle toolId="housing-subscription" />

      <AdBanner slotId="housing-subscription-footer" />
    </div>
  );
};
