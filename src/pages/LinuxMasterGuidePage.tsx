import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const BEGINNER_TIPS = [
  {
    title: '파일·디렉토리 기본 탐색 (ls · cd · pwd · find)',
    desc: 'ls -la로 숨김 파일과 권한까지 보고, cd -로 방금 전 폴더로 즉시 돌아갑니다. 파일을 찾을 때는 find . -name "*.log"처럼 패턴 검색을 활용하세요.',
  },
  {
    title: '권한과 소유자 이해하기 (chmod · chown · sudo)',
    desc: '리눅스 파일 권한은 읽기(r=4)·쓰기(w=2)·실행(x=1) 조합입니다. 스크립트를 실행 가능하게 만들 때는 chmod +x script.sh, 관리자 권한 실행은 sudo를 씁니다.',
  },
  {
    title: '터미널 히스토리 역검색 (Ctrl + R)',
    desc: '예전에 쳤던 긴 명령어를 위 방향키로 수십 번 찾지 말고, Ctrl + R을 누른 뒤 키워드 몇 글자만 입력하면 가장 최근 일치 명령어를 바로 불러옵니다.',
  },
  {
    title: '배포판별 패키지 관리 (apt · dnf · pacman)',
    desc: 'Ubuntu/Debian 계열은 sudo apt update && sudo apt install, RedHat/Fedora 계열은 dnf를 통해 검증된 저장소에서 소프트웨어를 안전하게 설치·업데이트합니다.',
  },
];

const ADVANCED_TOOLS = [
  {
    badge: '유닉스 철학의 꽃',
    name: '파이프(|) & 텍스트 스트림 조합 (grep · awk · fzf)',
    detail:
      '작고 명확한 명령어 여러 개를 파이프(|)로 연결해 강력한 자동화를 만듭니다. 예를 들어 "cat access.log | grep 500 | wc -l" 한 줄로 서버 500 에러 건수를 즉시 세고, 모던 도구인 ripgrep(rg)과 fzf를 쓰면 수만 줄 코드·로그를 0.1초 만에 대화형으로 필터링합니다.',
  },
  {
    badge: '원격 서버 & 세션 유지',
    name: 'SSH 키 인증(~/.ssh/config) & tmux 화면 분할',
    detail:
      '매번 비밀번호와 IP를 치는 대신 공개키 등록(ssh-copy-id)과 ~/.ssh/config 별칭 설정으로 "ssh prod" 한 줄에 접속합니다. 서버 안에서 tmux를 켜두면 네트워크가 끊겨도 작업 세션이 살아남고, 한 화면을 여러 창으로 쪼개 로그 모니터링과 작업을 동시에 할 수 있습니다.',
  },
  {
    badge: '백그라운드 & 스케줄링',
    name: 'systemd 서비스 관리 & cron 정기 자동화',
    detail:
      '실행 중인 백그라운드 데몬 상태 확인과 재시작은 systemctl status/restart와 journalctl -f로 통합 관리하며, 매일 새벽 백업이나 정리 스크립트는 crontab(또는 systemd timer)에 등록해 무인으로 자동 실행합니다.',
  },
];

export const LinuxMasterGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="Linux" title="Linux 탄생 철학·필수 명령어·고급 생산성" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              LINUX MASTER GUIDE • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Linux 완벽 정리: 탄생 철학부터 필수 명령어·고급 생산성까지
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              클라우드 서버, 안드로이드 스마트폰, 슈퍼컴퓨터, 그리고 도커 컨테이너까지 현대 IT 인프라의 심장을 움직이는 운영체제 Linux. 1991년 대학생의 취미 프로젝트에서 시작된 기원과 철학부터 실무 명령어, 고급 터미널 생산성 기술까지 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 기원과 특징 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 기원과 특징: 1991년 토르발스의 커널과 GNU 오픈소스 정신
          </h2>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <p>
              <strong>기원:</strong> 1991년 핀란드 헬싱키 대학의 학생 <strong>리누스 토르발스(Linus Torvalds)</strong>가 유닉스 호환 운영체제 커널을 직접 만들어 인터넷에 소스코드를 공개한 것이 시작입니다. 이 커널이 리처드 스톨만의 <strong>GNU 프로젝트</strong>(컴파일러·쉘·기본 유틸리티)와 결합하면서 완전한 무료 오픈소스 운영체제(GNU/Linux)가 되었고, 오늘날 <strong>Ubuntu, Debian, Fedora, Arch</strong> 같은 다양한 배포판으로 발전했습니다.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="rounded-xl bg-white dark:bg-slate-900 p-3.5 border border-slate-200 dark:border-slate-700">
                <div className="font-bold text-slate-900 dark:text-white">모든 것은 파일이다</div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">일반 문서뿐 아니라 하드디스크, 키보드, 프로세스 정보(/proc)까지 파일처럼 다룹니다.</p>
              </div>
              <div className="rounded-xl bg-white dark:bg-slate-900 p-3.5 border border-slate-200 dark:border-slate-700">
                <div className="font-bold text-slate-900 dark:text-white">단일 루트(/) 트리</div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">C:\, D:\ 구분 없이 최상위 루트(/) 아래에 모든 디스크와 장치가 마운트됩니다.</p>
              </div>
              <div className="rounded-xl bg-white dark:bg-slate-900 p-3.5 border border-slate-200 dark:border-slate-700">
                <div className="font-bold text-slate-900 dark:text-white">다중 사용자 &amp; 경량성</div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">GUI 없이 CLI만으로도 가볍고 안정적으로 돌아가 서버·클라우드 표준이 되었습니다.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. 단계별 사용 꿀팁 */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 입문자가 반드시 익혀야 할 Linux 기본기 4가지
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BEGINNER_TIPS.map((tip) => (
              <div
                key={tip.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 space-y-2"
              >
                <h3 className="text-sm sm:text-base font-bold text-emerald-700 dark:text-emerald-400">{tip.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. 생산성 고급 기술 */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            3. 실무·개발 생산성을 극대화하는 고급 기술 3선
          </h2>
          <div className="space-y-3.5">
            {ADVANCED_TOOLS.map((tool) => (
              <div
                key={tool.name}
                className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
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
      <ToolGuideArticle toolId="linux-master-guide" />
    </div>
  );
};
