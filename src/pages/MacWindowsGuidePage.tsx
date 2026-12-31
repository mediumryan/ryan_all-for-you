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
          <KnowledgeBreadcrumb subCategory="PC·맥·생산성" title="Windows vs macOS 차이점 & 맥 입문 상식" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              MACOS &amp; PRODUCTIVITY BASICS • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Windows vs macOS 차이점 &amp; 맥 입문자 필수 단축키·앱 삭제 상식
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              윈도우 PC만 쓰다가 맥북이나 아이맥으로 넘어오면 가장 먼저 당황하는 것이 빨간 닫기 버튼, 엔터 키 동작, 그리고 프로그램 삭제 방식입니다. 입문자가 첫날 꼭 알아두면 스트레스가 사라지는 핵심 차이점과 단축키를 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. Windows vs macOS 비교표 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. Windows 사용자가 가장 헷갈리는 5가지 차이
          </h2>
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
        </section>

        {/* 2. 앱 삭제 상식 */}
        <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 dark:border-amber-900/50 dark:bg-amber-950/20 space-y-2.5">
          <h2 className="text-base font-bold text-amber-900 dark:text-amber-200">
            🗑️ 맥에서 앱 삭제할 때 응용 프로그램 폴더만 지우면 끝일까?
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            대부분의 가벼운 앱은 <code>응용 프로그램(Applications)</code> 폴더에서 <code>.app</code> 파일을 휴지통으로 옮기면 실행 파일은 삭제됩니다. 하지만 사용 중 쌓인 설정·캐시 데이터는 <code>~/Library/Application Support</code>, <code>~/Library/Preferences</code> 등에 남는 경우가 많습니다.
          </p>
          <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            <li>
              <strong>용량이 큰 앱·재설치가 필요한 앱:</strong> <strong>AppCleaner</strong>나 <strong>Pearcleaner</strong> 같은 무료 정리 도구를 쓰면 흩어진 찌꺼기 파일까지 한 번에 찾아 지울 수 있습니다.
            </li>
            <li>
              <strong>Adobe·백신·VPN·드라이버류:</strong> 백그라운드 데몬이 함께 깔리므로 공식 <strong>Uninstaller(제거 프로그램)</strong>를 실행해 지워야 안전합니다.
            </li>
          </ul>
        </section>

        {/* 3. 필수 단축키 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 손에 익히면 퇴근이 빨라지는 맥 필수 단축키 8선
          </h2>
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
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="mac-windows-guide" />
    </div>
  );
};
