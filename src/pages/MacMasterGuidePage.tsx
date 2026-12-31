import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

export const MacMasterGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="Mac" title="macOS 유닉스 기원·실전 꿀팁·고급 생산성" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              MACOS MASTER GUIDE • 읽는 시간 약 7분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              macOS 완벽 정리: 유닉스 기원부터 실전 꿀팁·고급 생산성까지
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-7">
              맥북을 처음 접하는 사람들은 흔히 부드러운 트랙패드 제스처와 미려한 화면 디자인, 그리고 하루 종일 가는 배터리 수명에 먼저 매력을 느낍니다. 하지만 개발자와 크리에이터들이 오랫동안 macOS를 떠나지 못하는 진짜 이유는 그 우아한 겉모습 아래에 단단한 <strong>유닉스(UNIX)</strong> 엔진이 숨어 있기 때문입니다. macOS가 어떻게 탄생했고 어떤 구조적 강점을 지니는지부터, 기본 내장 앱만으로 업무를 끝내는 실전 꿀팁, 그리고 Homebrew와 Raycast로 작업 속도를 극대화하는 고급 기술까지 차례대로 살펴보겠습니다.
            </p>
          </header>
        </div>

        {/* 1. 기원과 특징 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. NeXTSTEP에서 Apple Silicon macOS까지: 유닉스 기원과 아키텍처
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            1984년 클래식 Macintosh OS로 개인용 컴퓨터의 GUI 시대를 열었던 애플은, 1990년대 중반 OS 노후화로 큰 위기를 맞았습니다. 이때 애플이 선택한 해법은 스티브 잡스가 애플을 떠나 세웠던 회사 <strong>NeXT</strong>를 인수하는 것이었습니다. 애플은 NeXT가 보유한 BSD 유닉스 기반의 운영체제 <strong>NeXTSTEP</strong>을 토대로 차세대 OS를 바닥부터 다시 설계했고, 그 결과물이 바로 2001년 세상에 나온 <strong>Mac OS X</strong>(현재의 macOS)입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            이 역사적 결합 덕분에 macOS의 핵심 커널인 <strong>Darwin</strong>은 공식 UNIX 인증을 받은 정통 유닉스 계열 운영체제가 되었습니다. 이는 사용자에게 두 가지 거대한 선물을 안겨주었습니다. 하나는 리눅스 서버와 거의 동일한 POSIX 호환 터미널(<code>zsh</code>) 환경으로, 별도의 복잡한 에뮬레이터 없이도 개발·데이터 분석·서버 관리 도구를 네이티브로 실행할 수 있다는 점입니다. 다른 하나는 실행 파일과 리소스가 하나의 <code>.app</code> 번들 폴더에 깔끔하게 캡슐화되는 구조 덕분에 시스템이 쉽게 어지럽혀지지 않는다는 것입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            여기에 2020년 이후 도입된 <strong>Apple Silicon(M 시리즈 칩)</strong>은 macOS의 완성도를 한 단계 더 끌어올렸습니다. 애플이 하드웨어 칩셋과 운영체제를 직접 함께 설계하기 때문에 메모리 대역폭과 전력 효율(전성비)이 극대화되었으며, 덮개를 열자마자 0.1초 만에 깨어나는 절전 복귀 속도와 팬 소음 없는 쾌적한 작업 환경이 가능해졌습니다.
          </p>
        </section>

        {/* 2. 단계별 사용 꿀팁 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 별도 앱 없이도 충분하다: 모르면 손해 보는 macOS 실전 꿀팁
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            맥을 처음 쓰기 시작할 때 많은 분들이 Windows 시절 습관대로 PDF 편집기, 이미지 뷰어, 계산기 앱 등을 인터넷에서 찾아 설치하곤 합니다. 하지만 macOS에는 이미 완성도 높은 기본 기능들이 곳곳에 숨어 있어, 몇 가지만 알아도 불필요한 서드파티 앱을 크게 줄일 수 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            대표적인 것이 <strong>Spotlight(<code>⌘ + Space</code>)</strong>입니다. 단순히 앱을 실행하고 파일을 찾는 검색창으로만 쓰기에는 아까울 정도로 똑똑합니다. 검색창에 <code>1250 * 1.1</code>처럼 수식을 입력하면 즉시 계산 결과를 보여주고, <code>100달러 원화</code>나 <code>30cm inch</code>를 입력하면 실시간 환율과 단위 변환 결과까지 바로 띄워줍니다. 급하게 계산기나 환율 사이트를 열 필요가 전혀 없습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            문서와 이미지 작업에서는 기본 앱 <strong>미리보기(Preview)</strong>와 <strong>Quick Look</strong>의 조합이 압권입니다. Finder에서 사진이나 PDF, 영상 파일을 선택하고 더블클릭하는 대신 <strong><code>Space</code> 바</strong>만 눌러보세요. 무거운 포토샵이나 아크로뱃이 켜질 때까지 기다릴 필요 없이 0.1초 만에 파일 내용이 화면에 떠오르며, 방향키로 다음 파일까지 휙휙 넘겨볼 수 있습니다. 또한 PDF 파일을 &lsquo;미리보기&rsquo; 앱으로 열면 여러 PDF 문서를 드래그해 하나로 합치거나 특정 페이지만 지울 수 있고, 트랙패드나 아이폰 화면에 직접 그린 손글씨 서명을 계약서 PDF 위에 바로 얹어 저장할 수도 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            만약 아이폰이나 아이패드를 함께 쓰고 있다면 애플 생태계의 <strong>연속성(Continuity)</strong> 기능을 놓치지 마세요. 같은 Apple ID와 Wi-Fi·블루투스가 켜져 있다면, 아이폰 사파리에서 복사하기를 누른 텍스트나 사진을 맥북에서 그대로 <code>⌘ + V</code>로 붙여넣을 수 있는 <strong>유니버설 클립보드</strong>가 작동합니다. 메신저에 &lsquo;나에게 보내기&rsquo;로 파일을 옮길 필요 없이 AirDrop으로 수 기가바이트 영상도 몇 초 만에 전송할 수 있습니다.
          </p>
        </section>

        {/* 3. 생산성 고급 기술 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 맥을 200% 활용하는 파워유저 기술: Homebrew·Raycast·단축어와 CLI
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            기본 기능에 익숙해졌다면, 이제 맥 파워유저들이 입을 모아 추천하는 세 가지 도구로 작업 환경을 한 차원 높여볼 차례입니다. 첫 번째는 터미널 기반 패키지 관리자인 <strong>Homebrew</strong>입니다. 웹사이트를 돌아다니며 설치 파일을 내려받는 대신 터미널에 <code>brew install --cask raycast</code>처럼 한 줄만 입력하면 앱이 자동으로 설치됩니다. 특히 앱을 지울 때 <code>brew uninstall --zap 앱이름</code>을 사용하면 <code>~/Library</code>에 숨어 있던 설정과 캐시 찌꺼기까지 한 번에 깔끔하게 정리해 주어 맥을 항상 새것처럼 유지할 수 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            두 번째는 기본 Spotlight를 대체하는 초고속 런처 <strong>Raycast</strong>(또는 Alfred)입니다. <code>⌘ + Space</code>를 Raycast에 할당해 두면 앱 실행은 물론이고, 이전에 복사해 둔 내역을 꺼내 쓰는 <strong>클립보드 히스토리</strong>, 자주 입력하는 이메일이나 계좌번호를 키워드 몇 글자로 완성해 주는 <strong>스니펫(Snippets)</strong>, 마우스 없이 창 크기를 좌우 반반으로 맞추는 <strong>창 관리 단축키</strong>, 심지어 번역과 캘린더 일정 확인까지 키보드에서 손을 떼지 않고 모두 처리할 수 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            세 번째는 맥의 네이티브 자동화 기능과 터미널의 결합입니다. 수십 장의 이미지 파일 이름을 한꺼번에 바꾸고 싶을 때는 Finder에서 파일들을 모두 선택한 뒤 우클릭 → <strong>[이름 변경]</strong>만 눌러도 규칙적인 일괄 변경이 가능하며, 반복적인 이미지 크기 조절이나 PDF 변환은 기본 탑재된 <strong>단축어(Shortcuts)</strong> 앱으로 우클릭 메뉴에 등록해 둘 수 있습니다. 터미널을 자주 쓴다면 명령어 실행 결과를 곧바로 클립보드에 담아주는 <code>pbcopy</code>(예: <code>cat key.pub | pbcopy</code>)와 현재 작업 중인 터미널 폴더를 Finder 창으로 즉시 열어주는 <code>open .</code> 명령어를 꼭 익혀두세요. GUI와 CLI를 자유롭게 오가는 맥만의 매력을 가장 실감하게 될 것입니다.
          </p>
        </section>

        {/* 4. 맺음말 */}
        <section className="space-y-3 rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/20">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            4. 마치며: 직관적 아름다움과 유닉스의 강인함이 만나는 지점
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            macOS는 입문자에게는 한없이 친절하고 직관적인 도구이지만, 깊이 파고들수록 유닉스 기반의 강력한 자동화와 개발 친화적인 확장성을 드러내는 매력적인 운영체제입니다. 오늘 소개한 Quick Look과 미리보기 앱의 활용법부터 가볍게 써보시고, 여유가 생길 때 Homebrew와 Raycast를 하나씩 도입해 보세요. 맥이 단순한 노트북을 넘어 가장 믿음직한 작업 파트너로 자리 잡을 것입니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="mac-master-guide" />
    </div>
  );
};
