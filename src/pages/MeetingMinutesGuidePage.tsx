import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const SAMPLE_MINUTES = `[회의록] 신규 온보딩 화면 개편 2차 논의
• 일시/참석: 2026.12.31(목) 14:00~14:40 / 기획(이OO), 개발(홍길동), 디자인(박OO)
• 회의 목적: 1월 배포 예정인 모바일 온보딩 입력 단계 축소 및 일정 확정

1. 핵심 논의 및 결정 사항
- (결정) 기존 5단계 가입 절차를 3단계(이메일 → 닉네임 → 완료)로 축소하기로 함
- (결정) 소셜 로그인(카카오·애플) 연동은 이번 1차 배포에서 제외하고 2월 스프린트로 이관
- (보류) 신규 웰컴 쿠폰 팝업 문구는 마케팅팀 검토 후 1/3까지 확정

2. 액션아이템 (Action Items)
- [디자인] 박OO: 축소된 3단계 화면 시안 피그마 업로드 (~1/5 화 18:00)
- [개발] 홍길동: 3단계 API 유효성 검증 로직 수정 및 테스트 (~1/8 금 15:00)
- [기획] 이OO: 마케팅팀 웰컴 쿠폰 문구 수령 후 슬랙 공유 (~1/3 토 12:00)`;

const FOUR_PILLARS = [
  {
    num: '01',
    title: '회의 목적 & 기본 정보 (1줄)',
    desc: '왜 모였는지(목적)와 언제·누가 참석했는지만 짧게 적습니다. 회의록을 나중에 다시 검색할 때 제목과 목적이 명확해야 찾기 쉽습니다.',
  },
  {
    num: '02',
    title: '말한 순서가 아니라 "안건별 결정 사항"으로 묶기',
    desc: '"김 대리가 A라고 말했고 이 팀장이 B라고 답했다"는 식의 속기록은 읽히지 않습니다. 논의 결과 최종적으로 무엇을 [결정]했고 무엇이 [보류]되었는지 결론만 요약하세요.',
  },
  {
    num: '03',
    title: '액션아이템(Action Item) 3요소: 할 일 · 담당자 · 마감일',
    desc: '회의가 끝나고 아무 일도 일어나지 않는 가장 큰 이유는 "누가 언제까지 할지"가 빠졌기 때문입니다. 반드시 [담당자 + 구체적 산출물 + 마감 기한]을 세트로 적으세요.',
  },
  {
    num: '04',
    title: '회의 종료 후 1시간 이내 3줄 요약 공유',
    desc: '기억이 생생할 때 메신저나 메일로 핵심 결정 2~3줄과 액션아이템만 먼저 공유하면, 참석자 간 "나는 다르게 이해했는데?" 하는 착오를 즉시 막을 수 있습니다.',
  },
];

export const MeetingMinutesGuidePage = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(SAMPLE_MINUTES);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="기초 실무" title="회의록 작성법 & 액션아이템 정리 노하우" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              MEETING MINUTES &amp; ACTION ITEMS • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              일 잘하는 사람의 회의록 작성법 &amp; 액션아이템 정리 노하우
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              회의록은 발언을 토씨 하나 안 빼놓고 받아쓰는 문서가 아니라, 회의 후 팀이 다음 행동으로 바로 움직이게 만드는 나침반입니다. 실무에서 바로 인정받는 4단 회의록 구조와 복사용 예시 양식을 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 4가지 핵심 원칙 */}
        <section className="space-y-3.5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 읽히는 회의록을 만드는 4가지 원칙
          </h2>
          <div className="space-y-3">
            {FOUR_PILLARS.map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 flex flex-col sm:flex-row gap-3 sm:gap-5"
              >
                <div className="shrink-0">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-xs font-extrabold text-white font-mono">
                    {item.num}
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. 실전 회의록 예시 */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              2. 바로 복사해 쓰는 실무 회의록 양식 예시
            </h2>
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 transition"
            >
              {copied ? '✓ 복사됨' : '양식 복사'}
            </button>
          </div>
          <pre className="whitespace-pre-wrap rounded-2xl border border-slate-200 bg-slate-50 p-5 font-sans text-xs sm:text-sm leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-200">
            {SAMPLE_MINUTES}
          </pre>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="meeting-minutes-guide" />
    </div>
  );
};
