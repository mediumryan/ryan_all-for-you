import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

export const MacHomebrewShellGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="Mac" title="macOS 개발 환경 세팅 실전 가이드: Homebrew·Zsh·PATH·dotfile 구조 이해" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              MACOS DEV ENVIRONMENT GUIDE • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              macOS 개발 환경 세팅 실전 가이드: Homebrew·Zsh·PATH·dotfile 구조 이해
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-7">
              새 맥북을 받거나 동료의 터미널을 보면 <code>node: command not found</code>라거나, 설치한 것은 분명한데 <code>which node</code>가 엉뚱한 경로를 가리키는 일이 흔합니다. 대부분은 macOS의 Zsh가 어떤 파일을 어떤 순서로 읽는지, 그리고 Apple Silicon과 Intel의 Homebrew 설치 위치가 어떻게 다른지를 모르기 때문에 생깁니다. 이 글에서는 <code>/opt/homebrew</code>와 <code>/usr/local</code>의 차이에서 출발해 <code>Brewfile</code>로 환경을 재현하는 방법, 셸 시작 파일의 로딩 순서와 <code>PATH</code> 디버깅, dotfile 버전 관리, <code>mise</code>·<code>nvm</code> 같은 런타임 버전 관리까지 팀에서 바로 쓰는 순서로 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. Apple Silicon vs Intel Homebrew 경로 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. /opt/homebrew와 /usr/local: 왜 칩에 따라 경로가 갈리나
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            Homebrew는 패키지를 설치할 때 <strong>prefix</strong>라는 기준 디렉터리 아래에 파일을 놓습니다. Intel 맥에서는 오래전부터 <code>/usr/local</code>을 썼지만, Apple Silicon(M1 이후)에서는 시스템 영역 보호와 보안 정책 때문에 <code>/usr/local</code>을 기본 prefix로 쓸 수 없어 <code>/opt/homebrew</code>를 새로 지정했습니다. 그래서 실무 문서나 블로그에 적힌 <code>/usr/local/bin/node</code> 같은 경로를 그대로 따라 하면 Apple Silicon에서는 파일이 없어 실패합니다. 내 환경의 실제 위치는 추측하지 말고 <code>brew --prefix</code>로 확인하는 습관이 먼저입니다. 공식 설치 스크립트도 이 값을 기준으로 <code>brew shellenv</code>를 셸 설정에 추가하라고 안내합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            이 차이 때문에 생기는 대표적인 사고가 &ldquo;터미널 두 개에서 다른 버전이 나오는&rdquo; 현상입니다. 예를 들어 Rosetta로 실행한 터미널(<code>arch</code>가 <code>i386</code>으로 나옴)은 Intel용 Homebrew인 <code>/usr/local</code>을, 네이티브 터미널(<code>arm64</code>)은 <code>/opt/homebrew</code>를 봅니다. Node나 Python을 설치할 때도 네이티브 ARM 빌드와 x86 빌드가 섞이면 네이티브 모듈이 깨지는 일이 생기므로, <code>arch</code>와 <code>brew --prefix</code>를 함께 찍어 두면 원인을 빨리 찾을 수 있습니다. 두 prefix를 한 <code>PATH</code>에 섞어 두면 같은 이름의 바이너리가 중복되는데, 이때는 예전에 설치한 <code>/usr/local/bin</code> 쪽이 앞에 있으면 구버전이 계속 잡힙니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            <code>brew shellenv</code>가 하는 일은 세 가지 환경 변수를 잡아 주는 것입니다. <code>HOMEBREW_PREFIX</code>로 설치 위치를 알려 주고, <code>/opt/homebrew/bin</code>과 <code>/opt/homebrew/sbin</code>을 <code>PATH</code> 맨 앞에 붙이며, <code>MANPATH</code>와 <code>INFOPATH</code>도 함께 맞춥니다. 다만 이 줄을 <code>.zshrc</code>와 <code>.zprofile</code> 양쪽에 붙여 넣으면 셸을 열 때마다 <code>PATH</code>가 두 번씩 늘어나므로 한 곳에만 두세요. 설치 안내에 나오는 <code>eval &quot;$(/opt/homebrew/bin/brew shellenv)&quot;</code> 한 줄이면 충분합니다.
          </p>
        </section>

        {/* 2. Brewfile */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. Brewfile: 내 맥의 패키지 목록을 코드로 남겨 재현하기
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            <code>brew install</code>을 하나씩 기억해서 다시 치는 대신, 지금 설치된 패키지를 목록 파일로 뽑아 둘 수 있습니다. <code>brew bundle dump --file=~/Brewfile --force</code>를 실행하면 설치된 formulae와 casks, tap이 <code>brew &quot;git&quot;</code>, <code>cask &quot;visual-studio-code&quot;</code> 같은 선언으로 저장됩니다. 새 맥에서는 이 파일을 홈 디렉터리에 두고 <code>brew bundle install --file=~/Brewfile</code>을 실행하면 목록 전체가 설치됩니다. 이 파일을 dotfile 저장소에 함께 커밋해 두면 회사 지급 맥이 바뀌어도, 동료가 신규 입사해도 같은 도구 구성을 몇 분 안에 맞출 수 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            운용에서 알아 두면 좋은 옵션이 몇 가지 있습니다. <code>--no-upgrade</code>는 이미 설치된 패키지는 건드리지 않아 재현 중 버전이 멋대로 올라가는 것을 막고, <code>brew bundle cleanup --force</code>는 Brewfile에 없는 패키지를 지워 &ldquo;파일이 실제 환경의 기준&rdquo;이 되게 합니다. Mac App Store 앱은 <code>mas</code> 항목으로 관리할 수 있지만 App Store 로그인이 필요해 자동화가 매끄럽지 않으므로, 초기에는 CLI 도구와 cask 위주로만 담고 앱은 따로 적어 두는 편이 현실적입니다. <code>brew leaves</code>를 실행하면 다른 패키지의 의존성으로 끌려온 것이 아닌, 내가 직접 설치한 패키지만 보여 주므로 Brewfile을 정리할 때 참고하기 좋습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            주의할 점은 Brewfile을 실행 시점에 맞춰 갱신하는 것입니다. <code>brew bundle dump --force</code>는 기존 파일을 통째로 덮어쓰므로, 새로 설치한 CLI가 목록에 들어가게 하려면 도구를 설치한 뒤 다시 dump하고 커밋하는 습관을 들이면 됩니다. 반대로 회사 공용 Brewfile에 개인 취미용 앱을 넣으면 다른 사람 설치도 무거워지므로, 팀 공통 목록과 개인 목록을 <code>Brewfile</code>·<code>Brewfile.local</code>로 나눠 두는 Team-friendly한 구성도 좋습니다.
          </p>
        </section>

        {/* 3. zsh 로딩 순서와 PATH 디버깅 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. .zshenv → .zprofile → .zshrc: 로딩 순서를 알면 PATH가 보인다
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            Zsh는 셸을 시작할 때 정해진 순서대로 설정 파일을 읽습니다. <strong><code>~/.zshenv</code></strong>는 모든 종류의 셸(로그인·비로그인, 대화형·비대화형)에서 가장 먼저 읽히고, <strong><code>~/.zprofile</code></strong>는 로그인 셸에서, <strong><code>~/.zshrc</code></strong>는 대화형 셸에서, <strong><code>~/.zlogin</code></strong>은 로그인 셸의 마지막에 읽힙니다. 터미널 앱에서 새 창을 열면 보통 &ldquo;로그인 + 대화형&rdquo; 셸이라 <code>.zshenv</code> → <code>.zprofile</code> → <code>.zshrc</code> 순으로 모두 실행되고, VS Code의 내장 터미널이나 스크립트가 부르는 비대화형 셸은 <code>.zshenv</code>만 읽는 경우가 있습니다. 그래서 <strong>모든 프로세스에 반드시 필요한 환경 변수는 <code>.zshenv</code>에, 프롬프트 테마·플러그인·별칭처럼 대화형에서만 필요한 것은 <code>.zshrc</code>에</strong> 두는 것이 원칙입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            <code>PATH</code> 문제를 디버깅할 때는 <code>echo $PATH</code>를 <code>:</code> 기준으로 줄바꿈해 보고, 명령 이름 앞에 <code>which -a</code>나 <code>type -a</code>를 붙여 보면 됩니다. 예를 들어 <code>which -a node</code>가 <code>/usr/local/bin/node</code>와 <code>/opt/homebrew/bin/node</code>를 둘 다 보여 준다면, 앞에 나온 쪽이 실행됩니다. <code>type -a</code>는 별칭이나 셸 함수까지 함께 보여 주기 때문에 &ldquo;분명히 바이너리를 바꿨는데 예전 명령이 나온다&rdquo;는 경우의 범인(별칭, 함수, <code>hash</code> 캐시)을 찾기 좋습니다. <code>PATH</code>는 <code>$PATH:/새/경로</code>처럼 뒤에 붙이면 기존 경로에 밀려 적용되지 않으므로, 우선순위를 높이려면 <code>/새/경로:$PATH</code>처럼 앞에 붙여야 합니다. Zsh에서는 <code>typeset -U path</code>로 중복 항목을 자동으로 제거할 수도 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            원인을 찾기 어려울 때는 <code>zsh -xv</code>로 셸을 띄우거나 <code>source ~/.zshrc</code>를 한 줄씩 실행해 어떤 설정 줄이 <code>PATH</code>를 바꾸는지 확인합니다. 그리고 <code>.zshrc</code>를 수정한 뒤에는 새 터미널을 열어 확인하는 습관이 중요합니다. 기존 터미널은 이미 읽어 들인 환경을 그대로 들고 있어서, 파일을 고쳐도 <code>source</code>하기 전까지 반영되지 않기 때문입니다.
          </p>
        </section>

        {/* 4. dotfile 관리 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            4. dotfile은 복사가 아니라 심볼릭 링크로: 버전 관리 전략
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            <code>.zshrc</code>, <code>.gitconfig</code>, <code>Brewfile</code> 같은 설정 파일을 Git 저장소에 넣어 관리하는 것을 <strong>dotfiles</strong>라고 합니다. 가장 단순한 방법은 저장소를 <code>~/dotfiles</code>에 두고 <code>ln -s ~/dotfiles/.zshrc ~/.zshrc</code>처럼 홈 디렉터리에서 <strong>심볼릭 링크</strong>로 연결하는 것입니다. 파일을 복사해 두면 저장소를 고쳐도 실제 설정이 따라오지 않아 금방 어긋나지만, 링크로 연결하면 저장소가 곧 원본이 됩니다. 파일이 여러 개라면 <code>stow -t ~ dotfiles</code>처럼 GNU Stow로 디렉터리 구조째 링크를 걸거나, 간단한 설치 스크립트(<code>install.sh</code>)로 링크 생성과 <code>brew bundle install</code>을 한 번에 처리하는 방식이 널리 쓰입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            &ldquo;bare repository&rdquo; 방식도 있습니다. <code>git init --bare ~/.dotfiles</code>로 홈 디렉터리 자체를 저장소로 삼아 <code>alias dot=&quot;git --git-dir=$HOME/.dotfiles --work-tree=$HOME&quot;</code>처럼 명령을 만들면 파일을 옮기지 않고도 버전 관리가 됩니다. 다만 잘못된 <code>git add .</code>로 홈 디렉터리 전체가 올라가는 사고가 나기 쉬워, 어떤 파일을 추적할지 <code>.gitignore</code>를 먼저 정해 두어야 합니다. 어느 방식이든 저장소는 공개될 수 있으므로 <strong>토큰·SSH 개인키·회사 내부 주소·API 키는 절대 커밋하지 말고</strong>, <code>~/.zshrc.local</code>이나 <code>.env</code>처럼 별도 파일에 두고 저장소에서 제외한 뒤 <code>~/.zshrc</code>에서 조건부로 불러오세요. <code>~/.ssh/config</code>도 호스트 별칭과 사용자 정도만 두고, 실제 키 경로나 프록시 비밀번호는 분리하는 편이 안전합니다.
          </p>
        </section>

        {/* 5. 런타임 버전 관리 */}
        <section className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5 sm:p-6 dark:border-indigo-900/50 dark:bg-indigo-950/20 space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            5. nvm·mise·asdf: 프로젝트마다 Node 버전이 다를 때
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            실무에서는 프로젝트마다 요구하는 Node·Python·Java 버전이 다릅니다. <code>nvm</code>은 Node 전용으로 가장 많이 쓰이고, <code>nvm use</code>로 프로젝트의 <code>.nvmrc</code>에 적힌 버전을 고릅니다. 반면 <strong><code>mise</code></strong>(구 rtx)나 <strong><code>asdf</code></strong>는 Node뿐 아니라 Python·Ruby·Go 등 여러 런타임을 하나의 도구로 관리하며, 프로젝트 폴더에 <code>.tool-versions</code> 또는 <code>.mise.toml</code>을 두면 그 디렉터리에 들어갈 때 지정 버전이 자동으로 활성화됩니다. 팀에서 Node 하나만 쓰면 nvm이 간단하고, 여러 언어를 함께 쓰는 저장소라면 mise나 asdf가 설정 중복을 줄여 줍니다. 이들은 보통 <code>~/.local/share/mise/shims</code> 같은 <strong>shim 디렉터리</strong>를 <code>PATH</code>에 넣어 동작하므로, 셸 설정에 추가한 뒤 새 터미널에서 <code>which node</code>가 shim 경로를 가리키는지 확인해야 합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            버전을 바꿀 때는 Homebrew의 <code>node</code>와 버전 관리 도구가 설치한 <code>node</code>가 같은 <code>PATH</code>에서 경쟁하지 않도록 하나만 <code>PATH</code> 앞쪽에 두는 것이 핵심입니다. 그리고 npm·pnpm·yarn의 버전은 <strong><code>corepack</code></strong>으로 프로젝트의 <code>packageManager</code> 필드에 맞춰 고정하는 것이 최근 표준에 가깝습니다. 마지막으로 새 맥 세팅 순서는 ① Xcode Command Line Tools 설치, ② Homebrew 설치와 <code>brew shellenv</code> 한 줄 추가, ③ Brewfile 복원과 <code>brew bundle install</code>, ④ dotfile 심볼릭 링크, ⑤ <code>mise</code>·<code>nvm</code> 설치와 프로젝트 버전 확인 순으로 잡으면 중간에 경로가 꼬이는 일을 줄일 수 있습니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="mac-homebrew-shell-guide" />
    </div>
  );
};
