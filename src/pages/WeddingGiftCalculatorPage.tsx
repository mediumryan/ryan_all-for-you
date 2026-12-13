import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';

export const WeddingGiftCalculatorPage = () => {
  const [relation, setRelation] = useState<'close' | 'friend' | 'colleague' | 'formal'>('colleague');
  const [attendance, setAttendance] = useState<'hotel' | 'hall' | 'no-attend'>('hall');

  // 추천 축의금 계산
  let recommendedAmount = 100000;
  let reason = '';

  if (attendance === 'no-attend') {
    // 참석하지 않고 송금만 하는 경우
    if (relation === 'close') {
      recommendedAmount = 100000;
      reason = '참석하지 않더라도 아주 절친한 사이이므로 최소 10만 원을 보내는 것이 일반적입니다.';
    } else {
      recommendedAmount = 50000;
      reason = '식사를 하지 않고 마음만 전하는 봉투는 5만 원이 현재 통계상 가장 보편적입니다.';
    }
  } else if (attendance === 'hotel') {
    // 호텔 예식 (식대 10만원 이상)
    if (relation === 'close') {
      recommendedAmount = 200000;
      reason = '호텔 식대를 고려하여 절친 및 친척에게는 20만 원 이상이 권장됩니다.';
    } else if (relation === 'friend') {
      recommendedAmount = 150000;
      reason = '호텔 예식 참석 시 식사 비용 부담을 감안하여 15만 원선이 적절합니다.';
    } else {
      recommendedAmount = 100000;
      reason = '직장 동료의 호텔 예식 참석 시 최소 10만 원이 기본 매너선입니다.';
    }
  } else {
    // 일반 웨딩홀 참석
    if (relation === 'close') {
      recommendedAmount = 200000;
      reason = '절친 및 베스트 프렌드는 20만 원 또는 그에 상응하는 혼수 가전을 선물하는 추세입니다.';
    } else if (relation === 'friend') {
      recommendedAmount = 100000;
      reason = '주기적으로 만나는 친구라면 일반 예식장 식사 참석 시 10만 원이 가장 깔끔합니다.';
    } else if (relation === 'colleague') {
      recommendedAmount = 100000;
      reason = '같은 팀 동료이거나 직접 참석하여 식사하는 경우 10만 원이 대세 기준입니다.';
    } else {
      recommendedAmount = 50000;
      reason = '최근 1년간 연락이 드물었던 지인은 참석 대신 5만 원 송금을 권장합니다.';
    }
  }

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
            WEDDING & CONDOLENCE GIFT GUIDE
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            축의금·조의금 적정선 가이드
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            친분 관계와 결혼식장 형태, 참석 여부에 따른 대한민국 평균 적정 경조사비를 추천합니다.
          </p>
        </div>

        {/* 1. 친분 관계 선택 */}
        <div className="mt-8">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
            1. 신랑/신부와의 친분 정도
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 'close', label: '절친 / 가족 / 친척', desc: '자주 연락하고 여행가는 사이' },
              { id: 'friend', label: '주기적으로 만나는 친구', desc: '1년에 2~3회 이상 만남' },
              { id: 'colleague', label: '직장 동료 / 동기', desc: '매일 마주치는 사내 동료' },
              { id: 'formal', label: '연락 드문 지인 / 선후배', desc: '청첩장으로 오랜만에 연락' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setRelation(item.id as any)}
                className={`rounded-xl p-3.5 text-left border transition ${
                  relation === item.id
                    ? 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/40 dark:border-rose-400 font-bold'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-800'
                }`}
              >
                <div className="text-xs text-slate-900 dark:text-white">{item.label}</div>
                <div className="text-[11px] text-slate-400 mt-1">{item.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* 2. 참석 여부 및 예식장 장소 */}
        <div className="mt-6">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
            2. 참석 및 식사 여부
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: 'hall', label: '일반 웨딩홀 참석 (식사 O)', desc: '식대 약 5~7만원 선' },
              { id: 'hotel', label: '호텔 예식장 참석 (식사 O)', desc: '식대 10만원 이상 코스' },
              { id: 'no-attend', label: '불참 (축의금만 송금)', desc: '식사하지 않고 봉투만 전달' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setAttendance(item.id as any)}
                className={`rounded-xl p-3.5 text-left border transition ${
                  attendance === item.id
                    ? 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/40 dark:border-rose-400 font-bold'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-800'
                }`}
              >
                <div className="text-xs text-slate-900 dark:text-white">{item.label}</div>
                <div className="text-[11px] text-slate-400 mt-1">{item.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* 추천 결과 배너 */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-700 p-6 text-white shadow-md text-center sm:text-left">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-wider text-rose-200 font-semibold">
                빅데이터 통계 추천 축의금
              </span>
              <div className="mt-1 font-mono text-4xl sm:text-5xl font-black text-amber-300">
                {(recommendedAmount / 10000).toLocaleString()}만
                <span className="text-xl font-normal text-white ml-1">원</span>
              </div>
            </div>

            <div className="sm:border-l sm:border-rose-400/40 sm:pl-6 text-xs text-rose-100 max-w-sm leading-relaxed text-left">
              💡 {reason}
            </div>
          </div>
        </div>
      </div>

      <ToolGuideArticle toolId="wedding-gift" />

      <AdBanner format="horizontal-responsive" label="축의금 가이드 하단 배너" />
    </div>
  );
};
