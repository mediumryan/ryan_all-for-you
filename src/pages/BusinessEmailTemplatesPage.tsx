import { useState } from 'react';
import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

interface EmailTemplate {
  id: string;
  category: string;
  title: string;
  subject: string;
  body: string;
}

const TEMPLATES: EmailTemplate[] = [
  {
    id: 'request',
    category: '자료·협조 요청',
    title: '타 부서 / 거래처 자료 전달 요청',
    subject: '[요청] {프로젝트} 진행을 위한 관련 자료 전달 요청 (~{기한}까지)',
    body: `안녕하세요, {수신자}님. {발신자}입니다.\n\n현재 진행 중인 {프로젝트} 관련하여 원활한 일정 준수를 위해 아래 자료 확인을 요청드립니다.\n\n1. 요청 자료: (필요한 파일명 또는 항목 입력)\n2. 회신 희망 기한: {기한}\n3. 참고 사항: (특이사항이 있을 경우 기재)\n\n바쁘시겠지만 일정 확인 후 회신 부탁드립니다.\n감사합니다.`,
  },
  {
    id: 'schedule',
    category: '일정 조율',
    title: '미팅·회의 일정 제안 및 확정',
    subject: '[일정 조율] {프로젝트} 관련 미팅 일정 확인 부탁드립니다',
    body: `안녕하세요, {수신자}님. {발신자}입니다.\n\n{프로젝트} 건 논의를 위해 아래와 같이 미팅 일정을 제안드립니다.\n\n• 1안: (월/일 요일 시간)\n• 2안: (월/일 요일 시간)\n• 장소/방식: (회의실 또는 화상회의 링크)\n\n가능하신 시간대를 회신해 주시면 확정 후 초대 메일 발송하겠습니다.\n감사합니다.`,
  },
  {
    id: 'followup',
    category: '회신 독촉',
    title: '답변 지연 건 정중한 리마인드',
    subject: 'Re: [리마인드] {프로젝트} 검토 결과 확인 부탁드립니다',
    body: `안녕하세요, {수신자}님. {발신자}입니다.\n\n지난번 전달드렸던 {프로젝트} 건 관련하여 현재 검토 진행 상황이 궁금하여 다시 메일드립니다.\n후속 일정 진행을 위해 {기한}까지 회신 주시면 대단히 감사하겠습니다.\n\n혹시 추가 설명이 필요하신 부분이 있다면 언제든 편하게 말씀해 주세요.\n감사합니다.`,
  },
  {
    id: 'decline',
    category: '정중한 거절',
    title: '일정·요청 정중히 거절 및 대안 제시',
    subject: 'Re: {프로젝트} 협조 요청 건 회신드립니다',
    body: `안녕하세요, {수신자}님. {발신자}입니다.\n\n제안해 주신 {프로젝트} 건에 대해 내부적으로 검토하였으나, 현재 진행 중인 우선 과제 일정으로 인해 {기한} 내 지원이 어려운 상황입니다.\n\n기대에 부응하지 못해 송구스러우며, 혹시 일정을 (차주/익월) 이후로 조정 가능하시다면 다시 논의드릴 수 있습니다.\n너른 양해 부탁드립니다. 감사합니다.`,
  },
  {
    id: 'report',
    category: '두괄식 보고',
    title: '상사 대상 주간·프로젝트 핵심 보고',
    subject: '[보고] {프로젝트} 진행 현황 및 향후 계획 공유',
    body: `안녕하세요 팀장님, {발신자}입니다.\n\n{프로젝트} 진행 현황을 아래와 같이 두괄식으로 보고드립니다.\n\n[핵심 요약]\n• 결론: 현재 전체 일정 대비 정상 진행 중 ({기한} 완료 예정)\n• 주요 이슈: (특이사항 없음 또는 의사결정 필요 사항 1줄)\n\n[세부 내용]\n1. 완료 사항: \n2. 진행 예정: \n\n검토 후 의견 있으시면 말씀 부탁드립니다.\n감사합니다.`,
  },
];

export const BusinessEmailTemplatesPage = () => {
  const [selectedId, setSelectedId] = useState<string>(TEMPLATES[0].id);
  const [recipient, setRecipient] = useState<string>('김OO 매니저');
  const [sender, setSender] = useState<string>('홍길동 드림');
  const [project, setProject] = useState<string>('Q4 정산 자동화 프로젝트');
  const [deadline, setDeadline] = useState<string>('이번 주 금요일 15시');
  const [copiedPart, setCopiedPart] = useState<'subject' | 'body' | null>(null);

  const template = TEMPLATES.find((t) => t.id === selectedId) ?? TEMPLATES[0];

  const applyVars = (text: string) =>
    text
      .replaceAll('{수신자}', recipient || 'OOO')
      .replaceAll('{발신자}', sender || 'OOO')
      .replaceAll('{프로젝트}', project || '해당 업무')
      .replaceAll('{기한}', deadline || '금주 중');

  const renderedSubject = applyVars(template.subject);
  const renderedBody = applyVars(template.body);

  const handleCopy = (part: 'subject' | 'body', content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedPart(part);
    setTimeout(() => setCopiedPart(null), 1500);
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <KnowledgeBreadcrumb subCategory="기초 실무" title="비즈니스 이메일 & 보고서 템플릿" />
        <div>
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            BUSINESS EMAIL &amp; REPORT TEMPLATES
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            비즈니스 이메일 &amp; 두괄식 보고서 템플릿
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            상황을 선택하고 이름·프로젝트명만 입력하면 바로 복사해 보낼 수 있는 실무 메일·보고 양식이 완성됩니다.
          </p>
        </div>

        {/* 상황 선택 버튼 */}
        <div className="mt-6 flex flex-wrap gap-2">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedId(t.id)}
              aria-pressed={selectedId === t.id}
              className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-bold border transition ${
                selectedId === t.id
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {t.category}
            </button>
          ))}
        </div>

        {/* 변수 입력 폼 */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/30">
          <div>
            <label htmlFor="mail-recipient" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              수신자
            </label>
            <input
              id="mail-recipient"
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full min-h-[40px] rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="mail-sender" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              발신자
            </label>
            <input
              id="mail-sender"
              type="text"
              value={sender}
              onChange={(e) => setSender(e.target.value)}
              className="w-full min-h-[40px] rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="mail-project" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              업무 / 프로젝트명
            </label>
            <input
              id="mail-project"
              type="text"
              value={project}
              onChange={(e) => setProject(e.target.value)}
              className="w-full min-h-[40px] rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="mail-deadline" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              기한 / 일정
            </label>
            <input
              id="mail-deadline"
              type="text"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full min-h-[40px] rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>

        {/* 완성된 메일 미리보기 */}
        <div className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-950/60">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              <span className="text-xs font-semibold text-slate-400 mr-2">제목:</span>
              {renderedSubject}
            </div>
            <button
              type="button"
              onClick={() => handleCopy('subject', renderedSubject)}
              className="self-start sm:self-center shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {copiedPart === 'subject' ? '✅ 제목 복사됨' : '제목 복사'}
            </button>
          </div>

          <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {renderedBody}
          </pre>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={() => handleCopy('body', renderedBody)}
              className="min-h-[42px] rounded-xl bg-indigo-600 hover:bg-indigo-700 px-5 py-2 text-xs font-bold text-white shadow transition"
            >
              {copiedPart === 'body' ? '✅ 본문 복사 완료!' : '📋 메일 본문 전체 복사'}
            </button>
          </div>
        </div>
      </div>

      <ToolGuideArticle toolId="business-email-templates" />
      <AdBanner slotId="business-email-footer" />
    </div>
  );
};
