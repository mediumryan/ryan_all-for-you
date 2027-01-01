import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

export const LinuxPermissionsSshGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="Linux" title="Linux 파일 권한(chmod·chown)과 SSH 키 접속" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              LINUX PERMISSIONS &amp; SSH GUIDE • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Linux 파일 권한(chmod·chown)과 SSH 키 접속 안전하게 다루기
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-7">
              Linux 서버를 처음 만지면 누구나 한 번은 &ldquo;Permission denied&rdquo;라는 문장 앞에서 막히고, 급한 마음에 검색해서 나온 <code>chmod 777</code>을 입력해 문제를 덮어 버립니다. 그리고 원격 서버에 접속할 때는 매번 비밀번호를 치다가, 보안을 위해 SSH 키를 설정하라는 말에 <code>sshd_config</code>를 열었다가 그대로 서버에 다시 들어가지 못하는 일도 흔합니다. 이 글에서는 파일 권한이 어떤 숫자로 표현되는지 원리부터 <code>chmod</code>·<code>chown</code>의 실전 사용법, SSH 키 쌍을 안전하게 배치하고 비밀번호 로그인을 끄는 순서까지, 실제로 잠기지 않는 방법을 중심으로 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. rwx와 8진수 원리 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. rwx와 8진수: 755·644·600은 어디서 나오는 숫자인가
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            Linux는 모든 파일과 디렉터리에 <strong>소유자(user)</strong>, <strong>그룹(group)</strong>, <strong>그 밖의 사용자(other)</strong> 세 주체별로 권한을 부여합니다. 그리고 각 주체에 줄 수 있는 권한은 <strong>읽기(<code>r</code>), 쓰기(<code>w</code>), 실행(<code>x</code>)</strong> 세 가지뿐입니다. 이 세 가지를 <code>ls -l</code>로 보면 <code>-rwxr-xr-x</code>처럼 문자 9개로 나열되는데, 앞의 세 글자가 소유자, 중간 세 글자가 그룹, 마지막 세 글자가 기타 사용자입니다. 여기에 <code>r=4, w=2, x=1</code>이라는 값을 부여하고 세 자리를 더하면 각 주체의 권한이 하나의 숫자(0~7)로 바뀝니다. 그래서 <code>rwx</code>는 4+2+1=7, <code>r-x</code>는 4+0+1=5가 되어 <code>-rwxr-xr-x</code>는 <strong>755</strong>가 됩니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            이 규칙만 알면 자주 보는 숫자들이 모두 해석됩니다. <strong>644</strong>는 <code>rw-r--r--</code>로 소유자만 수정하고 나머지는 읽기만 가능하며, 웹 서버가 읽는 이미지·HTML·설정 파일의 표준값입니다. <strong>755</strong>는 <code>rwxr-xr-x</code>로 소유자가 쓰고 실행하며 나머지는 읽고 실행만 합니다. 디렉터리와 실행 파일에 쓰입니다. <strong>600</strong>은 <code>rw-------</code>로 소유자만 읽고 쓸 수 있어 SSH 개인키나 비밀번호가 담긴 환경 파일에 씁니다. <strong>700</strong>은 <code>rwx------</code>로 소유자만 들어가고 볼 수 있어 <code>~/.ssh</code> 디렉터리에 사용합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            디렉터리의 권한은 파일과 의미가 조금 다르다는 점이 핵심입니다. 디렉터리에서 <code>r</code>은 안에 있는 파일 목록을 볼 수 있다는 뜻이고, <code>x</code>는 그 디렉터리 안으로 들어가거나 안의 파일에 접근할 수 있다는 뜻, <code>w</code>는 파일을 새로 만들거나 삭제할 수 있다는 뜻입니다. 그래서 파일 자체에 <code>600</code>을 줬는데 상위 디렉터리에 <code>x</code>가 없으면 여전히 열 수 없고, 반대로 디렉터리에 <code>w</code>가 있으면 그 안의 남의 파일도 지울 수 있습니다. 권한 오류가 나면 파일만 보지 말고 상위 디렉터리까지 <code>ls -ld</code>로 함께 확인해야 합니다.
          </p>
        </section>

        {/* 2. chmod chown 실전 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. chmod·chown 실전: 기호법과 소유자 바꾸기
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            <code>chmod</code>은 숫자로만 쓰는 것이 아닙니다. <strong>기호법</strong>을 쓰면 &ldquo;무엇을 어떻게 바꾸는지&rdquo;가 그대로 읽혀서 사고를 줄일 수 있습니다. 내가 만든 배포 스크립트에 실행 권한만 추가할 때는 <code>chmod +x deploy.sh</code>, 그룹에서 쓰기 권한을 빼고 싶을 때는 <code>chmod g-w shared.txt</code>, 기타 사용자의 접근을 모두 막을 때는 <code>chmod o-rwx secret.key</code>처럼 씁니다. <code>u</code>(소유자), <code>g</code>(그룹), <code>o</code>(기타), <code>a</code>(전체)에 <code>+</code>·<code>-</code>·<code>=</code>를 붙여 원하는 자리만 정확히 바꾸는 습관이 좋습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            <code>chown</code>은 파일의 소유자와 그룹을 바꾸는 명령입니다. <code>sudo chown ryan:developers app.log</code>는 소유자를 <code>ryan</code>, 그룹을 <code>developers</code>로 바꾸고, <code>sudo chown -R ryan:ryan ~/project</code>는 디렉터리와 그 안의 모든 항목을 한 번에 바꿉니다. 웹 서버를 운영하다 보면 Nginx나 Apache 같은 서비스가 읽어야 할 디렉터리의 소유자가 root로 되어 있어 업로드가 안 되는 경우가 있는데, 이때 <code>sudo chown -R ryan:www-data /var/www/app</code>처럼 소유자와 그룹을 맞추고 디렉터리 755, 파일 644로 정리하는 것이 정석입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            새로 만드는 파일의 기본 권한은 <code>umask</code>가 정합니다. 일반 사용자의 기본값 <code>022</code>는 전체 권한에서 그룹·기타의 쓰기(2)를 뺀 값이라 디렉터리는 755, 파일은 644로 만들어집니다. 다만 &ldquo;느리니까&rdquo; <code>sudo chmod -R 777</code>이나 <code>sudo chown -R</code>을 루트(/)나 시스템 디렉터리에 돌리는 것은 절대 피해야 합니다. 재귀 옵션 <code>-R</code>은 반드시 내가 소유한 특정 프로젝트 폴더처럼 범위가 분명한 곳에만 쓰고, 명령을 치기 전에 <code>ls -l</code>로 현재 상태를 한 번 확인하세요.
          </p>
        </section>

        {/* 3. chmod 777을 피해야 하는 이유 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. chmod 777이 위험한 이유와 더 나은 대안
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            <code>777</code>은 소유자·그룹·기타 모두에게 읽기·쓰기·실행 권한을 다 주는 값입니다. 문제는 &ldquo;누구나&rdquo;라는 범위가 생각보다 넓다는 데 있습니다. 서버에 웹사이트를 띄웠다면 그 서버 위에서 돌아가는 웹 프로세스, 서버에 접속할 수 있는 다른 계정, 그리고 웹을 통해 들어온 공격자까지 모두 이 범위에 들어갑니다. 업로드 디렉터리에 777이 걸려 있으면 공격자가 악성 스크립트를 올려 실행하거나 기존 파일을 바꿔치기할 수 있는 길이 열리고, 설정 파일이나 개인키에 777이 걸리면 다른 사용자가 그대로 읽어 갈 수 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            대안은 &ldquo;권한을 넓히는&rdquo; 대신 <strong>소유 관계를 맞추는 것</strong>입니다. 웹 서버가 쓸 디렉터리라면 <code>sudo chown -R ryan:www-data uploads</code>로 그룹을 웹 서버 그룹으로 바꾸고 <code>chmod 775</code>처럼 그룹에만 쓰기를 주면 됩니다. 같은 그룹의 여러 사용자가 파일을 공유해야 한다면 디렉터리에 setgid 비트(<code>chmod g+s</code>)를 걸어 새 파일이 자동으로 같은 그룹에 속하게 하거나, <code>setfacl -m u:www-data:rwx uploads</code>처럼 특정 사용자·그룹만 지정하는 <strong>ACL</strong>을 쓰는 편이 훨씬 안전합니다. 비밀 값이 담긴 환경 파일(<code>.env</code>)은 <code>600</code>, SSH 개인키는 <code>600</code>, <code>~/.ssh</code> 디렉터리는 <code>700</code>이 기본값이라고 기억해 두세요.
          </p>
        </section>

        {/* 4. SSH 키 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            4. SSH 키 쌍 만들기와 authorized_keys 배치: 무엇을 서버에 올리고 무엇을 남기나
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            SSH 키 인증은 <strong>공개키</strong>와 <strong>개인키</strong> 한 쌍으로 동작합니다. 내 PC에서 <code>ssh-keygen -t ed25519 -C &quot;ryan@laptop&quot;</code>를 실행하면 <code>~/.ssh</code> 아래에 <code>id_ed25519</code>(개인키)와 <code>id_ed25519.pub</code>(공개키)가 생깁니다. 이때 지정하는 <strong>passphrase</strong>는 키 파일 자체를 암호화해 주는 비밀번호이므로, 노트북을 잃어버려도 키를 그대로 쓸 수 없게 해 주는 안전장치입니다. 설정을 비워 둘 수도 있지만, 업무용 서버에 연결하는 키라면 설정해 두는 것을 권합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            서버 쪽에는 <strong>공개키(.pub)만</strong> 올립니다. 서버에 접속해 <code>mkdir -p ~/.ssh &amp;&amp; chmod 700 ~/.ssh</code>로 디렉터리를 만들고, <code>cat ~/.ssh/id_ed25519.pub</code> 내용을 <code>~/.ssh/authorized_keys</code> 파일 끝에 붙여 넣은 뒤 <code>chmod 600 ~/.ssh/authorized_keys</code>로 권한을 좁힙니다. 이 세 가지(<code>~/.ssh</code> 700, <code>authorized_keys</code> 600, 소유자 본인)가 하나라도 어긋나면 OpenSSH는 키가 맞아도 로그인을 거부하므로, &ldquo;키를 등록했는데 비밀번호를 물어볼 때&rdquo;는 거의 이 권한 문제입니다. <code>ssh-copy-id ryan@server</code> 명령을 쓰면 이 과정을 자동으로 해 줍니다. 개인키 <code>id_ed25519</code>는 절대 서버나 공유 폴더에 올리지 말고, 다른 사람에게도 보여 주지 마세요.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            키가 여러 개라면 <code>~/.ssh/config</code>에 <code>Host home-server</code> 같은 별칭을 적어 두고 <code>HostName</code>, <code>User</code>, <code>IdentityFile</code>을 지정해 <code>ssh home-server</code> 한 줄로 접속하는 것이 편합니다. 처음 접속할 때 보여 주는 호스트 지문(fingerprint)은 서버 관리자에게 확인한 값과 비교하고, 한 번 저장한 뒤에 지문이 바뀌었다는 경고가 나오면 무시하지 말고 원인을 확인해야 합니다.
          </p>
        </section>

        {/* 5. sshd_config */}
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 sm:p-6 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            5. sshd_config에서 비밀번호 로그인 끄기: 잠기지 않는 순서
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            키 접속이 성공했다면 이제 서버 설정(<code>/etc/ssh/sshd_config</code>, 최근 배포판은 <code>/etc/ssh/sshd_config.d/</code> 아래 파일)을 손댈 차례입니다. <code>PasswordAuthentication no</code>(비밀번호 로그인 금지), <code>PubkeyAuthentication yes</code>(키 로그인 허용), <code>PermitRootLogin no</code>(root 직접 로그인 금지) 세 줄을 확인하세요. 설정을 바꾸기 전에는 항상 <code>sudo cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak</code>처럼 백업을 남기고, <code>sudo sshd -t</code>로 문법 오류를 먼저 검사합니다. 적용은 <code>sudo systemctl reload ssh</code>(Debian·Ubuntu) 또는 <code>sudo systemctl reload sshd</code>(RHEL·Fedora)로 <code>restart</code>가 아닌 <code>reload</code>를 씁니다. 이미 열려 있는 세션은 끊지 않기 때문입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            가장 중요한 안전 수칙은 <strong>&ldquo;지금 접속한 세션을 끊고 새 창에서 키로 한 번 더 접속해 보기 전까지는 기존 세션을 닫지 않는다&rdquo;</strong>는 것입니다. 새 터미널에서 키로 접속이 되는지 확인한 뒤에 기존 세션을 닫으면, 설령 설정이 잘못되어도 원래 창에서 되돌릴 수 있습니다. 만약 잠기더라도 클라우드 콘솔의 VNC·시리얼 콘솔이나 호스팅 업체의 복구 모드로 들어가 백업 파일을 되돌리면 됩니다. 포트를 22가 아닌 다른 번호로 바꾸거나 방화벽(<code>sudo ufw allow OpenSSH</code>)을 쓰는 것은 스캔 요청을 줄여 줄 뿐, 비밀번호 로그인을 끄고 키를 쓰는 것만큼 확실한 보호는 아니라는 점도 기억해 두세요.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="linux-permissions-ssh-guide" />
    </div>
  );
};
