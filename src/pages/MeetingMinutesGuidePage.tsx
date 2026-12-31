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
              MEETING MINUTES &amp; ACTION ITEMS • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              일 잘하는 사람의 회의록 작성법 &amp; 액션아이템 정리 노하우
            </h1>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
              1시간 동안 열띤 회의를 마치고 자리로 돌아왔는데, 일주일 뒤 각자 "그때 그렇게 하기로 한 거 아니었나요?"라며 전혀 다른 이야기를 꺼내는 상황은 직장인이라면 누구나 한 번쯤 겪어보았을 것입니다. 회의록은 단순히 회의실에 모여서 나눈 대화를 받아 적는 문서가 아니라, 회의가 끝난 뒤 팀 전체가 같은 방향을 보고 즉시 움직이게 만드는 실행의 기준표입니다. 읽는 사람에게 바로 도움이 되는 회의록 구조와 액션아이템 작성 노하우를 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 속기록이 아닌 결정 중심 요약 */}
        <section className="space-y-3.5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 회의록은 '속기록'이 아닙니다: 시간순이 아닌 결정 사항 중심으로
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            회의록 작성 초보자가 가장 흔히 범하는 실수는 회의 중 오간 발언을 시간 순서대로 토씨 하나 빼놓지 않고 기록하려는 것입니다. "김 대리가 A안을 제안했고, 박 팀장이 비용 문제를 우려했으며, 이 과장이 대안을 제시했다"는 식의 대화록은 정작 회의에 참석하지 않은 팀장이나 유관 부서원이 읽었을 때 그래서 결론이 무엇인지 파악하기 어렵습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            잘 쓰인 회의록은 발언의 흐름을 버리고 <strong>안건별 최종 결론</strong>만 남깁니다. 상단에는 언제, 누가, 왜 모였는지(회의 목적)를 1~2줄로 간결하게 적어 나중에 검색하기 쉽게 만들고, 본문에는 논의 끝에 무엇이 <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">(결정)</code>되었고, 무엇이 <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">(보류)</code>되었는지 태그를 달아 구조화하세요. 만약 특정 결정에 중요한 배경이나 반론이 있었다면 결정 문장 바로 아래에 "※ 사유: 1차 배포 일정 준수를 위해 범위 축소"처럼 한 줄만 덧붙여 두면 훗날 왜 그런 결정을 내렸는지 추적하기도 훨씬 수월합니다.
          </p>
        </section>

        {/* 2. 액션아이템과 공유 타이밍 */}
        <section className="space-y-3.5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 회의가 실행으로 이어지게 만드는 '액션아이템 3요소'와 공유 골든타임
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            열심히 회의를 하고도 다음 주가 되도록 아무런 진척이 없는 가장 큰 이유는 회의록 마지막에 <strong>액션아이템(Action Item)</strong>이 빠져 있거나 모호하게 적혀 있기 때문입니다. "디자인 시안 수정하기로 함"이라고만 적어두면 누구도 자기 일이라고 생각하지 않습니다. 액션아이템은 반드시 <strong>① 담당자(Who) ② 구체적 산출물(What) ③ 마감 기한(When)</strong> 세 가지 요소가 한 줄에 모두 들어가야 비로소 작동합니다. 예를 들어 "[디자인] 박OO: 축소된 3단계 화면 시안 피그마 업로드 (~1/5 화 18:00)"처럼 작성해야 당사자가 해야 할 일과 기한을 명확히 인지합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            여기에 한 가지를 더하자면 공유의 타이밍입니다. 회의록을 완벽하게 다듬겠다고 다음 날까지 미루면 참석자들의 기억이 흐려질 뿐만 아니라, 잘못 이해한 채로 작업을 시작하는 사람이 생깁니다. 회의가 끝나고 <strong>1시간 이내</strong>에 핵심 결정 사항 2~3줄과 각자의 액션아이템만이라도 사내 메신저(슬랙·팀즈)나 메일로 먼저 공유하세요. "혹시 제가 다르게 정리한 부분이 있다면 오늘 중 말씀 부탁드립니다"라는 한 마디를 덧붙이면 참석자 간의 인식 차이를 즉각 바로잡을 수 있습니다.
          </p>
        </section>

        {/* 3. 실전 회의록 예시 */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              3. 바로 복사해 쓰는 실무 회의록 양식 예시
            </h2>
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 transition"
            >
              {copied ? '✓ 복사됨' : '양식 복사'}
            </button>
          </div>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            아래 예시는 실제 프로젝트 팀에서 가장 널리 쓰이는 4단 구성(기본 정보 → 결정 사항 → 보류 사항 → 담당자별 액션아이템)입니다. 노션(Notion), 구글 문서, 혹은 이메일 어디에 붙여 넣어도 깔끔하게 읽히므로 필요할 때마다 복사해 프로젝트명과 항목만 바꿔 활용해 보세요.
          </p>
          <pre className="whitespace-pre-wrap rounded-2xl border border-slate-200 bg-slate-50 p-5 font-sans text-xs sm:text-sm leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-200">
            {SAMPLE_MINUTES}
          </pre>
        </section>

        {/* 4. 마무리 */}
        <section className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/20 space-y-2">
          <h2 className="text-base font-bold text-indigo-900 dark:text-indigo-200">
            4. 좋은 회의록은 팀의 다음 회의를 절반으로 줄여줍니다
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            회의록을 잘 쓰는 사람은 단순히 기록을 잘 남기는 사람이 아니라, 팀의 시간을 아껴주고 프로젝트가 앞으로 나아가게 만드는 촉진자입니다. 결정된 것과 보류된 것을 명확히 구분하고, 누가 언제까지 무엇을 할지 한 줄로 못 박아 두는 습관만 들여도 "지난주에 얘기했던 거 다시 논의합시다"라며 소모되는 불필요한 회의를 절반 이하로 줄일 수 있습니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="meeting-minutes-guide" />
    </div>
  );
};
