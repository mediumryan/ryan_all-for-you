import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

export const WindowsMasterGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="Windows" title="Windows 역사와 특징·꿀팁·고급 생산성" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              WINDOWS MASTER GUIDE • 읽는 시간 약 7분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Windows 완벽 정리: 역사와 특징부터 입문 꿀팁·고급 생산성까지
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-7">
              우리가 매일 아침 출근해서 모니터를 켜면 가장 먼저 마주하는 화면이 바로 Windows입니다. 너무 익숙해서 공기처럼 당연하게 여기지만, 정작 Windows가 어떤 철학으로 만들어졌고 숨겨진 기본 기능을 어떻게 조합해야 업무 시간이 절반으로 줄어드는지 제대로 알고 쓰는 사람은 의외로 많지 않습니다. 단순한 마우스 클릭을 넘어 운영체제의 구조를 이해하고, PowerToys와 winget, WSL2 같은 현대적 도구까지 활용하는 실전 가이드를 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 기원과 특징 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. MS-DOS 껍데기에서 엔터프라이즈 OS로: Windows의 탄생과 아키텍처
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            Windows의 역사는 1985년 마이크로소프트가 내놓은 Windows 1.0에서 시작됩니다. 당시 개인용 컴퓨터는 검은 화면에 하얀 글자로 명령어를 직접 입력해야 하는 <strong>MS-DOS</strong> 환경이 표준이었지만, 마이크로소프트는 그 위에 마우스로 창(Window)을 띄우고 아이콘을 클릭할 수 있는 그래픽 사용자 환경(GUI)을 얹었습니다. 이후 1995년 등장한 <strong>Windows 95</strong>는 오늘날까지도 익숙한 &lsquo;시작 버튼&rsquo;과 &lsquo;작업 표시줄&rsquo; 개념을 정립하며 전 세계 가정과 사무실에 PC 대중화를 이끌었습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            하지만 초기 Windows 9x 계열은 DOS 기반의 한계로 블루스크린이 잦다는 약점이 있었습니다. 이를 근본적으로 해결한 전환점이 바로 2001년 출시된 <strong>Windows XP</strong>입니다. 기업용 서버 시장을 겨냥해 바닥부터 안정적으로 설계된 <strong>Windows NT 커널</strong>을 일반 소비자용 OS와 통합하면서, 보안성과 멀티태스킹 안정성이 비약적으로 향상되었습니다. 오늘날 우리가 쓰는 Windows 10과 Windows 11 역시 이 NT 커널의 직계 후손입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            Windows를 다른 운영체제와 구분 짓는 가장 큰 특징은 <strong>압도적인 하드웨어·소프트웨어 호환성</strong>과 <strong>하위 호환 철학</strong>입니다. <code>C:\</code>, <code>D:\</code>처럼 저장장치마다 드라이브 문자를 부여하는 방식은 MS-DOS 시절 플로피 디스크(A, B)와 하드 디스크(C)를 구분하던 관습이 이어진 것이며, 시스템 설정을 중앙 데이터베이스인 <strong>레지스트리(Registry)</strong>에 통합 관리하는 구조 덕분에 10~20년 전에 개발된 구버전 업무 프로그램이나 국내 관공서·금융 보안 모듈, 수많은 게이밍 주변기기까지 호환성 모드로 매끄럽게 구동할 수 있습니다.
          </p>
        </section>

        {/* 2. 단계별 사용 꿀팁 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 매일 쓰는 기본기부터 바꾸기: 실무 속도가 빨라지는 Windows 꿀팁
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            업무 효율을 높이기 위해 거창한 유료 프로그램을 설치할 필요는 없습니다. Windows에 이미 기본 탑재되어 있지만 많은 사용자가 지나치는 네 가지 단축키만 손에 익혀도 하루 수십 번의 불필요한 반복 작업을 없앨 수 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            첫째는 <strong>클립보드 기록(<code>Win + V</code>)</strong>입니다. 보통 문서를 정리할 때 A 문장을 복사해 붙여넣고, 다시 돌아가 B 문장을 복사하는 과정을 반복하곤 합니다. 하지만 <code>Win + V</code>를 한 번 눌러 &lsquo;켜기&rsquo;를 활성화해 두면, 최근에 복사한 텍스트와 이미지가 차곡차곡 목록에 쌓입니다. 여러 웹페이지에서 자료를 연속으로 <code>Ctrl + C</code> 해둔 뒤, 보고서 창으로 넘어와 <code>Win + V</code>로 원하는 항목만 골라 순서대로 붙여넣으면 작업 흐름이 끊기지 않습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            둘째는 <strong>부분 화면 캡처(<code>Win + Shift + S</code>)</strong>입니다. 여전히 <code>PrtSc</code> 키를 눌러 전체 화면을 찍고 그림판에 붙여넣어 잘라내는 분들도 많지만, <code>Win + Shift + S</code>를 누르면 화면이 어두워지며 사각형·자유형·특정 창·전체 화면 중 원하는 영역만 즉시 잘라 클립보드에 저장해 줍니다. 방금 캡처한 이미지를 메신저 대화창에 바로 <code>Ctrl + V</code>로 전송할 수 있고, 간단한 밑줄이나 형광펜 표시, 화면 녹화까지 별도 캡처 툴 없이 한 번에 해결됩니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            셋째는 <strong>창 스냅과 가상 데스크톱(<code>Win + 방향키</code> / <code>Win + Ctrl + D</code>)</strong>입니다. 엑셀 시트와 브라우저를 나란히 놓고 비교해야 할 때 마우스로 창 테두리를 끌며 크기를 맞출 필요가 없습니다. 활성 창에서 <code>Win + ←</code> 또는 <code>Win + →</code>를 누르면 화면이 정확히 2분할되며, 위아래 방향키를 조합하면 4분할까지 깔끔하게 배치됩니다. 또한 메신저와 개인 브라우저 창이 업무 창과 섞여 산만할 때는 <code>Win + Ctrl + D</code>로 새로운 가상 데스크톱을 만들어 &lsquo;집중 업무용&rsquo;과 &lsquo;소통용&rsquo; 공간을 완전히 분리해 보세요(<code>Win + Ctrl + ←/→</code>로 전환).
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            마지막으로 흔히 겪는 실수 중 하나는 프로그램이 응답하지 않을 때 <code>Ctrl + Alt + Del</code>을 누르거나 전원 버튼으로 강제 재부팅하는 것입니다. 대신 <strong><code>Ctrl + Shift + Esc</code></strong>를 누르면 중간 메뉴 화면을 거치지 않고 곧바로 <strong>작업 관리자</strong>가 열려 멈춘 프로세스만 깔끔하게 종료할 수 있습니다. 자리를 비울 때는 <strong><code>Win + L</code></strong>을 습관화해 1초 만에 화면을 잠그는 보안 습관도 꼭 함께 챙기시기 바랍니다.
          </p>
        </section>

        {/* 3. 생산성 고급 기술 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 파워유저의 비밀 병기: PowerToys·winget·WSL2로 완성하는 고급 생산성
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            기본 단축키에 익숙해졌다면, 이제 마이크로소프트가 공식적으로 제공하는 세 가지 고급 도구를 도입해 Windows의 잠재력을 끝까지 끌어올릴 차례입니다. 이 도구들은 모두 무료이며, 한 번 세팅해 두면 PC를 다루는 감각 자체가 달라집니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            가장 먼저 추천할 도구는 <strong>Microsoft PowerToys</strong>입니다. 마이크로소프트 엔지니어들이 오픈소스로 직접 개발·배포하는 유틸리티 모음으로, 그중에서도 세 가지 기능이 핵심입니다. 와이드 모니터나 듀얼 모니터 환경에서 기본 2분할이 아쉽다면 <strong>FancyZones</strong>로 나만의 격자 레이아웃(예: 3단 분할, 좌측 60%·우측 상하 20%)을 만들어 <code>Shift</code>를 누른 채 창을 끌기만 하면 정확히 맞춰집니다. 맥의 Spotlight처럼 앱 실행, 파일 검색, 간단한 사칙연산과 단위 변환을 한 번에 처리하는 <strong>PowerToys Run(<code>Alt + Space</code>)</strong>과, 스크린샷이나 유튜브 영상 속 복사가 안 되는 글자를 드래그만으로 OCR 추출해 주는 <strong>텍스트 추출기(<code>Win + Shift + T</code>)</strong> 역시 실무에서 감탄이 나오는 기능입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            두 번째는 공식 CLI 패키지 관리자인 <strong>winget</strong>입니다. 새 노트북을 사거나 PC를 포맷한 뒤 크롬, 카카오톡, 노션, VS Code 등을 일일이 검색해 웹사이트에서 <code>.exe</code> 파일을 내려받고 광고성 제휴 프로그램 체크박스를 해제하느라 시간을 허비한 경험이 있을 것입니다. 이제 PowerShell이나 명령 프롬프트를 열고 <code>winget install Microsoft.PowerToys</code>처럼 명령어 한 줄만 입력하면 공식 저장소에서 안전하게 설치됩니다. 특히 주기적으로 <code>winget upgrade --all</code>을 실행하면 PC에 깔린 수십 개의 프로그램을 한 번에 최신 버전으로 업데이트할 수 있어 보안 관리까지 수월해집니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            세 번째는 개발자와 IT 실무자에게 혁신을 가져온 <strong>WSL2(Windows Subsystem for Linux)</strong>입니다. 과거에는 Windows에서 리눅스 서버 환경이나 Docker를 쓰려면 무거운 가상머신(VMware, VirtualBox)을 띄워 메모리를 크게 할당해야 했습니다. 하지만 WSL2는 경량화된 실제 리눅스 커널을 Windows 내부에 직접 통합해, 터미널을 열면 Ubuntu 같은 리눅스 배포판이 거의 네이티브 속도로 즉시 실행됩니다. 덕분에 Windows의 쾌적한 GUI 앱(오피스, 포토샵, 메신저)을 그대로 쓰면서도, 코드 빌드와 컨테이너 운영은 리눅스 표준 환경에서 처리하는 최상의 하이브리드 워크플로우를 구축할 수 있습니다.
          </p>
        </section>

        {/* 4. 맺음말 */}
        <section className="space-y-3 rounded-2xl border border-blue-200 bg-blue-50/50 p-5 dark:border-blue-900/50 dark:bg-blue-950/20">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            4. 마치며: 익숙한 운영체제를 &lsquo;내 도구&rsquo;로 만드는 첫걸음
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            운영체제를 잘 다룬다는 것은 복잡한 컴퓨터 공학 지식을 외우는 것이 아니라, 내가 매일 반복하는 손동작을 하나씩 줄여나가는 과정입니다. 오늘 글을 읽고 당장 모든 기능을 한꺼번에 쓰려 하기보다, 내일 아침 컴퓨터를 켜자마자 <code>Win + V</code>로 클립보드 기록을 켜고 <code>Win + Shift + S</code>로 캡처하는 것부터 시작해 보세요. 그 작은 편리함이 손에 익을 때쯤 PowerToys와 winget을 하나씩 더해 나간다면, 어느새 남들보다 훨씬 여유롭고 빠르게 일하는 자신을 발견하게 될 것입니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="windows-master-guide" />
    </div>
  );
};
