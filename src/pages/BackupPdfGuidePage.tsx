import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const BACKUP_321 = [
  { num: '3', title: '사본 3개 유지', desc: '원본 파일 1개 + 백업 사본 2개로 최소 총 3개의 복사본을 둡니다.' },
  { num: '2', title: '서로 다른 2가지 매체', desc: 'PC 내장 SSD에만 두지 말고 외장하드(또는 NAS)와 클라우드 등 서로 다른 저장장치에 나눕니다.' },
  { num: '1', title: '1개는 오프사이트(원격지)', desc: '화재·도난·랜섬웨어 감염 시에도 살아남을 수 있도록 Google Drive, OneDrive, iCloud 같은 클라우드에 1부를 보관합니다.' },
];

export const BackupPdfGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="디지털 상식" title="3-2-1 백업 원칙 & PDF 호환성 상식" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              DATA BACKUP &amp; PDF BASICS • 읽는 시간 약 3분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              중요 파일 안 날리는 3-2-1 백업 원칙 &amp; PDF 상식
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              발표 전날 노트북이 먹통이 되거나, 힘들게 만든 보고서 폰트가 거래처 PC에서 다 깨져 보인 경험이 있으실 겁니다. 데이터 손실을 막는 국제 표준 ‘3-2-1 백업 원칙’과 깔끔한 PDF 전달 상식을 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 3-2-1 백업 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 데이터 백업의 황금률: 3-2-1 원칙
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BACKUP_321.map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-2"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-sm font-extrabold text-white font-mono">
                  {item.num}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            ※ 클라우드 동기화 폴더는 “버전 기록(Version History)” 기능이 있는 서비스를 쓰면 실수로 파일을 덮어쓰거나 랜섬웨어에 걸려도 이전 시점으로 복원할 수 있습니다.
          </p>
        </section>

        {/* 2. PDF 상식 */}
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2.5">
          <h2 className="text-base font-bold text-emerald-900 dark:text-emerald-200">
            📄 외부 제출 문서는 왜 Word·PPT 대신 PDF로 보낼까?
          </h2>
          <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <li>
              <strong>레이아웃·글꼴 고정:</strong> 받는 사람 컴퓨터에 내가 쓴 예쁜 유료/무료 폰트가 없어도, PDF로 내보내면 글꼴 정보가 파일 안에 포함되어 레이아웃이 깨지지 않습니다.
            </li>
            <li>
              <strong>임의 수정 방지 &amp; 용량 최적화:</strong> 실수로 텍스트가 지워지는 것을 막아주고, 고해상도 이미지가 들어간 PPT보다 파일 크기를 훨씬 가볍게 줄일 수 있습니다.
            </li>
            <li>
              <strong>파일명 규칙 팁:</strong> <code>최종.pdf</code>, <code>진짜최종.pdf</code> 대신 <code>제안서_회사명_261227_v2.pdf</code>처럼 날짜와 버전을 넣으면 혼선이 사라집니다.
            </li>
          </ul>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="backup-pdf-guide" />
    </div>
  );
};
