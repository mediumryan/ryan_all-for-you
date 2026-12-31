import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

interface EmailExample {
  id: string;
  category: string;
  title: string;
  point: string;
  subject: string;
  body: string;
}

const EMAIL_EXAMPLES: EmailExample[] = [
  {
    id: 'request',
    category: '자료·협조 요청',
    title: '타 부서 / 거래처 자료 전달 요청',
    point: '무엇이 필요한지, 언제까지 받아야 하는지 번호를 매겨 한눈에 보이게 작성합니다.',
    subject: '[요청] 4분기 정산 자료 전달 요청 (~12/28 금 15시까지)',
    body: `안녕하세요, 마케팅팀 김OO 매니저님. 경영지원팀 홍길동입니다.\n\n현재 진행 중인 4분기 결산과 관련해 원활한 일정 준수를 위해 아래 자료 확인을 요청드립니다.\n\n1. 요청 자료: 12월 집행 광고비 내역서 (세금계산서 사본 포함)\n2. 회신 희망 기한: 12월 28일(금) 15:00까지\n3. 참고 사항: 미정산 건이 있다면 비고란에 사유 기재 부탁드립니다.\n\n바쁘시겠지만 일정 확인 후 회신 부탁드립니다.\n감사합니다.`,
  },
  {
    id: 'schedule',
    category: '일정 조율',
    title: '미팅·회의 일정 제안 및 확정',
    point: '"언제 되세요?" 대신 2~3가지 구체적인 후보 일정을 먼저 제시하면 왕복 메일이 줄어듭니다.',
    subject: '[일정 조율] 신규 온보딩 개편 건 미팅 일정 확인 부탁드립니다',
    body: `안녕하세요, 기획팀 이OO 팀장님. 개발팀 홍길동입니다.\n\n신규 온보딩 화면 개편 논의를 위해 아래와 같이 미팅 일정을 제안드립니다.\n\n• 1안: 1월 6일(화) 14:00 ~ 15:00\n• 2안: 1월 7일(수) 10:30 ~ 11:30\n• 장소/방식: 본관 3층 소회의실 (온라인 참석 가능)\n\n가능하신 시간대를 회신해 주시면 확정 후 캘린더 초대 발송하겠습니다.\n감사합니다.`,
  },
  {
    id: 'followup',
    category: '회신 독촉',
    title: '답변 지연 건 정중한 리마인드',
    point: '상대를 탓하기보다 후속 일정 때문에 확인이 필요하다는 점을 부드럽게 전달합니다.',
    subject: 'Re: [리마인드] 계약서 초안 검토 결과 확인 부탁드립니다',
    body: `안녕하세요, 법무팀 박OO 대리님. 영업팀 홍길동입니다.\n\n지난주 월요일 전달드렸던 파트너사 계약서 초안 관련하여 현재 검토 진행 상황이 궁금하여 다시 메일드립니다.\n거래처와 최종 일정 조율을 위해 이번 주 수요일 16시까지 회신 주시면 대단히 감사하겠습니다.\n\n혹시 추가 설명이나 수정이 필요한 부분이 있다면 언제든 편하게 말씀해 주세요.\n감사합니다.`,
  },
  {
    id: 'decline',
    category: '정중한 거절',
    title: '일정·요청 정중히 거절 및 대안 제시',
    point: '단순히 "안 됩니다"로 끝내지 않고, 어려운 사유와 함께 가능한 대안 일정을 제시합니다.',
    subject: 'Re: 사내 세미나 발표 협조 요청 건 회신드립니다',
    body: `안녕하세요, 인사팀 최OO 매니저님. 홍길동입니다.\n\n뜻깊은 사내 세미나 발표를 제안해 주셔서 감사드립니다. 내부 일정과 함께 신중히 검토하였으나, 1월 말까지 집중해야 하는 우선 프로젝트 일정으로 인해 금번 요청에는 참여가 어려운 상황입니다.\n\n기대에 부응하지 못해 송구스러우며, 혹시 2월 중순 이후 차기 세미나로 일정 조정이 가능하다면 기꺼이 참여해 논의드릴 수 있습니다.\n너른 양해 부탁드립니다. 감사합니다.`,
  },
  {
    id: 'report',
    category: '두괄식 보고',
    title: '상사 대상 주간·프로젝트 핵심 보고',
    point: '결론과 이슈 유무를 맨 위 2~3줄에 요약하고, 세부 내역을 아래에 배치합니다.',
    subject: '[보고] 12월 4주차 정산 자동화 프로젝트 진행 현황 공유',
    body: `안녕하세요 팀장님, 홍길동입니다.\n\n정산 자동화 프로젝트 진행 현황을 아래와 같이 두괄식으로 보고드립니다.\n\n[핵심 요약]\n• 결론: 전체 일정 대비 정상 진행 중 (12/30 완료 예정)\n• 주요 이슈: 특이사항 없음 (외부 API 연동 테스트 통과)\n\n[세부 내용]\n1. 금주 완료 사항: 데이터 검증 로직 반영 및 QA 1차 완료\n2. 차주 진행 예정: 운영 배포 및 실무자 매뉴얼 공유\n\n검토 후 의견 있으시면 말씀 부탁드립니다.\n감사합니다.`,
  },
];

export const BusinessEmailTemplatesPage = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (item: EmailExample) => {
    const content = `제목: ${item.subject}\n\n${item.body}`;
    navigator.clipboard.writeText(content);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="기초 실무" title="비즈니스 이메일 & 두괄식 보고서 작성법" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              BUSINESS EMAIL &amp; REPORT WRITING • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              비즈니스 이메일 &amp; 두괄식 보고서 작성법
            </h1>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
              메신저가 아무리 활발해진 시대라도, 중요한 계약 조건이나 외부 협조 요청, 공식 보고는 여전히 이메일로 오갑니다. 이메일은 단순한 인사치레가 아니라 나중에 책임 소재와 합의 내용을 증명하는 공식 기록이기 때문입니다. 그럼에도 사회초년생이나 바쁜 실무자 중에는 무엇을 원하는지 끝까지 읽어야 알 수 있는 장문의 메일을 보내거나, 정작 중요한 마감 기한을 빠뜨려 불필요한 왕복 연락을 만드는 경우가 많습니다. 읽는 사람의 시간을 아껴주고 "일 잘한다"는 신뢰를 주는 비즈니스 이메일과 두괄식 보고서 작성의 핵심 원리를 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 기본 원칙 */}
        <section className="space-y-3.5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 호감과 신뢰를 얻는 업무 메일 3가지 핵심 원칙
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            좋은 업무 메일의 출발점은 '제목만 보고도 열어볼지 말지, 언제까지 답해야 할지 판단할 수 있는가'입니다. 하루에 수십 통씩 메일을 받는 팀장이나 거래처 담당자는 제목을 1초 만에 훑고 우선순위를 정합니다. 제목 맨 앞에 <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">[요청]</code>, <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">[보고]</code>, <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">[공유]</code> 같은 말머리를 달아 메일의 성격을 먼저 알리고, 회신이 필요한 건이라면 제목 끝에 <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">(~12/28 15시까지)</code>처럼 마감 시한을 함께 적어두면 상대방이 일정을 놓칠 확률이 크게 줄어듭니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            본문을 쓸 때는 철저하게 '두괄식' 구조를 지켜야 합니다. 일기나 소설처럼 배경 설명과 경위를 구구절절 늘어놓다가 마지막 줄에 가서야 "그래서 자료 좀 부탁드립니다"라고 쓰면, 바쁜 실무자는 앞부분만 읽다가 요점을 놓치기 쉽습니다. 인사말 바로 다음 첫 문단에는 반드시 "무엇 때문에 메일을 보냈는지(목적)"와 "상대방이 해 주어야 할 일(결론)"을 먼저 배치하세요. 세부 일정이나 참고 자료는 그 아래에 번호(1, 2, 3)나 글머리 기호(•)로 끊어 적어야 스마트폰 화면에서도 한눈에 들어옵니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            마지막으로 '보내기' 버튼을 누르기 전 10초만 투자해 세 가지를 점검하세요. 첫째, 본문에 "첨부파일 확인 부탁드립니다"라고 써놓고 파일을 빠뜨리지 않았는지 확인합니다. 둘째, 받는 사람(To)과 참조(CC)가 올바른지 살펴봅니다. 실무에서 답변이나 결정을 내려야 하는 핵심 당사자는 '받는 사람'에, 진행 상황을 알고만 있으면 되는 유관 부서나 상사는 '참조'에 넣는 것이 원칙입니다. 셋째, 첨부 파일명에 버전과 날짜(예: <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">제안서_v2_261228.pdf</code>)를 명확히 표기해 상대방 PC에 저장되었을 때 다른 파일과 섞이지 않도록 배려하는 것이 좋습니다.
          </p>
        </section>

        {/* 2. 상황별 실전 예시 */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 상황별 실무 메일 작성 전략 &amp; 바로 쓰는 예문 5선
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            직장에서 가장 자주 부딪히는 다섯 가지 상황—자료 요청, 일정 조율, 답변 독촉, 정중한 거절, 그리고 상사 보고—에는 각각 상대방의 부담을 줄이면서 원하는 답을 빠르게 이끌어내는 요령이 있습니다. 예를 들어 미팅 일정을 잡을 때 "언제 시간이 되시나요?"라고 막연하게 물으면 상대가 달력을 보고 답장하고 다시 조율하느라 메일이 서너 번 오가게 됩니다. 반면 2~3개의 구체적인 후보 시간대를 먼저 제시하면 상대방은 그중 하나를 고르기만 하면 되므로 단 한 번의 회신으로 일정이 확정됩니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            회신이 늦어져 리마인드 메일을 보낼 때도 감정적으로 "왜 아직 답이 없나요?"라는 뉘앙스를 풍기기보다, "거래처와의 후속 일정 조율을 위해 수요일까지 확인이 필요하다"는 식으로 업무상의 이유를 정중히 설명하는 편이 훨씬 협조를 얻기 쉽습니다. 거절할 때 역시 단순히 불가 통보로 끝내기보다 현재 집중해야 할 우선 과제를 짧게 언급하고 가능한 대안 일정을 함께 제안하면 관계가 껄끄러워지는 것을 막을 수 있습니다. 아래 예문을 상황에 맞게 복사해 이름과 날짜만 바꿔 활용해 보세요.
          </p>

          <div className="space-y-4 pt-2">
            {EMAIL_EXAMPLES.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 dark:border-slate-800 dark:bg-slate-800/30 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                      {item.category}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(item)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 transition"
                  >
                    {copiedId === item.id ? '✓ 복사됨' : '예문 복사'}
                  </button>
                </div>

                <p className="text-xs text-indigo-700 dark:text-indigo-300 font-medium">
                  💡 작성 포인트: {item.point}
                </p>

                <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900 space-y-2.5">
                  <div className="border-b border-slate-100 pb-2 dark:border-slate-800 text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    제목: {item.subject}
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {item.body}
                  </pre>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. 실수 방지 & 마무리 */}
        <section className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/20 space-y-2">
          <h2 className="text-base font-bold text-indigo-900 dark:text-indigo-200">
            3. 메일 한 통이 나의 업무 평판을 만듭니다
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            비즈니스 이메일에서 완벽한 미사여구나 화려한 문장은 필요하지 않습니다. 오히려 상대방이 "이 사람이 나에게 무엇을 원하는지", "언제까지 무엇을 해 주면 되는지"를 10초 안에 파악할 수 있도록 배려하는 명료함이 최고의 문장력입니다. 오늘 보내는 메일부터 제목에 말머리와 기한을 달고, 첫 문단에 결론을 적는 두괄식 습관을 적용해 보세요. 불필요한 확인 전화와 재질문이 사라지면서 업무 전체의 속도가 한결 매끄러워질 것입니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="business-email-templates" />
    </div>
  );
};
