import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

export const WindowsTroubleshootingGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="Windows" title="Windows 느려짐·저장공간·오류 점검 가이드" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              WINDOWS TROUBLESHOOTING GUIDE • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Windows 느려짐·저장공간 부족·오류 해결을 위한 기본 점검 가이드
            </h1>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-7">
              몇 달 잘 쓰던 노트북이 갑자기 부쩍 느려지고, C드라이브 여유 공간은 어느새 붉은색으로 바뀌고, 부팅할 때마다 원인 모를 오류 창이 뜹니다. 이럴 때 당장 검색해서 나오는 &ldquo;PC 최적화 프로그램&rdquo;이나 레지스트리 청소 도구를 설치했다가는 오히려 광고가 늘고 시스템만 건드리기 쉽습니다. Windows에는 원인을 찾고 스스로 복구할 수 있는 기본 도구가 이미 들어 있습니다. 느려짐·저장공간·오류 세 가지 상황별로, 순서대로 따라 하면 되는 기본 점검 절차를 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 느려짐 원인 찾기 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 느려짐은 &lsquo;무엇이&rsquo; 느린지 먼저 본다: 작업 관리자와 시작 앱
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            PC가 느려졌을 때 가장 먼저 할 일은 무작정 재부팅하거나 정리 프로그램을 돌리는 것이 아니라, 지금 무엇이 컴퓨터를 힘들게 하는지 확인하는 것입니다. <code>Ctrl + Shift + Esc</code>로 <strong>작업 관리자</strong>를 열고 &lsquo;프로세스&rsquo; 탭에서 CPU, 메모리, 디스크, 네트워크 열을 각각 클릭해 내림차순으로 정렬해 보세요. 이상하게도 CPU는 한가한데 디스크 사용률만 100%에 가깝다면 저장장치 노후나 Windows 업데이트·백신 검사 같은 백그라운드 작업이 원인일 수 있고, 메모리가 90% 이상 차 있다면 탭을 너무 많이 열었거나 메모리 누수가 있는 프로그램이 범인입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            원인 프로그램이 보통 실행할 때마다 함께 시작되는 경우가 많으므로, 같은 창의 <strong>&lsquo;시작 앱&rsquo;(또는 시작 프로그램)</strong> 탭에서 &lsquo;시작 시 영향&rsquo;이 &lsquo;높음&rsquo;으로 표시된 항목을 점검합니다. 메신저나 백신처럼 꼭 필요한 것만 남기고, 정체를 모르는 업데이터·게임 런처·광고성 유틸리티는 사용 안 함으로 바꾸면 부팅 시간과 평소 반응 속도가 눈에 띄게 달라집니다. 여기서 함부로 삭제하지 말고 &lsquo;사용 안 함&rsquo;으로만 바꾸는 것이 안전하며, 나중에 필요하면 같은 화면에서 되돌릴 수 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            하드웨어 상태도 함께 봐야 합니다. 작업 관리자의 &lsquo;성능&rsquo; 탭에서 디스크 종류가 SSD인지 HDD인지, 디스크 응답 시간이 항상 높게 튀는지 확인하세요. 5년 이상 쓴 HDD나 여유 공간이 몇 GB 남지 않은 SSD는 아무리 정리해도 느립니다. SSD라면 전체 용량의 15~20% 정도는 항상 비워 두는 것이 쓰기 속도를 지키는 최소 조건입니다.
          </p>
        </section>

        {/* 2. 저장공간 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 저장공간 부족: 저장소 센스와 WinSxS까지 안전하게 비우기
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            C드라이브가 가득 찼다면 먼저 <strong>설정 &gt; 시스템 &gt; 저장소</strong>를 열어 어떤 항목이 공간을 차지하는지 확인합니다. Windows 10·11에는 <strong>저장소 센스(Storage Sense)</strong>라는 기본 기능이 있어서 임시 파일, 다운로드 폴더의 오래된 파일, 휴지통을 정해진 주기로 자동 정리하게 켜 둘 수 있습니다. &lsquo;임시 파일&rsquo; 항목을 누르면 Windows 업데이트 캐시, 배달 최적화 파일, 썸네일 캐시처럼 지워도 무방한 항목이 구분되어 나오므로 그대로 삭제하면 됩니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            공간을 크게 잡아먹는 숨은 원인도 있습니다. Windows를 업데이트하면 이전 버전 백업인 <strong>Windows.old</strong> 폴더가 몇십 GB씩 생기고, 앱을 지워도 남는 <strong>AppData 캐시</strong>, OneDrive의 오프라인 사본, 최대 절전 모드용 파일(<code>hiberfil.sys</code>)이 차례로 용량을 차지합니다. Windows.old는 디스크 정리(<code>cleanmgr</code>)를 관리자 권한으로 실행해 &lsquo;이전 Windows 설치&rsquo; 항목이나 &lsquo;시스템 파일 정리&rsquo; 항목을 선택해 지우는 것이 안전합니다. OneDrive 파일은 탐색기에서 우클릭 후 &lsquo;이 기기에 항상 유지&rsquo;를 해제해 <strong>온라인 전용</strong>으로 바꾸면 PC에서는 껍데기만 남아 저장공간을 크게 줄일 수 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            고급 사용자는 <strong>WinSxS</strong> 폴더를 정리할 수 있습니다. Windows 구성 요소 저장소인 WinSxS는 탐색기에서 보면 수십 GB로 보이지만 상당 부분은 다른 파일에 대한 하드 링크라 직접 지우면 시스템이 망가집니다. 대신 관리자 권한 PowerShell에서 <code>DISM /Online /Cleanup-Image /StartComponentCleanup</code>를 실행하면 이전 업데이트의 superseded 구성 요소만 안전하게 정리해 줍니다. 실행에 몇 분에서 길게는 수십 분이 걸리며, 중간에 창을 닫지 말고 기다리면 됩니다.
          </p>
        </section>

        {/* 3. 시스템 파일 복구 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 이상 동작·오류 창이 반복된다면: sfc와 DISM으로 시스템 파일 복구
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            갑자기 시작 메뉴가 열리지 않거나, 설정 창이 깨지거나, 특정 앱이 실행 직후 닫히는 경우에는 Windows 시스템 파일이 일부 손상되었을 가능성이 있습니다. 이때 정품으로 돌릴 수 있는 공식 도구가 <strong>시스템 파일 검사기</strong>입니다. 작업 표시줄 검색에서 &lsquo;명령 프롬프트&rsquo; 또는 &lsquo;PowerShell&rsquo;을 찾아 우클릭한 뒤 <strong>&lsquo;관리자 권한으로 실행&rsquo;</strong>을 선택하고(반드시 관리자 권한이어야 합니다), <code>sfc /scannow</code>를 입력하세요. 검사가 끝날 때까지 기다리면 손상된 파일을 자동으로 복구하거나, 복구할 수 없다고 알려 줍니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            sfc가 &ldquo;복구할 수 없습니다&rdquo;라고 보고하거나 시스템 자체가 불안정하다면, 시스템 이미지의 원본을 점검하는 <strong>DISM</strong>을 씁니다. 관리자 PowerShell에서 <code>DISM /Online /Cleanup-Image /RestoreHealth</code>를 실행하면 Windows Update 서버에서 깨진 구성 요소를 다시 받아 고쳐 줍니다. 시간이 조금 걸리므로 완료 후 PC를 한 번 재부팅하고, 다시 <code>sfc /scannow</code>를 한 번 더 돌려 정상 메시지가 나오는지 확인하는 것이 정석입니다. 이 두 명령은 인터넷 연결이 있어야 하며, 윈도우 자체 파일을 다루므로 정식 방법 외의 강제 삭제는 피해야 합니다.
          </p>
        </section>

        {/* 4. 원인 추적 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            4. 반복되는 블루스크린·재부팅은 &lsquo;기록&rsquo;을 읽어 원인을 찾는다
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            PC가 이유 없이 꺼지거나 파란 화면(블루스크린)이 뜬다면 추측 대신 기록을 보세요. <strong>제어판 &gt; 시스템 및 보안 &gt; 유지 관리 &gt; 안정성 보기</strong>(또는 시작 메뉴에서 &lsquo;안정성 모니터&rsquo; 검색)를 열면 날짜별로 빨간 X 표시와 함께 태그가 붙습니다. 여기서 문제가 발생한 시각과 &ldquo;Windows가 더 이상 제대로 작동하지 않아 다시 시작했습니다&rdquo; 같은 메시지, 오류 코드(&lsquo;중지 코드&rsquo;)를 확인할 수 있습니다. 같은 시각에 &lsquo;드라이버 설치&rsquo;나 &lsquo;Windows 업데이트&rsquo;가 있었다면 그것이 유력한 원인입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            더 자세한 원인은 <strong>이벤트 뷰어(<code>eventvwr.msc</code>)</strong>에서 확인합니다. &lsquo;Windows 로그 &gt; 시스템&rsquo;으로 들어가 수준이 &lsquo;오류&rsquo;인 항목을 시간순으로 살펴보세요. 특정 장치 이름이나 드라이버 파일이 반복해서 등장하면 그 장치를, 특정 날짜에 업데이트 이후부터 생겼다면 <strong>설정 &gt; Windows 업데이트 &gt; 업데이트 기록 &gt; 업데이트 제거</strong>로 해당 패치를 되돌려 볼 수 있습니다. 그래픽카드나 랜카드 문제라면 &lsquo;장치 관리자&rsquo;에서 드라이버를 이전 버전으로 롤백하거나 제조사 공식 드라이버로 다시 설치하는 것이 훨씬 확실합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            점검할 때 기억할 순서가 있습니다. &lsquo;무엇을 했을 때 그랬는지&rsquo;를 먼저 떠올려(업데이트 직후인지, 새 주변기기를 꽂은 뒤인지, 특정 게임 실행 중인지) 안정성 보기와 이벤트 뷰어로 확인하고, 그 다음에 시스템 복원이나 드라이버 재설치를 시도합니다. 원인을 모른 채 무작위로 설정을 바꾸면 나중에 문제가 다시 생겼을 때 비교할 기준조차 사라집니다.
          </p>
        </section>

        {/* 5. 포맷 전 체크리스트 */}
        <section className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5 sm:p-6 dark:border-blue-900/50 dark:bg-blue-950/20 space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-blue-900 dark:text-blue-200">
            5. 그래도 안 되면: 포맷 전 마지막 체크리스트
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            결국 초기화나 포맷을 택해야 한다면 순서를 지키세요. 먼저 <strong>백업</strong>입니다. 문서·사진은 OneDrive나 외장 SSD로 옮기고, 브라우저 즐겨찾기와 비밀번호가 동기화돼 있는지도 확인하세요. 데스크톱 폴더의 파일, 메신저·게임 세이브 데이터, 문서 편집기 설정처럼 &ldquo;당연히 남아 있을 것&rdquo;이라 생각한 폴더가 포맷 후 사라지기 가장 쉽습니다. 다음으로 <strong>BitLocker(장치 암호화) 복구 키</strong>와 <strong>Windows 제품 키</strong>를 확인해 적어 두세요.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            설치할 프로그램 목록은 <code>winget list</code>로 뽑아 두면 편합니다. 관리자 PowerShell에서 실행해 목록을 텍스트 파일로 저장해 두고, 초기화 후 필요한 것만 골라 설치하면 됩니다. 마지막으로 <strong>Windows 설치 USB</strong>를 미리 만들어 두세요. 인터넷이 연결되지 않았거나 설치 과정에서 문제가 생겼을 때 유일한 탈출구가 됩니다. 그리고 포맷 전에는 &lsquo;설정 &gt; 계정 &gt; 이메일 및 계정&rsquo;에서 Microsoft 계정이 꼬여 있지 않은지 확인해 두면 초기화 후 로그인이 막히는 일도 줄어듭니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="windows-troubleshooting-guide" />
    </div>
  );
};
