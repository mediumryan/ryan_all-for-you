import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const DESIGN_RULES = [
  {
    num: '01',
    title: '1슬라이드 1메시지 원칙 (헤드라인에 결론 적기)',
    desc: '슬라이드 상단 제목란에 "매출 현황"처럼 단어만 적지 말고, "4분기 온라인 매출이 전년 대비 24% 성장했습니다"처럼 핵심 결론을 한 문장으로 적으세요.',
  },
  {
    num: '02',
    title: '폰트 크기 위계는 최소 3단계로 명확하게',
    desc: '제목(22~26pt 볼드) → 소제목(14~16pt 볼드) → 본문(11~13pt) 순으로 크기와 굵기 차이를 뚜렷하게 두면 시선이 자연스럽게 위에서 아래로 흐릅니다.',
  },
  {
    num: '03',
    title: '색상은 "배경 60% · 기본 텍스트 30% · 강조 10%"',
    desc: '한 슬라이드에 무지개처럼 색을 많이 쓰면 핵심이 사라집니다. 흰색/연회색 배경에 짙은 회색 글씨, 그리고 정말 중요한 숫자나 키워드에만 포인트 컬러(네이비·블루 등) 1가지를 쓰세요.',
  },
  {
    num: '04',
    title: '여백은 비어 있는 공간이 아니라 "숨 쉴 구멍"',
    desc: '슬라이드를 텍스트로 꽉 채우면 읽고 싶은 마음이 사라집니다. 상하좌우 여백을 최소 15% 이상 남기고, 문단 대신 불릿(•)과 키워드 중심으로 압축하세요.',
  },
  {
    num: '05',
    title: '표와 그래프는 "비교 포인트"가 바로 보이게',
    desc: '표의 모든 숫자를 같은 색으로 두지 말고, 가장 높은 수치나 목표 달성 행만 옅은 하이라이트 배경을 넣으세요. 불필요한 표 테두리(세로선)를 지우면 훨씬 세련돼 보입니다.',
  },
];

export const PptDesignGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="기초 실무" title="보고서·PPT 가독성을 높이는 실무 디자인" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              PRESENTATION &amp; REPORT DESIGN • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              보고서·PPT 가독성을 높이는 실무 디자인 기본기
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              화려한 그래픽이나 애니메이션보다 중요한 것은 상사와 클라이언트가 5초 안에 핵심을 파악할 수 있는 가독성입니다. 디자인 감각이 없어도 바로 따라 할 수 있는 실무 문서·PPT 정리 5원칙을 모았습니다.
            </p>
          </header>
        </div>

        {/* 1. 5가지 디자인 원칙 */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 문서가 한눈에 읽히게 만드는 5가지 실전 원칙
          </h2>
          <div className="space-y-3.5">
            {DESIGN_RULES.map((rule) => (
              <div
                key={rule.num}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 flex flex-col sm:flex-row gap-3 sm:gap-5"
              >
                <div className="shrink-0">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-xs font-extrabold text-white font-mono">
                    {rule.num}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">{rule.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{rule.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. 추천 폰트 & 정렬 팁 */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="rounded-2xl border border-slate-200 p-5 dark:border-slate-700 space-y-2">
            <h3 className="font-bold text-slate-900 dark:text-white">🔤 실무에서 실패 없는 무료 폰트 조합</h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              외부 공유용 PPT라면 상대방 PC에 폰트가 없어 깨질 수 있으므로 <strong>맑은 고딕</strong>이나 <strong>나눔스퀘어·프리텐다드(PDF 저장 권장)</strong>를 추천합니다. 숫자가 많은 표는 자간이 일정한 폰트를 쓰면 정렬이 깔끔합니다.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-5 dark:border-slate-700 space-y-2">
            <h3 className="font-bold text-slate-900 dark:text-white">📐 정렬만 맞춰도 80%는 깔끔해집니다</h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              텍스트 상자와 도형들의 왼쪽 끝선, 위쪽 끝선만 맞추어도 문서 완성도가 급상승합니다. 파워포인트의 <strong>[맞춤 → 왼쪽 맞춤 / 가로 간격 동일하게]</strong> 기능을 습관처럼 활용하세요.
            </p>
          </div>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="ppt-design-guide" />
    </div>
  );
};
