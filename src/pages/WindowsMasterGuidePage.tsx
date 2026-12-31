import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const BEGINNER_TIPS = [
  {
    title: '클립보드 기록 (Win + V)',
    desc: '방금 복사한 텍스트·이미지만 붙여넣는 것이 아니라, 최근 복사한 내역 여러 개를 목록에서 골라 붙여넣을 수 있습니다. 처음 누르면 "켜기" 버튼으로 바로 활성화됩니다.',
  },
  {
    title: '부분 화면 캡처 (Win + Shift + S)',
    desc: '별도 캡처 프로그램 없이 원하는 영역·창·전체 화면을 즉시 잘라 클립보드에 저장합니다. 녹화 기능도 함께 지원합니다.',
  },
  {
    title: '가상 데스크톱 & 창 스냅 (Win + 방향키 / Win + Ctrl + D)',
    desc: '업무용 창과 메신저 창을 데스크톱 1·2로 분리하거나, Win + ←/→로 화면을 정확히 2분할·4분할해 멀티태스킹 효율을 높일 수 있습니다.',
  },
  {
    title: '빠른 화면 잠금 & 작업 관리자 (Win + L / Ctrl + Shift + Esc)',
    desc: '자리 비울 때 Win + L로 즉시 잠그고, 프로그램이 멈췄을 때는 Ctrl + Alt + Del을 거치지 않고 Ctrl + Shift + Esc로 바로 작업 관리자를 열 수 있습니다.',
  },
];

const ADVANCED_TOOLS = [
  {
    badge: '필수 생산성 유틸리티',
    name: 'Microsoft PowerToys',
    detail:
      '마이크로소프트가 직접 배포하는 무료 오픈소스 파워유저 도구 모음입니다. 원하는 레이아웃대로 창을 쪼개는 FancyZones, 맥 Spotlight처럼 앱·파일·계산을 한 번에 여는 PowerToys Run(Alt + Space), 이미지 속 글자를 바로 복사하는 텍스트 추출기(Win + Shift + T)가 핵심입니다.',
  },
  {
    badge: 'CLI 패키지 매니저',
    name: 'winget (Windows 패키지 관리자)',
    detail:
      '웹사이트를 돌아다니며 설치 파일(.exe)을 받을 필요 없이 터미널에서 "winget install Microsoft.PowerToys"처럼 한 줄로 앱을 설치합니다. 포맷 후 새 PC 세팅이나 "winget upgrade --all"로 모든 앱 한 번에 업데이트할 때 압도적으로 편합니다.',
  },
  {
    badge: '개발·서버 환경',
    name: 'WSL2 (Windows Subsystem for Linux)',
    detail:
      '무거운 가상머신(VM) 없이 윈도우 안에서 Ubuntu 같은 리눅스 터미널과 Docker를 네이티브에 가까운 속도로 실행합니다. 윈도우의 편리한 GUI와 리눅스 개발 환경을 동시에 누릴 수 있는 현대 윈도우의 최고 강점입니다.',
  },
];

export const WindowsMasterGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="Windows" title="Windows 역사와 특징·꿀팁·고급 생산성" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              WINDOWS MASTER GUIDE • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Windows 완벽 정리: 역사와 특징부터 입문 꿀팁·고급 생산성까지
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              전 세계 PC 시장에서 가장 오랫동안 표준 자리를 지켜온 운영체제, Windows의 탄생 배경과 아키텍처 특징부터 일상 업무가 편해지는 단계별 단축키 꿀팁, 그리고 PowerToys·winget·WSL2 같은 고급 생산성 기술까지 한 번에 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 기원과 특징 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 기원과 특징: MS-DOS 껍데기에서 엔터프라이즈 OS로
          </h2>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <p>
              <strong>기원:</strong> 1985년 마이크로소프트가 텍스트 명령어 기반 운영체제인 <strong>MS-DOS</strong> 위에서 마우스로 창(Window)을 띄워 쓸 수 있는 그래픽 환경(Windows 1.0)을 내놓은 것이 시작입니다. 이후 1995년 시작 버튼과 작업 표시줄을 도입한 <strong>Windows 95</strong>로 대중화를 이뤘고, 기업용으로 개발되던 견고한 <strong>Windows NT 커널</strong>이 Windows XP(2001)부터 통합되어 현재의 Windows 10·11로 이어지고 있습니다.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="rounded-xl bg-white dark:bg-slate-900 p-3.5 border border-slate-200 dark:border-slate-700">
                <div className="font-bold text-slate-900 dark:text-white">압도적 호환성</div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">다양한 제조사 하드웨어, 국내 업무·관공서 프로그램, PC 게임을 가장 폭넓게 지원합니다.</p>
              </div>
              <div className="rounded-xl bg-white dark:bg-slate-900 p-3.5 border border-slate-200 dark:border-slate-700">
                <div className="font-bold text-slate-900 dark:text-white">드라이브 &amp; 레지스트리</div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">C:\, D:\ 드라이브 문자 구조와 시스템 설정을 중앙 데이터베이스(레지스트리)에 저장합니다.</p>
              </div>
              <div className="rounded-xl bg-white dark:bg-slate-900 p-3.5 border border-slate-200 dark:border-slate-700">
                <div className="font-bold text-slate-900 dark:text-white">하위 호환 철학</div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">10~20년 전에 만든 구버전 프로그램도 호환성 모드로 돌아가는 경우가 많습니다.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. 단계별 사용 꿀팁 */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 실무 속도가 빨라지는 단계별 Windows 꿀팁
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BEGINNER_TIPS.map((tip) => (
              <div
                key={tip.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 space-y-2"
              >
                <h3 className="text-sm sm:text-base font-bold text-blue-700 dark:text-blue-400">{tip.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. 생산성 고급 기술 */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            3. 생산성을 한 단계 끌어올리는 고급 기술 3선
          </h2>
          <div className="space-y-3.5">
            {ADVANCED_TOOLS.map((tool) => (
              <div
                key={tool.name}
                className="rounded-2xl border border-blue-200 bg-blue-50/50 p-5 dark:border-blue-900/50 dark:bg-blue-950/20 space-y-2"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                    {tool.badge}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{tool.name}</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{tool.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="windows-master-guide" />
    </div>
  );
};
