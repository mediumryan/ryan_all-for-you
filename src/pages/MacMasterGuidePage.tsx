import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const BEGINNER_TIPS = [
  {
    title: 'Spotlight 만능 검색 (⌘ + Space)',
    desc: '앱 실행과 파일 검색뿐 아니라 "1250*1.1" 같은 사칙연산, "100달러 원화", "30cm inch" 같은 환율·단위 변환까지 검색창에서 바로 계산합니다.',
  },
  {
    title: '기본 앱 "미리보기(Preview)"로 PDF 편집·서명',
    desc: '별도 유료 PDF 프로그램 없이도 미리보기 앱에서 여러 PDF를 합치거나 특정 페이지를 빼고, 트랙패드에 직접 서명한 사인을 문서에 바로 얹을 수 있습니다.',
  },
  {
    title: 'Quick Look 빠른 훑어보기 (파일 선택 후 Space)',
    desc: 'Finder에서 이미지, PDF, 영상, 문서 파일을 더블클릭해 열지 않고 Space바만 누르면 0.1초 만에 내용을 미리 보고 방향키로 넘겨볼 수 있습니다.',
  },
  {
    title: '애플 생태계 연속성 (AirDrop · 유니버설 클립보드)',
    desc: '아이폰에서 복사(복사하기)한 글자나 링크를 맥북에서 바로 ⌘+V로 붙여넣을 수 있고, 대용량 사진·파일도 AirDrop으로 몇 초 만에 주고받습니다.',
  },
];

const ADVANCED_TOOLS = [
  {
    badge: '필수 패키지 관리자',
    name: 'Homebrew (터미널 기반 앱 설치 & 완전 삭제)',
    detail:
      '개발자와 맥 파워유저의 필수품입니다. "brew install --cask raycast"처럼 명령어 한 줄로 앱을 설치하고, 지울 때도 "brew uninstall --zap 앱이름"으로 ~/Library의 설정·캐시 찌꺼기까지 한 번에 깔끔하게 제거할 수 있습니다.',
  },
  {
    badge: '런처 & 워크플로우 혁신',
    name: 'Raycast (또는 Alfred)',
    detail:
      '기본 Spotlight를 대체하는 초고속 런처입니다. 클립보드 히스토리, 스니펫(자주 쓰는 문구 자동완성), 창 크기 조절 단축키, 번역, 캘린더 일정 확인까지 마우스에 손을 대지 않고 키보드만으로 처리할 수 있습니다.',
  },
  {
    badge: '네이티브 자동화 & CLI',
    name: '단축어(Shortcuts) & macOS 터미널 연동',
    detail:
      '반복적인 이미지 리사이즈나 파일명 일괄 변경은 기본 "단축어" 앱이나 Finder의 [이름 변경] 일괄 기능으로 자동화할 수 있습니다. 터미널에서는 "pbcopy"(출력을 클립보드로 복사), "open ."(현재 폴더 Finder로 열기) 같은 맥 전용 명령어가 매우 유용합니다.',
  },
];

export const MacMasterGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="Mac" title="macOS 유닉스 기원·실전 꿀팁·고급 생산성" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              MACOS MASTER GUIDE • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              macOS 완벽 정리: 유닉스 기원부터 실전 꿀팁·고급 생산성까지
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              직관적인 트랙패드 제스처와 긴 배터리 수명으로 사랑받는 macOS가 사실은 견고한 유닉스(UNIX) 뿌리 위에서 태어났다는 사실을 아시나요? OS의 기원과 철학부터 입문 꿀팁, Homebrew·Raycast 같은 고급 생산성 도구까지 단계별로 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 기원과 특징 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 기원과 특징: NeXTSTEP에서 Apple Silicon macOS까지
          </h2>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <p>
              <strong>기원:</strong> 1984년 클래식 Macintosh OS로 시작한 애플은 1990년대 후반 스티브 잡스가 세운 NeXT를 인수하면서, <strong>BSD 유닉스 기반의 NeXTSTEP</strong>을 토대로 OS를 완전히 재설계했습니다. 그렇게 탄생한 것이 2001년 <strong>Mac OS X</strong>(현재의 macOS)이며, 내부 핵심 커널(Darwin)이 공식 UNIX 인증을 받아 아름다운 GUI와 강력한 유닉스 터미널을 동시에 갖추게 되었습니다.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="rounded-xl bg-white dark:bg-slate-900 p-3.5 border border-slate-200 dark:border-slate-700">
                <div className="font-bold text-slate-900 dark:text-white">번들(.app) 구조</div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">실행 파일과 리소스가 하나의 .app 패키지 안에 담겨 응용 프로그램 폴더에 넣고 빼기 쉽습니다.</p>
              </div>
              <div className="rounded-xl bg-white dark:bg-slate-900 p-3.5 border border-slate-200 dark:border-slate-700">
                <div className="font-bold text-slate-900 dark:text-white">하드웨어·SW 통합</div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Apple Silicon(M 시리즈) 칩과 OS가 함께 설계되어 전성비와 절전 복귀 속도가 뛰어납니다.</p>
              </div>
              <div className="rounded-xl bg-white dark:bg-slate-900 p-3.5 border border-slate-200 dark:border-slate-700">
                <div className="font-bold text-slate-900 dark:text-white">POSIX 호환 터미널</div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">리눅스 서버와 비슷한 쉘(zsh) 환경을 기본 제공해 개발·데이터 작업에 매우 유리합니다.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. 단계별 사용 꿀팁 */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 모르면 손해 보는 단계별 macOS 실전 꿀팁
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BEGINNER_TIPS.map((tip) => (
              <div
                key={tip.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 space-y-2"
              >
                <h3 className="text-sm sm:text-base font-bold text-indigo-700 dark:text-indigo-400">{tip.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. 생산성 고급 기술 */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            3. 맥을 200% 활용하는 고급 생산성 기술 3선
          </h2>
          <div className="space-y-3.5">
            {ADVANCED_TOOLS.map((tool) => (
              <div
                key={tool.name}
                className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/20 space-y-2"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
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
      <ToolGuideArticle toolId="mac-master-guide" />
    </div>
  );
};
