import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

export const PptDesignGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="기초 실무" title="보고서·PPT 가독성을 높이는 실무 디자인" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              PRESENTATION &amp; REPORT DESIGN • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              보고서·PPT 가독성을 높이는 실무 디자인 기본기
            </h1>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
              밤을 새워 공들여 만든 제안서나 주간 보고서를 올렸는데, 팀장님이 첫 장만 보고 "그래서 핵심이 뭔지 한눈에 안 들어오네"라고 말한다면 그보다 허무한 일이 없습니다. 많은 직장인이 PPT 디자인을 '예쁘게 꾸미는 예술'로 오해하지만, 실무 문서의 디자인은 장식이 아니라 <strong>읽는 사람이 5초 안에 핵심 결론을 파악하도록 돕는 정보 설계</strong>입니다. 디자인 전공자가 아니어도 몇 가지 구조적 원칙만 지키면 누구나 설득력 있고 깔끔한 보고서를 만들 수 있습니다.
            </p>
          </header>
        </div>

        {/* 1. 구조와 메시지 */}
        <section className="space-y-3.5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 1슬라이드 1메시지: 제목란에 '단어' 대신 '결론'을 적으세요
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            실무 PPT에서 가장 흔히 볼 수 있는 아쉬운 습관은 슬라이드 맨 위 제목란에 '매출 현황', '고객 설문 결과', '경쟁사 분석'처럼 단순한 명사구만 적어두는 것입니다. 이렇게 제목을 달아두면 청중은 아래에 있는 그래프와 표를 일일이 해석해야만 이 페이지가 말하려는 의도를 알 수 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            대신 <strong>액션 타이틀(Action Title)</strong> 기법을 적용해 보세요. "4분기 온라인 매출이 전년 대비 24% 성장하며 전체 성장을 견인했습니다"처럼 그 슬라이드에서 독자가 반드시 기억해야 할 핵심 결론 한 문장을 상단에 적는 것입니다. 제목만 쭉 넘겨 보아도 전체 보고서의 논리 흐름이 한 번에 읽힌다면 이미 절반 이상 성공한 문서입니다. 그리고 한 장에 두세 가지 주제를 우겨넣기보다, 하나의 슬라이드에는 하나의 메시지만 담는 '1슬라이드 1메시지' 원칙을 지킬 때 정보 전달력이 극대화됩니다.
          </p>
        </section>

        {/* 2. 시각적 위계와 색상·여백 */}
        <section className="space-y-3.5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 폰트 위계·색상 비율·여백이 만드는 프로페셔널한 인상
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            텍스트가 빽빽하게 들어찬 슬라이드가 읽기 싫어지는 이유는 모든 글자의 중요도가 똑같아 보이기 때문입니다. 사람의 시선은 크고 굵은 요소에서 작고 얇은 요소로 자연스럽게 이동합니다. 따라서 <strong>헤드라인(22~26pt 볼드) → 소제목·핵심 수치(14~16pt 볼드) → 본문 설명(11~13pt 레귤러)</strong>처럼 최소 3단계 이상의 크기와 굵기 차이를 두어 시각적 위계를 만들어 주어야 합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            색상을 고를 때는 욕심을 버리는 것이 핵심입니다. 중요해 보인다고 빨강, 파랑, 초록, 노랑을 한 화면에 모두 쓰면 정작 무엇을 봐야 할지 시선이 분산됩니다. 실무에서 가장 실패 없는 공식은 <strong>'배경 60% · 기본 텍스트 30% · 강조 컬러 10%'</strong> 법칙입니다. 흰색이나 아주 연한 회색 바탕 위에 짙은 차콜/회색으로 본문을 적고, 정말 강조하고 싶은 핵심 숫자나 결론 박스에만 브랜드 컬러(네이비, 블루 등) 1가지를 포인트로 사용하세요. 여기에 슬라이드 상하좌우에 최소 15% 이상의 여백을 남겨두면 내용이 훨씬 정돈되어 보입니다. 여백은 빈 공간이 아니라 독자의 눈이 숨을 쉬는 공간입니다.
          </p>
        </section>

        {/* 3. 표·그래프·정렬과 폰트 */}
        <section className="space-y-3.5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            3. 표·그래프 다듬기와 실패 없는 폰트·정렬 습관
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            보고서에 표나 그래프를 넣을 때는 엑셀에서 복사해 온 기본 스타일 그대로 붙여 넣지 않는 것이 좋습니다. 표의 모든 칸에 진한 검은색 테두리를 두르면 데이터가 아니라 격자무늬만 눈에 띕니다. 불필요한 세로 테두리를 모두 지우고 가로선만 옅은 회색으로 남긴 뒤, 비교의 핵심이 되는 행이나 가장 높은 수치에만 옅은 포인트 배경색을 입히면 보는 사람의 시선이 즉시 목표 지점으로 향합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            또한 도형과 텍스트 상자가 1~2mm씩 어긋나 있으면 문서 전체가 어수선해 보입니다. 작업이 끝난 뒤에는 파워포인트의 <strong>[정렬(맞춤) → 왼쪽 맞춤 / 가로 간격 동일하게]</strong> 기능을 활용해 요소들의 끝선과 간격을 칼같이 맞추세요. 마지막으로 외부 거래처에 PPT 원본 파일을 공유할 때는 상대방 PC에 내 폰트가 설치되어 있지 않아 레이아웃이 깨질 수 있으므로, 기본 내장 폰트인 <strong>맑은 고딕</strong>을 쓰거나 나눔스퀘어·프리텐다드 같은 무료 폰트를 사용한 뒤 <strong>PDF로 변환하여 함께 전달</strong>하는 것이 가장 안전합니다.
          </p>
        </section>

        {/* 4. 마무리 */}
        <section className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/20 space-y-2">
          <h2 className="text-base font-bold text-indigo-900 dark:text-indigo-200">
            4. 덜어낼수록 메시지 힘은 강해집니다
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            잘 만든 보고서는 화려한 애니메이션이나 입체 아이콘을 넣은 문서가 아니라, 불필요한 장식과 군더더기 문장을 덜어내어 핵심만 남긴 문서입니다. 오늘 만드는 슬라이드부터 제목을 결론형 한 문장으로 고쳐 쓰고, 포인트 컬러를 딱 한 가지로 줄여 보세요. 그 작은 변화만으로도 보고서의 설득력과 완성도가 한 단계 올라가는 것을 체감할 수 있습니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="ppt-design-guide" />
    </div>
  );
};
