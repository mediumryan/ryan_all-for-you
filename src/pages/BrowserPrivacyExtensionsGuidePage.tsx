import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

export const BrowserPrivacyExtensionsGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="디지털 상식" title="웹 브라우저 개인정보 보호 가이드: 쿠키·캐시 차이와 확장프로그램 안전 관리" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              BROWSER PRIVACY &amp; EXTENSIONS GUIDE • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              웹 브라우저 개인정보 보호 가이드: 쿠키·캐시 차이와 확장프로그램 안전 관리
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-7">
              브라우저 설정 화면에는 &ldquo;쿠키 및 사이트 데이터 삭제&rdquo;, &ldquo;캐시된 이미지 및 파일&rdquo;처럼 비슷해 보이는 이름의 항목이 나란히 있습니다. 무엇을 지워야 로그인이 풀리지 않는지, 시크릿 모드를 쓴다고 정말 아무도 내 기록을 볼 수 없는지 헷갈리기 쉽습니다. 이 글에서는 쿠키·캐시·사이트 데이터가 각각 무슨 역할을 하는지부터, 시크릿 모드가 가려 주는 것과 가려 주지 못하는 것, 확장프로그램 권한을 줄이고 악성·인수 확장을 피하는 법, 공용 PC에서의 습관까지 일반 직장인 눈높이로 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 쿠키·캐시·사이트 데이터 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 쿠키·캐시·사이트 데이터는 서로 다른 물건이다
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            가장 먼저 구분할 것은 <strong>쿠키</strong>와 <strong>캐시</strong>입니다. 쿠키는 사이트가 브라우저에 남겨 두는 작은 글자 조각으로, &ldquo;이 사람은 이미 로그인했다&rdquo;는 세션 정보나 언어 설정, 동의 여부를 기억합니다. 쿠키를 지우면 그 사이트의 로그인이 풀리고 설정이 초기화됩니다. 반면 캐시는 이미지·CSS·스크립트 파일을 내 컴퓨터에 저장해 두었다가 다시 열 때 빠르게 보여 주기 위한 사본입니다. 캐시를 지워도 로그인은 유지되지만, 다음 방문 때 파일을 다시 내려받느라 첫 화면이 조금 느려질 수 있습니다. 그리고 <strong>사이트 데이터</strong>는 이 둘보다 넓은 개념으로, 쿠키에 더해 <code>localStorage</code>·<code>IndexedDB</code>·서비스 워커·권한 설정까지 포함합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            언제 무엇을 지워야 할지 기준을 잡아 두면 편합니다. 사이트가 새 버전으로 바뀌었는데 레이아웃이 깨지거나 버튼이 눌리지 않으면 오래된 캐시가 원인인 경우가 많으므로 <strong>캐시된 이미지 및 파일</strong>만 지우고 <code>Ctrl+Shift+R</code>(맥은 <code>Cmd+Shift+R</code>)로 새로고침하면 대부분 해결됩니다. 반대로 로그인이 자꾸 풀리거나 다른 계정으로 꼬여서 초기 상태로 되돌리고 싶다면 해당 사이트의 <strong>쿠키 및 사이트 데이터</strong>를 지우면 됩니다. 브라우저 전체 데이터를 &ldquo;전체 기간&rdquo;으로 지우면 모든 사이트에서 로그아웃되므로, 평소에는 사이트별 삭제(주소창 왼쪽 자물쇠 아이콘 또는 설정의 사이트 데이터 보기)를 쓰는 것이 안전합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            회사 업무 시스템에서 간혹 겪는 &ldquo;어제까지 되던 결재가 안 된다&rdquo; 문제도 대부분 쿠키·캐시와 관련이 있습니다. 브라우저를 바꾸거나, 시크릿 창에서 같은 문제가 재현되는지 확인해 보면 원인을 좁힐 수 있습니다. 시크릿 창에서는 처음 방문한 상태와 같아서 잘 된다면 캐시나 쿠키가 원인이고, 시크릿 창에서도 똑같이 안 된다면 사이트 자체나 계정 권한 문제일 가능성이 큽니다.
          </p>
        </section>

        {/* 2. 시크릿 모드 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 시크릿(프라이빗) 모드가 가려 주는 것과 못 가리는 것
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            시크릿 모드는 &ldquo;이 기기에 흔적을 남기지 않는&rdquo; 기능이지, &ldquo;인터넷에서 나를 숨겨 주는&rdquo; 기능이 아닙니다. 시크릿 창을 닫으면 방문 기록, 입력한 검색어, 새로 받은 쿠키, 자동완성 정보가 이 기기에 저장되지 않습니다. 그래서 내가 쓰는 공용 PC에서 내 계정 흔적을 남기지 않는 데는 도움이 됩니다. 하지만 통신 내용 자체는 평소와 똑같이 네트워크를 통해 나갑니다. <strong>회사 네트워크 관리자, 와이파이 제공자, 인터넷 사업자(ISP)</strong>는 어떤 사이트에 접속했는지(HTTPS라면 도메인 정도)를 여전히 볼 수 있고, 방문한 사이트와 로그인한 서비스도 나를 알아볼 수 있습니다. 로그인 상태에서 시크릿 창을 열면 그 계정으로 그대로 활동 기록이 남습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            또 하나 놓치기 쉬운 점은 <strong>시크릿 모드에서도 브라우저 확장프로그램은 동작한다</strong>는 것입니다. 확장이 방문 기록 권한을 가지고 있다면 시크릿 창에서 본 페이지도 읽을 수 있습니다(크롬은 확장별로 &ldquo;시크릿 모드에서 허용&rdquo;을 켠 경우에 한함). 브라우저 밖의 흔적도 남습니다. 다운로드한 파일은 다운로드 폴더에 그대로 남고, 회사 계정으로 로그인한 상태라면 방화벽이나 보안 솔루션에 접속 기록이 남으며, 북마크나 비밀번호 저장은 공유됩니다. 결론적으로 시크릿 모드는 &ldquo;이 PC를 잠깐 빌려 쓰는 정도의 최소한의 흔적 관리&rdquo;로 쓰고, 진짜 익명성이 필요한 상황의 해결책으로 기대하지 않는 것이 좋습니다.
          </p>
        </section>

        {/* 3. 확장프로그램 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 확장프로그램: 편리함만큼 읽을 수 있는 데이터도 크다
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            브라우저 확장프로그램은 설치할 때 권한을 요청합니다. 그중 &ldquo;모든 웹사이트에서 내 데이터 읽기 및 변경&rdquo; 권한은 내가 여는 모든 페이지의 내용을 읽고 바꿀 수 있다는 뜻이라 매우 강력합니다. 광고 차단, 비밀번호 관리자, 번역처럼 정상적인 확장도 이 권한을 요청하지만, 정말 필요한 확장에만 최소한으로 허용하는 것이 원칙입니다. 설치 전에는 <strong>개발자·게시자 확인, 사용자 수와 최근 업데이트 날짜, 요청 권한 목록, 리뷰의 불만 사항</strong>을 봐야 합니다. 특히 최근에 소유자가 바뀌거나, 기능과 맞지 않는 권한(예: 쿠폰 찾기 확장이 모든 사이트의 입력값을 읽음)을 요청하는 경우는 주의해야 합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            정상적인 확장이 <strong>악성으로 바뀌는 &ldquo;확장 인수&rdquo; 사고</strong>도 실제로 자주 일어납니다. 한때 인기 있던 확장이 다른 회사에 팔린 뒤 업데이트를 통해 방문 기록과 쿠키를 수집하거나 특정 사이트에 광고를 주입하는 사례가 보고되어 왔습니다. 자동 업데이트가 켜져 있으면 사용자 동의 없이 이런 변경이 적용될 수 있으므로, <strong>안 쓰는 확장은 주기적으로 지우고</strong>, 각 확장의 설정에서 &ldquo;특정 사이트에서만 허용&rdquo;으로 범위를 좁혀 두는 것이 좋습니다. 회사 업무용 브라우저와 개인 브라우저를 프로필로 분리하고, 업무 프로필에는 꼭 필요한 확장만 남기면 사고 범위도 줄어듭니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            확장을 점검하는 가장 간단한 방법은 브라우저 주소창에 <code>chrome://extensions</code>(엣지는 <code>edge://extensions</code>, 파이어폭스는 <code>about:addons</code>)를 입력해 설치된 목록을 훑는 것입니다. 모르는 확장, 반년 넘게 쓰지 않은 확장, 게시자가 불분명한 확장은 &ldquo;사용 안 함&rdquo;으로 바꾸거나 삭제하세요. 비슷한 기능은 브라우저 기본 기능이나 신뢰할 수 있는 서비스로 대체되는 경우가 많습니다.
          </p>
        </section>

        {/* 4. 공용 PC */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            4. 공용 PC·업무 PC에서 지키면 좋은 습관
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            도서관, 비즈니스 센터, 회의실, 프린터 옆 PC처럼 남과 함께 쓰는 컴퓨터에서는 &ldquo;다음 사람이 내 계정으로 들어오지 못하게&rdquo; 하는 것이 첫 목표입니다. 사이트를 다 쓴 뒤에는 브라우저 탭을 그냥 닫지 말고 <strong>로그아웃 버튼</strong>을 눌러 세션을 끝내세요. 비밀번호를 브라우저에 저장하겠다는 팝업은 반드시 &ldquo;저장 안 함&rdquo;을 고르고, 자동 로그인이 편하다고 체크를 켜 두지 않습니다. 브라우저에 계정 로그인(동기화)이 되어 있다면 내 북마크와 비밀번호 전체가 남을 수 있으므로, 공용 PC에서는 프로필 동기화를 켜지 않는 것이 안전합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            일하다 잠깐 자리를 비울 때는 화면 잠금(<code>Win+L</code>, 맥은 <code>Ctrl+Cmd+Q</code>)을 습관처럼 하세요. 메일·사내 시스템에 로그인한 탭을 열어 둔 채 자리를 떠나면 그 사이 누군가가 화면을 보거나 조작할 수 있습니다. 업무 PC에서는 업무용 프로필과 개인용 프로필을 분리하고, 은행·공공기관 같은 민감한 사이트는 시간이 지나면 자동 로그아웃되도록 설정하면 사고 여지를 줄일 수 있습니다. 브라우저를 닫을 때 쿠키를 지우도록 설정하는 것도 방법이지만, 매번 다시 로그인해야 해서 불편하므로 &ldquo;민감한 사이트만 로그아웃&rdquo;하는 편이 현실적입니다.
          </p>
        </section>

        {/* 5. 정리 */}
        <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 sm:p-6 dark:border-amber-900/50 dark:bg-amber-950/20 space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-amber-900 dark:text-amber-200">
            5. 오늘 바로 해 볼 브라우저 위생 점검 5가지
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            첫째, 주소창에 <code>chrome://extensions</code>를 입력해 설치된 확장을 훑고 안 쓰는 것은 지웁니다. 둘째, 남이 쓰는 PC에서는 로그아웃을 습관화하고 비밀번호 저장·프로필 동기화를 켜지 않습니다. 셋째, 사이트가 깨지면 캐시만, 로그인이 꼬이면 그 사이트의 쿠키·사이트 데이터만 지워 문제를 좁힙니다. 넷째, 시크릿 모드를 익명성 도구로 오해하지 말고, 회사망·ISP에는 접속 기록이 남는다는 점을 기억합니다. 다섯째, 브라우저와 확장을 최신 버전으로 유지하고, 은행·공공기관·회사 계정에는 2단계 인증을 켜 두면 브라우저에서 생길 수 있는 대부분의 개인정보 사고를 예방할 수 있습니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="browser-privacy-extensions-guide" />
    </div>
  );
};
