import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

export const BackupPdfGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="디지털 상식" title="3-2-1 백업 원칙 & PDF 호환성 상식" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              DATA BACKUP &amp; PDF BASICS • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              중요 파일 안 날리는 3-2-1 백업 원칙 &amp; PDF 상식
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              중요한 발표 전날 노트북이 갑자기 부팅되지 않거나, 며칠 밤을 새워 만든 제안서를 거래처에 보냈는데 상대방 컴퓨터에서 폰트와 표가 전부 깨져 보인 경험은 직장인이나 대학생이라면 누구나 한 번쯤 겪어봤을 악몽입니다. 데이터는 사라지기 전까지 그 소중함을 체감하기 어렵고, 문서 호환성 문제는 작은 습관 차이에서 갈립니다. 전 세계 보안 전문가들이 권장하는 ‘3-2-1 백업 원칙’과 실무에서 바로 통하는 PDF 문서 관리 상식을 정리했습니다.
            </p>
          </header>
        </div>

        {/* 섹션 1: 3-2-1 백업 원칙 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 데이터 손실을 막는 황금률: 3-2-1 백업 원칙
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            많은 분들이 “나는 중요한 파일을 D드라이브나 USB에 한 번 더 복사해 뒀으니 백업 끝!”이라고 생각합니다. 하지만 같은 노트북의 C드라이브와 D드라이브에 파일을 나눠 두는 것은 물리적으로 하나의 저장장치(SSD) 안에 있으므로 진정한 백업이 아닙니다. 노트북을 도난당하거나 SSD 수명이 다해 고장 나면 두 드라이브의 자료가 동시에 날아가기 때문입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            그래서 전 세계 IT 업계에서 표준처럼 쓰이는 기준이 바로 <strong>‘3-2-1 백업 원칙’</strong>입니다. 첫째, <strong>사본은 최소 3개(3)</strong>를 유지합니다. 내가 작업 중인 원본 1개에 더해 백업본 2개를 더 두는 것입니다. 둘째, <strong>서로 다른 2가지 종류의 저장 매체(2)</strong>에 나누어 저장합니다. 예를 들어 내 PC 내장 SSD에 원본이 있다면, 하나는 외장하드나 NAS 같은 물리적 장치에, 다른 하나는 클라우드 스토리지에 저장해 특정 장비의 고장에 대비합니다. 셋째, <strong>그중 1개는 물리적으로 떨어진 원격지(1, 오프사이트)</strong>에 보관합니다. 집에 화재가 나거나 가방째 노트북과 외장하드를 도난당하는 최악의 상황에서도 Google Drive, OneDrive, iCloud, 네이버 마이박스 같은 클라우드에 올라간 1부는 살아남기 때문입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            여기서 한 가지 주의할 점이 있습니다. 클라우드 동기화 폴더를 백업용으로 쓸 때는 반드시 <strong>‘버전 기록(Version History)’</strong> 기능이 지원되는 서비스를 선택해야 합니다. 랜섬웨어에 감염되거나 실수로 파일 내용을 지우고 덮어쓰기 저장을 하면 동기화 폴더의 파일도 똑같이 망가지는데, 버전 기록 기능이 있으면 며칠 전이나 몇 시간 전의 멀쩡한 파일 상태로 손쉽게 되돌릴 수 있습니다.
          </p>
        </section>

        {/* 섹션 2: PDF로 보내야 하는 이유 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 외부 제출 문서는 왜 Word·한글·PPT 대신 PDF로 보낼까?
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            회사 내부에서 서로 고쳐가며 작업할 때는 Word(.docx)나 한글(.hwp), 파워포인트(.pptx) 파일이 편하지만, 거래처나 교수님, 관공서 등 외부에 최종 문서를 제출할 때는 반드시 <strong>PDF(Portable Document Format)</strong>로 변환해 보내는 것이 기본 예의이자 안전장치입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            가장 큰 이유는 <strong>레이아웃과 글꼴 고정</strong>입니다. 내 컴퓨터에 예쁜 유료 폰트나 무료 디자인 폰트를 깔아 문서를 꾸몄더라도, 받는 사람 컴퓨터에 그 폰트가 없으면 상대방 화면에서는 기본 굴림체나 맑은 고딕으로 강제 치환되면서 줄 바꿈이 밀리고 표가 다음 페이지로 넘어가 버립니다. 반면 PDF로 내보내기를 하면 문서에 쓰인 글꼴 정보와 배치 좌표가 파일 자체에 함께 묶여(임베딩) 저장되므로, 윈도우·맥·아이폰·안드로이드 어느 기기에서 열어도 내가 만든 모습 그대로 똑같이 보입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            또한 PDF는 받는 사람이 실수로 텍스트나 숫자를 건드려 내용이 바뀌는 <strong>임의 수정 방지</strong>에 유리하고, 고해상도 사진이 잔뜩 들어간 PPT 원본보다 파일 용량을 훨씬 가볍게 압축할 수 있어 이메일 첨부 제한에 걸릴 확률도 줄어듭니다. 만약 문서 안에 넣은 이미지 때문에 파일이 너무 무겁다면 ‘PDF 용량 줄이기’나 ‘최소 크기(온라인 게시용)’ 옵션으로 다시 저장하면 화질 저하 없이 쾌적하게 전송할 수 있습니다.
          </p>
        </section>

        {/* 섹션 3: 실무 파일명 규칙 팁 */}
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2.5">
          <h2 className="text-base font-bold text-emerald-900 dark:text-emerald-200">
            📄 실무에서 센스 있다는 소리 듣는 PDF 파일명 규칙
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-7">
            바탕화면에 <code>제안서_최종.pdf</code>, <code>제안서_진짜최종.pdf</code>, <code>제안서_진짜최종_수정2.pdf</code> 같은 파일이 쌓여 있다면 어느 순간 옛날 버전을 거래처에 잘못 보내는 대형 실수를 하게 됩니다. 파일명을 지을 때는 <strong><code>문서제목_상대방(또는작성자)_날짜_버전.pdf</code></strong> 형태(예: <code>마케팅제안서_올포유_261227_v2.pdf</code>)로 통일해 보세요. 날짜와 버전 번호만 봐도 어떤 파일이 최신인지 1초 만에 구별할 수 있고, 받는 사람 입장에서도 파일을 정리하기가 훨씬 수월해집니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="backup-pdf-guide" />
    </div>
  );
};
