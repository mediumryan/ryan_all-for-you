import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const KEY_DIFFS = [
  {
    feature: '기본 보조키',
    win: 'Ctrl (컨트롤)',
    mac: '⌘ Command (커맨드)',
  },
  {
    feature: '창 닫기 vs 앱 완전 종료',
    win: '오른쪽 위 X 누르면 보통 앱 종료',
    mac: '빨간 버튼(⌘+W)은 창만 닫음 / 완전 종료는 ⌘+Q',
  },
  {
    feature: '프로그램 삭제 방식',
    win: '설정 → 앱(프로그램 추가/제거)에서 일괄 제거',
    mac: '응용 프로그램(.app) 휴지통 이동 (단, ~/Library 캐시 남을 수 있음)',
  },
  {
    feature: '파일/폴더 탐색기',
    win: '파일 탐색기 (Win + E)',
    mac: 'Finder (실행: Enter가 아니라 이름 변경, 열기는 ⌘+O 또는 ⌘+↓)',
  },
  {
    feature: '한/영 전환',
    win: '한/영 키 또는 Shift + Space',
    mac: 'Caps Lock (또는 Control + Space / Globe 키)',
  },
];

const ESSENTIAL_SHORTCUTS = [
  { action: '복사 / 붙여넣기 / 잘라내기(이동)', keys: '⌘ + C / ⌘ + V / (이동 시 ⌘ + Option + V)' },
  { action: 'Spotlight 통합 검색 (앱·파일·계산기)', keys: '⌘ + Space' },
  { action: '전체 화면 / 선택 영역 캡처', keys: '⌘ + Shift + 3 / ⌘ + Shift + 4' },
  { action: '스크린샷·녹화 메뉴 열기', keys: '⌘ + Shift + 5' },
  { action: '현재 창 닫기 / 앱 완전 종료', keys: '⌘ + W / ⌘ + Q' },
  { action: '응답 없는 앱 강제 종료 창 열기', keys: '⌘ + Option + Esc' },
  { action: 'Finder에서 특정 경로 바로 이동', keys: '⌘ + Shift + G' },
  { action: '이모지 & 특수문자 입력창 열기', keys: 'Control + ⌘ + Space' },
];

export const MacWindowsGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="Mac" title="Windows vs macOS 차이점 & 맥 입문 상식" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              MACOS &amp; PRODUCTIVITY BASICS • 읽는 시간 약 7분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Windows vs macOS 차이점 &amp; 맥 입문자 필수 단축키·앱 삭제 상식
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-7">
              수년간 Windows PC만 사용하다가 처음 맥북이나 아이맥을 책상 위에 올려두면 설렘도 잠시, 예상치 못한 순간에 턱턱 막히는 경험을 하게 됩니다. 파일을 열려고 엔터 키를 눌렀는데 파일 이름이 바뀌고, 빨간 X 버튼을 눌렀는데도 앱이 계속 켜져 있으며, 프로그램을 지우려고 제어판을 찾아봐도 보이지 않기 때문입니다. 이는 맥이 불편해서가 아니라 두 운영체제가 세상을 바라보는 설계 철학이 다르기 때문입니다. 첫날부터 스트레스 없이 맥에 적응할 수 있도록 핵심 차이점과 앱 삭제 원리, 실전 단축키를 차근차근 풀어드립니다.
            </p>
          </header>
        </div>

        {/* 1. Windows vs macOS 비교표 & 철학 차이 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. Windows 사용자가 가장 헷갈리는 5가지 구조적 차이
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            Windows는 기본적으로 &lsquo;문서 창 하나 = 프로그램 하나&rsquo;라는 개념이 강합니다. 브라우저나 워드 창의 오른쪽 위 X 버튼을 누르면 해당 창과 함께 프로그램 프로세스도 종료되는 경우가 대부분입니다. 반면 macOS는 화면 상단의 메뉴 막대(Menu Bar)를 중심으로 <strong>&lsquo;애플리케이션 본체&rsquo;와 &lsquo;개별 창&rsquo;을 엄격히 분리</strong>합니다. 창 왼쪽 위의 빨간 버튼을 누르거나 <code>⌘ + W</code>를 누르면 현재 열려 있던 종이(창)만 치워질 뿐, 앱 자체는 메모리에 살아 남아 다음 창을 0.1초 만에 열 준비를 합니다. 진짜로 앱을 완전히 끄고 싶을 때는 독(Dock) 아이콘 아래의 작은 점을 확인한 뒤 <strong><code>⌘ + Q</code>(Quit)</strong>를 눌러야 합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            파일 탐색기인 <strong>Finder</strong>에서도 비슷한 오해가 자주 발생합니다. Windows 탐색기에서 파일을 선택하고 <code>Enter</code>를 누르면 파일이 실행되지만, macOS의 Finder에서 <code>Enter</code>는 &lsquo;이름 변경(Rename)&rsquo; 단축키입니다. 파일을 열려면 <code>⌘ + O</code>(Open)나 <code>⌘ + ↓</code>를 눌러야 합니다. 또한 <code>⌘ + X</code>로 파일을 잘라내는 대신, 먼저 <code>⌘ + C</code>로 복사한 뒤 목적지 폴더에서 <strong><code>⌘ + Option + V</code></strong>를 눌러 &lsquo;여기로 항목 이동&rsquo;을 실행하는 방식 역시 입문자가 초기에 꼭 기억해 두어야 할 차이점입니다.
          </p>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3 font-bold">항목</th>
                  <th className="px-4 py-3 font-bold">Windows</th>
                  <th className="px-4 py-3 font-bold text-indigo-700 dark:text-indigo-400">macOS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {KEY_DIFFS.map((row) => (
                  <tr key={row.feature} className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">{row.feature}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row.win}</td>
                    <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-100">{row.mac}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            한/영 전환과 보조키 손가락 위치도 처음에는 어색할 수 있습니다. Windows에서 새끼손가락으로 <code>Ctrl</code>을 누르던 습관 대신, 맥에서는 스페이스바 바로 옆에 있는 <strong><code>⌘ Command</code></strong> 키를 엄지손가락으로 누르는 것이 정석입니다. 덕분에 손목이 훨씬 덜 꺾이며, 터미널에서 프로세스를 중단할 때 쓰는 <code>Control + C</code>와 복사 단축키 <code>⌘ + C</code>가 깔끔하게 분리되는 장점도 있습니다. 한/영 전환은 맥의 기본 <code>Caps Lock</code> 짧은 누르기에 익숙해지면 오히려 한 손으로 빠르게 전환할 수 있어 쾌적합니다.
          </p>
        </section>

        {/* 2. 앱 삭제 상식 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 맥에서 앱 삭제할 때 응용 프로그램 폴더만 지우면 끝일까?
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            맥에 프로그램을 설치할 때 흔히 <code>.dmg</code> 파일을 열어 앱 아이콘을 <code>응용 프로그램(Applications)</code> 폴더로 드래그하는 모습을 보고 &ldquo;와, 맥은 설치와 삭제가 정말 단순하구나&rdquo;라고 감탄하게 됩니다. 실제로 macOS의 앱은 실행 파일과 이미지, 라이브러리 리소스가 하나의 <code>.app</code> 번들 폴더 안에 묶여 있어, 이 아이콘만 휴지통으로 옮겨도 프로그램 본체는 즉시 사라집니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            하지만 여기서 한 가지 함정이 있습니다. 앱을 사용하는 동안 생성된 로그인 정보, 사용자 설정, 임시 캐시 데이터는 <code>.app</code> 번들 바깥의 숨겨진 사용자 라이브러리 폴더(<code>~/Library/Application Support</code>, <code>~/Library/Preferences</code>, <code>~/Library/Caches</code> 등)에 별도로 저장됩니다. 가벼운 유틸리티라면 몇 메가바이트 남는 것이 큰 문제가 되지 않지만, 용량이 큰 에디터나 메신저, 혹은 오류 때문에 완전히 초기화해 재설치해야 하는 앱이라면 찌꺼기 파일이 남아 문제를 일으킬 수 있습니다.
          </p>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 dark:border-amber-900/50 dark:bg-amber-950/20 space-y-2.5">
            <h3 className="text-sm sm:text-base font-bold text-amber-900 dark:text-amber-200">
              상황별 올바른 macOS 앱 완전 삭제 전략
            </h3>
            <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <li>
                <strong>일반 앱·대용량 앱을 깔끔히 지울 때:</strong> <strong>AppCleaner</strong>나 <strong>Pearcleaner</strong> 같은 무료 오픈소스 정리 도구를 실행한 뒤 삭제할 앱을 창 위로 끌어다 놓으면, <code>~/Library</code> 곳곳에 흩어진 관련 설정과 캐시 파일까지 한 번에 찾아 안전하게 지워줍니다.
              </li>
              <li>
                <strong>Adobe·백신·VPN·프린터 드라이버류:</strong> 이런 프로그램들은 시스템 깊숙이 백그라운드 데몬이나 커널 확장 기능을 함께 설치하므로, 단순히 <code>.app</code>만 지우면 부팅할 때마다 에러 팝업이 뜰 수 있습니다. 반드시 설치 시 함께 제공되거나 공식 홈페이지에서 배포하는 <strong>전용 Uninstaller(제거 프로그램)</strong>를 실행해 지워야 합니다.
              </li>
            </ul>
          </div>
        </section>

        {/* 3. 필수 단축키 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 손에 익히면 퇴근이 빨라지는 맥 필수 단축키 8선
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            맥의 진짜 매력은 트랙패드 제스처와 키보드 단축키가 어우러질 때 나타납니다. 특히 <strong>Spotlight(<code>⌘ + Space</code>)</strong>는 앱 실행을 위해 마우스를 독까지 움직일 필요 없이 두 글자만 쳐서 바로 띄워주는 만능 비서 역할을 하며, <strong><code>⌘ + Shift + 4</code></strong>는 원하는 영역만 정확히 캡처해 바탕화면에 저장하거나 <code>Control</code>을 함께 눌러 클립보드로 바로 복사할 수 있어 실무에서 가장 사랑받는 단축키입니다. 아래 8가지 조합만 메모해 두고 일주일만 의식적으로 써보시면 손이 저절로 움직이게 될 것입니다.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ESSENTIAL_SHORTCUTS.map((sc) => (
              <div
                key={sc.action}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <span className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">{sc.action}</span>
                <code className="shrink-0 rounded-lg bg-white px-2.5 py-1 text-xs font-mono font-bold text-indigo-600 border border-slate-200 dark:bg-slate-900 dark:border-slate-700 dark:text-indigo-400">
                  {sc.keys}
                </code>
              </div>
            ))}
          </div>
        </section>

        {/* 4. 맺음말 */}
        <section className="space-y-3 rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/20">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            4. 마치며: Windows의 습관을 잠시 내려놓으면 보이는 맥의 편리함
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            새로운 운영체제에 적응할 때 가장 큰 장애물은 기능이 부족해서가 아니라 &lsquo;원래 쓰던 방식과 다르다&rsquo;는 낯설음입니다. Windows의 방식을 그대로 맥에 억지로 이식하려 하기보다, <code>⌘ + W</code>와 <code>⌘ + Q</code>의 차이, 그리고 Spotlight 중심의 작업 흐름을 한 번만 받아들여 보세요. 며칠 뒤에는 왜 수많은 사용자들이 맥의 작업 환경에 열광하는지 자연스럽게 체감하게 되실 겁니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="mac-windows-guide" />
    </div>
  );
};
