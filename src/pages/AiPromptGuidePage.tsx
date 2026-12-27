import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const PROMPT_FORMULA = [
  {
    step: '1. 역할(Role) 지정',
    example: '"너는 10년 차 B2B 마케팅 팀장이야."',
    desc: 'AI가 어떤 전문성과 어조로 답해야 하는지 기준을 잡아줍니다.',
  },
  {
    step: '2. 맥락(Context) & 대상',
    example: '"신입사원 온보딩 교육에서 쓸 5분짜리 발표 초안이 필요해."',
    desc: '읽는 사람이 누구인지, 어떤 목적의 글인지 배경을 알려줄수록 뜬구름 잡는 답이 줄어듭니다.',
  },
  {
    step: '3. 구체적 제약 & 출력 형식(Format)',
    example: '"핵심 포인트 3가지를 불릿으로 정리하고, 표 1개를 포함해 500자 이내로 써줘."',
    desc: '글자 수, 표/목록 형식, 말투(존댓말/보고체)를 지정하면 바로 복사해 쓸 수 있는 결과물이 나옵니다.',
  },
];

export const AiPromptGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="디지털 상식" title="업무용 AI 프롬프트 기초 & 보안 수칙" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              AI PROMPT &amp; WORKPLACE SECURITY • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              업무에 바로 쓰는 AI(챗GPT·제미나이) 프롬프트 기초 &amp; 보안 수칙
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              생성형 AI에게 “보고서 써줘”라고만 물으면 뻔한 답변만 돌아옵니다. 실무에서 바로 써먹을 수 있는 3단계 프롬프트 공식과, 직장인이 절대 놓쳐서는 안 되는 사내 정보 보안 수칙을 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 3단계 공식 */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 원하는 결과를 한 번에 뽑는 프롬프트 3단계 공식
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PROMPT_FORMULA.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-2.5"
              >
                <div className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">{item.step}</div>
                <div className="rounded-xl bg-white dark:bg-slate-900 p-3 text-xs font-semibold text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                  {item.example}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. 보안 수칙 & 팩트체크 */}
        <section className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5 dark:border-rose-900/50 dark:bg-rose-950/20 space-y-2.5">
          <h2 className="text-base font-bold text-rose-900 dark:text-rose-200">
            🚨 업무 중 AI 사용 시 반드시 지켜야 할 3가지 수칙
          </h2>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <li>
              <strong>개인정보·사내 기밀 입력 금지:</strong> 고객 이름·연락처·주민번호, 미공개 실적, 계약서 원본, 회사 내부 소스코드나 API 키는 그대로 붙여넣지 말고 반드시 가명(예: A사, 김OO)으로 치환하세요.
            </li>
            <li>
              <strong>학습 데이터 활용 끄기(Opt-out):</strong> 개인 계정으로 업무 보조를 할 때는 설정에서 “모델 학습에 대화 내용 사용” 옵션을 끄거나 임시 채팅 모드를 활용하세요.
            </li>
            <li>
              <strong>법령·통계·인용문은 100% 팩트체크:</strong> AI는 그럴듯하지만 존재하지 않는 판례나 옛날 세율을 만들어내는 환각(Hallucination) 현상이 있으므로, 외부 제출 전 공식 출처로 반드시 교차 검증하세요.
            </li>
          </ul>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="ai-prompt-guide" />
    </div>
  );
};
