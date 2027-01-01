import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

export const FileNamingVersionGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="기초 실무" title="협업할 때 헷갈리지 않는 파일명 규칙·폴더 구조·문서 버전 관리 기본기" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              FILE NAMING &amp; VERSION CONTROL GUIDE • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              협업할 때 헷갈리지 않는 파일명 규칙·폴더 구조·문서 버전 관리 기본기
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-7">
              공유 폴더를 열면 <code>최종_진짜최종_수정2.pptx</code>, <code>보고서(3).docx</code>, <code>기획안_최종_최종_이게진짜.pptx</code>가 나란히 놓여 있어 어느 것이 최신인지 알 수 없는 경험은 누구나 있습니다. 파일명이 제각각이면 같은 문서를 다시 쓰거나, 엉뚱한 버전을 거래처에 보내는 사고로 이어집니다. 이 글에서는 아주 단순한 날짜·작성자·버전 표기 원칙부터, 운영체제·클라우드를 넘나들 때 깨지는 문자와 한글 자소분리 주의점, 세 단계 이하로 정리하는 폴더 구조, 공유 링크 권한과 아카이브 운영까지 협업 현장에서 바로 적용할 수 있는 기본기를 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 날짜·작성자·버전 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. &ldquo;최종&rdquo;은 이름에서 빼고 날짜·작성자·버전으로 바꾼다
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            &ldquo;최종&rdquo;이라는 단어가 파일명에 들어가는 순간 그 파일은 다시는 최종이 아니게 됩니다. 수정할 때마다 더 강한 최종을 만들어야 하고, 폴더에는 비슷한 이름의 파일이 쌓입니다. 대신 <strong>ISO 날짜(<code>YYYYMMDD</code>)</strong>, <strong>작성자</strong>, <strong>버전</strong> 세 가지를 조합해 보세요. 예를 들어 <code>20270102_김철수_계약서_v1.0.docx</code>처럼 쓰면 파일명만 보고 언제, 누가, 어떤 버전인지 바로 알 수 있습니다. 날짜를 <code>2027-01-02</code>가 아니라 <code>20270102</code>으로 쓰는 이유는, 파일 탐색기가 기호를 빼고 정렬하기 때문입니다. 하이픈 없이 숫자 8자리로 쓰면 예전부터 최신순(내림차순)으로 자동 정렬됩니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            버전 번호는 아주 단순하게 시작하면 됩니다. 초안이나 검토 전 상태는 <code>v0.1</code>, <code>v0.2</code>처럼 소수점 뒤에 작업 횟수를 적고, 팀이나 고객에게 처음 공유하는 확정본부터 <code>v1.0</code>으로 올립니다. 그 뒤 오타 수정이나 문장 일부만 고친 것은 <code>v1.1</code>, 구조나 내용이 크게 바뀌어 재검토가 필요한 것은 <code>v2.0</code>으로 구분합니다. 이름에 <code>final</code>을 넣는 습관은 가능한 한 피하고, 대신 &ldquo;지금 폴더에 있는 가장 높은 버전이 현행&rdquo;이라는 규칙을 팀에 정하세요. 문서가 확정되어 더는 바뀌지 않을 때는 이름에 상태를 붙이기보다 아래에서 설명하는 완료·아카이브 폴더로 옮기는 편이 깔끔합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            협업 문서 표에는 규칙을 한 줄로 적어 두면 좋습니다. &ldquo;<code>YYYYMMDD_작성자_문서명_vX.Y.확장자</code> 예: <code>20270102_김철수_주간보고_v1.2.hwp</code>&rdquo;. 문서명에는 띄어쓰기 대신 밑줄(<code>_</code>)을, 단어 사이를 이을 때는 하이픈(<code>-</code>)을 쓰는 것을 추천합니다. 공백은 일부 시스템에서 <code>%20</code>으로 바뀌거나 명령줄에서 따옴표로 감싸야 해 번거롭습니다. 파일명에 날짜를 넣을 때는 &ldquo;수정한 날짜&rdquo;가 아니라 <strong>그 문서의 기준일 또는 배포일</strong>을 쓰는 것이 오해를 줄입니다. 운영체제가 붙여 주는 수정 날짜와 내부에 적힌 날짜가 다르면 찾는 사람이 헷갈리기 때문입니다.
          </p>
        </section>

        {/* 2. 안전한 문자 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 운영체제·클라우드를 넘나들 때 깨지는 문자와 한글 자소분리
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            파일명에는 윈도우가 금지하는 문자가 있습니다. <code>\ / : * ? &quot; &lt; &gt; |</code> 여덟 가지입니다. 특히 <code>:</code>은 맥에서는 잘 만들어지지만 윈도우에서는 &ldquo;예: <code>보고서:초안.docx</code>&rdquo;처럼 저장되거나 다운로드 시 맨 뒤로 밀리거나 대체 문자로 바뀝니다. 맥은 윈도우와 달리 파일명에 <code>/</code>만 안 되고 <code>:</code>이 가능하지만, 맥에서 만든 파일을 윈도우나 클라우드 공유로 옮기면 깨질 수 있으므로 처음부터 <code>:</code> 대신 <code>-</code>나 <code>_</code>를 쓰세요. 마침표가 이름 끝에 오는 것(<code>보고서..docx</code>, <code>초안.</code>)도 윈도우에서 문제를 일으키므로 피하고, 이모지나 특수 기호(★, ♥, ㈜)도 일부 시스템에서 깨지거나 압축 해제 시 오류를 냅니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            한글을 쓸 때 자주 겪는 문제는 <strong>자소분리(맥↔윈도우 NFD/NFC)</strong>입니다. 같은 &ldquo;보고서&rdquo;라도 맥에서 만든 파일명은 자음·모음이 분리된 유니코드(NFD)로 저장될 수 있어, 윈도우에서 열면 글자가 받침 단위로 따로 보이거나 &ldquo;ㅂㅗㄱㅗㅅㅓ&rdquo;처럼 보이고 검색·중복 판정도 다르게 됩니다. 파일 전달용으로 압축할 때는 반디집처럼 &ldquo;유니코드 정규화(NFC)&rdquo; 옵션을 주거나, 압축 파일에 영문 이름을 쓰면 문제를 막을 수 있습니다. 공유 폴더 전체를 다룬다면 파일명을 가능하면 한글보다 <strong>영문과 숫자, 밑줄</strong>로 만드는 것이 안전하지만, 한국어 팀에서는 한글을 써도 무방하니 자소분리가 보이면 그때 정규화를 확인하면 됩니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            파일 경로 길이 제한도 기억해 두세요. 윈도우의 전통적인 경로 제한은 260자로, 폴더를 깊게 만들고 파일명을 길게 쓰면 &ldquo;경로가 너무 깁니다&rdquo; 오류가 나거나 백업·압축이 조용히 실패합니다. 파일명은 핵심만 담아 50자 안팎으로 유지하고, 한글 파일명은 인코딩 사고가 잦은 오래된 시스템(일부 FTP·사내 그룹웨어)에 올릴 때 특히 주의하세요.
          </p>
        </section>

        {/* 3. 폴더 구조 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 폴더는 &ldquo;연도 → 프로젝트 → 상태&rdquo; 세 단계면 충분하다
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            폴더가 깊어질수록 찾기가 더 어려워집니다. 일반 업무라면 <strong>연도 / 프로젝트 / 상태</strong> 세 단계를 넘지 않는 구조가 관리하기 좋습니다. 예를 들어 <code>2027 / 01_신제품기획 / 01_진행중</code>, <code>02_검토</code>, <code>03_완료</code>처럼 상태 폴더를 두어, 문서가 어디까지 왔는지를 위치로 표현합니다. 앞에 <code>01_</code>, <code>02_</code>처럼 숫자를 붙이면 운영체제가 이름순으로 정렬할 때 원하는 순서대로 보입니다. 이 구조의 장점은 &ldquo;최신 버전이 어디 있는가&rdquo;를 파일명이 아니라 폴더로 판단하게 된다는 점입니다. 진행중 폴더에는 현재 작업본만, 검토 폴더에는 상대방에게 보낸 사본만, 완료 폴더에는 확정본만 둡니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            개인 작업 공간을 따로 둘 필요가 있으면 프로젝트 안에 <code>_개인작업</code>이나 <code>99_참고자료</code>처럼 언더스코어나 높은 숫자로 시작하는 폴더를 하나만 더 두는 정도가 적당합니다. 정기 반복 업무는 <code>2027 / 월간보고 / 01_1월</code>처럼 기간 폴더로 나누고, 1년이 지나면 통째로 <code>2026_아카이브</code>로 옮깁니다. 폴더마다 <code>README.txt</code>나 <code>00_목차.xlsx</code>를 두어 이 폴더에 무엇이 있고 최종본이 무엇인지 한 줄로 적어 두면, 담당자가 바뀌어도 인수인계가 쉬워집니다. 또한 &ldquo;기타&rdquo;, &ldquo;임시&rdquo; 폴더는 잡동사니가 쌓이는 시작점이므로 만들지 않는 편이 좋습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            클라우드 공유 폴더에는 &ldquo;누가 어느 폴더까지 권한을 가지는가&rdquo;라는 층이 하나 더 있습니다. 팀 공용 폴더는 필요 없는 사람에게까지 편집 권한을 주지 말고, 외부 협력사에는 프로젝트 단위 폴더만 초대하는 식으로 권한을 분리하세요. 작업 완료 후에는 완료 폴더의 구성원 권한을 &ldquo;보기&rdquo;로 내리고, 1~2년 지난 폴더는 조회 전용 아카이브 영역으로 옮기면 실수로 지워지는 일을 줄일 수 있습니다.
          </p>
        </section>

        {/* 4. 공유 링크 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            4. 공유 링크는 &lsquo;사본&rsquo;과 &lsquo;원본 권한&rsquo;을 구분해서 보낸다
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            파일을 메일에 첨부하거나 링크를 보낼 때는 &ldquo;받는 사람이 이 파일을 어떻게 해야 하는가&rdquo;를 먼저 생각해야 합니다. 상대가 참고만 하면 파일로 첨부하거나 &ldquo;보기 전용&rdquo; 링크를 보내면 충분합니다. 반면 함께 수정하며 작업해야 한다면 원본 파일을 클라우드에 두고 &ldquo;편집 권한&rdquo; 링크를 보내야 합니다. 이때 흔한 사고가 원본을 보냈다가 상대가 수정한 파일과 내 수정본이 따로 놀거나, 반대로 사본을 보내야 할 거래처에 편집 링크를 보내 문서를 건드리는 경우입니다. <strong>&ldquo;사본을 보내는 경우&rdquo;</strong>는 상대가 내 원본을 바꾸면 안 될 때, <strong>&ldquo;원본 링크를 보내는 경우&rdquo;</strong>는 같은 문서를 여러 사람이 함께 고칠 때라고 기억하면 됩니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            구글 드라이브나 마이크로소프트 원드라이브의 링크 권한은 보통 <strong>보기 / 댓글 / 편집</strong> 세 가지로 나뉘고, 링크가 있는 사람이면 누구나 접속할 수 있는지, 지정한 사람만 가능한지도 정할 수 있습니다. 회사 문서에는 &ldquo;조직 내 사람만&rdquo;, 외부에는 &ldquo;지정한 사람만&rdquo;으로 두는 습관이 안전합니다. 파일을 첨부로 보낼 때는 상대가 연락처를 모를 수 있으니 그 사람만 열 수 있게 하거나, 만료 기간·비밀번호를 걸어 두세요. 링크를 보낼 때는 &ldquo;이 링크는 O월 O일까지, 이 사람만 열람&rdquo;처럼 조건을 한 줄 덧붙이면 실수를 막을 수 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            클라우드 문서는 &lsquo;버전 기록&rsquo;이 자동으로 남으므로 편집 중 덮어쓰기를 크게 걱정하지 않아도 됩니다. 반대로 파일을 내려받아 로컬에서 고치면 그 기능을 잃게 됩니다. 그래서 협업 중에는 가급적 클라우드 문서로 원본을 두고 각자 링크로 접속하는 것이, 파일명 버전을 여러 개 만드는 것보다 사고가 적습니다. 로컬 파일을 다룬다면 수정할 때마다 새 이름을 만들기보다 <code>v1.1</code>처럼 버전을 올려 <code>03_완료</code> 폴더에 확정본을 하나만 남기세요.
          </p>
        </section>

        {/* 5. 체크리스트 */}
        <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 sm:p-6 dark:border-amber-900/50 dark:bg-amber-950/20 space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-amber-900 dark:text-amber-200">
            5. 이름 정하기·보내기 전 30초 점검 목록
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            파일을 저장하기 전에는 ① 이름이 <code>YYYYMMDD_작성자_문서명_vX.Y</code> 규칙에 맞는지, ② <code>&ldquo;최종&rdquo;</code>이 들어가지 않았는지, ③ <code>: * ? &quot;</code> 같은 금지 문자가 없는지, ④ 폴더의 상태(<code>진행중·검토·완료</code>)와 위치가 맞는지 확인하세요. 링크를 보내기 전에는 ⑤ 보기·편집 권한과 열람 대상이 맞는지, ⑥ 사본을 보내야 하는 상대에게 원본 링크를 보내지 않았는지 한 번만 살펴보면 대부분의 &ldquo;어느 파일이 맞는 거죠?&rdquo; 질문을 줄일 수 있습니다. 규칙은 팀이 함께 써야 효과가 있으니, 저장소 첫 폴더에 이 규칙을 문서 한 장으로 공유해 두는 것부터 시작해 보세요.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="file-naming-version-guide" />
    </div>
  );
};
