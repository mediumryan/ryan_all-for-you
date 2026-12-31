import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

export const AiPromptGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="디지털 상식" title="업무용 AI 프롬프트 기초 & 보안 수칙" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              AI PROMPT &amp; WORKPLACE SECURITY • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              업무에 바로 쓰는 AI(챗GPT·제미나이) 프롬프트 기초 &amp; 보안 수칙
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              챗GPT나 제미나이(Gemini), 클로드(Claude) 같은 생성형 AI가 업무 도구의 기본이 되었지만, 막상 써보면 “생각보다 답변이 너무 뻔하고 두루뭉술해서 결국 내가 다시 써야 하네”라고 느끼는 경우가 많습니다. 이는 AI의 성능 문제라기보다 우리가 질문을 던지는 방식(프롬프트)이 너무 짧고 모호하기 때문입니다. 실무에서 곧바로 쓸 수 있는 프롬프트 작성 공식과 직장인이 절대 놓쳐서는 안 되는 보안 수칙을 함께 정리했습니다.
            </p>
          </header>
        </div>

        {/* 섹션 1: 왜 대충 물으면 대충 답할까 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. “보고서 써줘”라고만 하면 뻔한 답이 나오는 이유
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            생성형 AI를 처음 쓰는 분들이 가장 많이 하는 실수는 네이버나 구글 검색창에 키워드를 치듯 “신입사원 온보딩 발표문 써줘”라고 한 줄만 입력하는 것입니다. 사람에게도 “발표문 좀 써와”라고만 하면 누구를 대상으로 몇 분 동안 무슨 내용을 말해야 할지 몰라 교과서적인 뻔한 글만 써오게 됩니다. AI 역시 마찬가지로, 배경 정보가 부족할수록 가장 무난하고 평균적인 답변을 내놓도록 설계되어 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            원하는 수준의 결과물을 한 번에 얻으려면 AI를 ‘똑똑하지만 우리 회사 사정은 전혀 모르는 신입사원’이라고 생각하고, <strong>역할(Role) · 맥락(Context) · 출력 형식(Format)</strong> 세 가지를 명확히 짚어주어야 합니다.
          </p>
        </section>

        {/* 섹션 2: 3단계 공식 실전 예시 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 실무 퀄리티를 확 끌어올리는 프롬프트 3단계 공식
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            <strong>첫째는 ‘역할(Role)’ 지정입니다.</strong> “너는 10년 차 B2B 마케팅 팀장이야” 혹은 “너는 꼼꼼한 인사팀 교육 담당자야”처럼 역할을 부여하면, AI가 그 직무에서 주로 사용하는 전문 용어와 논리 구조, 설득 어조를 자동으로 맞춰줍니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            <strong>둘째는 ‘맥락(Context)과 대상’ 설명입니다.</strong> 이 글을 읽을 사람이 누구인지, 어떤 목적으로 쓰는지 알려주어야 합니다. 예를 들어 “IT 비전공자인 임원진에게 주간 보고할 내용이야”라고 알려주면 어려운 기술 용어를 빼고 비즈니스 임팩트 위주로 요약해 줍니다. 반대로 “실무 개발자 팀원들에게 공유할 가이드야”라고 하면 구체적인 기술 설명을 유지합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            <strong>셋째는 ‘구체적 제약과 출력 형식(Format)’ 지정입니다.</strong> “핵심 포인트 3가지를 불릿으로 정리하고, 장단점 비교 표 1개를 포함해 500자 이내의 간결한 보고체(~함, ~임)로 작성해 줘”처럼 조건을 달아보세요. 이렇게 하면 길고 장황한 수필 대신 복사해서 바로 보고서나 이메일에 붙여넣을 수 있는 깔끔한 결과물이 나옵니다. 만약 첫 답변이 마음에 들지 않는다면 새 창을 열지 말고 같은 대화창에서 “2번 항목은 좀 더 구체적인 수치 예시를 들어서 다시 써줘”라고 대화를 이어가며 다듬는 것이 훨씬 효율적입니다.
          </p>

          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/20 space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-indigo-900 dark:text-indigo-200">
              ✨ 바로 써먹는 프롬프트 비교 예시
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              • <strong>아쉬운 질문:</strong> “거래처에 납기 지연 사과 메일 써줘.”<br />
              • <strong>좋은 질문:</strong> “너는 제조업체 영업 담당자야. 원자재 수급 문제로 부품 납기가 3일 지연되는 상황인데, 기존 우수 거래처 팀장님께 보낼 정중한 사과 메일 초안을 써줘. 지연 사유, 변경된 일정, 재발 방지 대책이 들어가야 하고, A4 반 페이지 분량의 비즈니스 이메일 형식으로 작성해 줘.”
            </p>
          </div>
        </section>

        {/* 섹션 3: 보안 수칙과 환각 현상 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 편리함 뒤에 숨은 함정: 사내 기밀 유출과 AI 환각(Hallucination)
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            AI가 업무 속도를 획기적으로 줄여주는 것은 맞지만, 직장인이 무심코 회사 자료를 통째로 복사해 붙여넣는 순간 심각한 보안 사고로 이어질 수 있습니다. 무료 계정이나 일반 개인 계정의 기본 설정에서는 내가 입력한 대화 내용이 AI 모델의 다음 학습 데이터로 활용될 수 있기 때문입니다. 따라서 고객의 실명·연락처·주민등록번호 같은 개인정보는 물론이고, 미공개 매출 실적, 계약서 원본, 회사 내부 소스코드나 API 키는 절대 그대로 입력하지 말고 반드시 <code>A사</code>, <code>김OO</code>처럼 가명과 가상의 수치로 치환해서 물어야 합니다. 또한 설정 메뉴에서 “모델 학습에 내 대화 사용” 옵션을 끄거나(Opt-out), 민감한 작업을 할 때는 기록이 남지 않는 ‘임시 채팅’ 모드를 켜는 습관이 필요합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            마지막으로 기억해야 할 점은 AI의 <strong>‘환각(Hallucination)’ 현상</strong>입니다. AI는 사실 여부를 검증해서 답하는 검색 엔진이 아니라, 문맥상 가장 그럴듯한 다음 단어를 예측해 이어 붙이는 언어 모델입니다. 이 때문에 존재하지 않는 법원 판례 번호를 지어내거나, 몇 년 전 개정되어 사라진 옛날 세율과 지원금 기준을 마치 최신 사실인 것처럼 아주 당당하게 설명하곤 합니다. 따라서 AI가 써준 글의 구조와 표현은 마음껏 참고하되, <strong>법령·통계 수치·날짜·인용문</strong>은 외부에 제출하기 전에 반드시 공식 기관 홈페이지나 원문을 통해 직접 팩트체크를 거쳐야 안전합니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="ai-prompt-guide" />
    </div>
  );
};
