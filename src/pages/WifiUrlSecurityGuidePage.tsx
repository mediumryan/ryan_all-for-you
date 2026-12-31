import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

export const WifiUrlSecurityGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="디지털 상식" title="공용 와이파이 & 가짜 피싱 사이트 구별하기" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              NETWORK &amp; URL SAFETY • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              공용 와이파이 &amp; 가짜 피싱 사이트(URL) 구별하기
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              카페나 공항, 지하철에서 무료 와이파이를 잡는 일은 너무나 자연스러운 일상입니다. 하지만 무심코 연결한 개방형 와이파이가 사실은 해커가 파놓은 함정일 수 있고, 주소창에 자물쇠 아이콘이 떠 있다고 해서 안심했다가 가짜 피싱 사이트에 계정을 넘기는 사례도 적지 않습니다. 일상에서 꼭 알아둬야 할 네트워크 보안과 진짜 URL 구별 요령을 짚어드립니다.
            </p>
          </header>
        </div>

        {/* 섹션 1: 공용 와이파이의 위험성 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 카페·공항 무료 와이파이, 무엇이 위험할까?
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            공용 와이파이가 위험한 가장 큰 이유는 ‘누구나 같은 네트워크 안에 들어올 수 있다’는 점입니다. 비밀번호가 아예 걸려 있지 않은 개방형 와이파이나, 카페 벽면에 누구나 볼 수 있게 적힌 공용 비밀번호로 접속하면, 같은 공간에 있는 악의적인 사용자가 네트워크 트래픽을 엿보는 ‘중간자 공격(MITM)’을 시도할 수 있습니다. 심지어 해커가 노트북이나 휴대용 공유기를 이용해 <code>Starbucks_Free_5G</code>처럼 매장 이름과 똑같은 가짜 와이파이 신호를 강하게 쏘아 접속을 유도하는 ‘이블 트윈(Evil Twin)’ 수법도 실제로 존재합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            그렇다고 카페에서 인터넷을 아예 쓰지 말아야 하는 것은 아닙니다. 유튜브를 보거나 가벼운 뉴스를 검색하는 정도는 큰 문제가 되지 않습니다. 다만 <strong>은행 이체, 카드 결제, 회사 사내망 접속, 주요 포털 로그인</strong>처럼 민감한 정보를 입력해야 할 때는 번거롭더라도 와이파이를 잠시 끄고 내 스마트폰의 <strong>LTE·5G 모바일 데이터</strong>나 개인 핫스팟으로 전환해 처리하는 것이 훨씬 안전합니다. 또한 노트북과 스마트폰 설정에서 “개방형 네트워크 자동 연결” 옵션은 반드시 꺼두어, 길가를 지나다니다가 정체불명의 와이파이에 저절로 붙는 일을 막아야 합니다.
          </p>
        </section>

        {/* 섹션 2: 자물쇠 아이콘의 오해 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. “주소창에 https 자물쇠가 있으니 안전하겠지?” 가장 흔한 착각
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            인터넷 브라우저 주소창 왼쪽에 자물쇠 아이콘이 있고 주소가 <code>https://</code>로 시작하면 “이 사이트는 공식 인증을 받은 안전한 사이트구나”라고 믿는 분들이 많습니다. 하지만 이는 보안 상식 중 가장 위험한 오해입니다. <code>https</code>와 자물쇠 표시는 내 스마트폰과 해당 웹사이트 서버 사이에 오가는 데이터가 암호화되어 전송된다는 뜻일 뿐, 그 사이트를 운영하는 주체가 진짜 은행이나 공식 기업인지 보증해 주지는 않습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            과거와 달리 요즘은 누구나 몇 분 만에 무료로 SSL 보안 인증서를 발급받을 수 있습니다. 이 때문에 피싱 범죄자들도 가짜 네이버·가짜 국세청 사이트를 만들 때 버젓이 <code>https://</code> 자물쇠를 달아둡니다. 결국 사기꾼과 내 PC 사이의 통신만 암호화될 뿐, 내 아이디와 비밀번호가 사기꾼 서버로 안전하게(?) 넘어가는 셈입니다.
          </p>
        </section>

        {/* 섹션 3: 진짜 도메인 읽는 법 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 가짜 피싱 사이트(URL) 3초 만에 구별하는 법
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            가짜 사이트를 걸러내려면 자물쇠가 아니라 <strong>‘주 도메인(Root Domain)’</strong>을 읽을 줄 알아야 합니다. 인터넷 주소에서 진짜 주인을 나타내는 핵심 부분은 <code>https://</code> 뒤에서부터 <strong>첫 번째 슬래시(/) 바로 앞까지 중 맨 마지막 두 단어</strong>입니다. 예를 들어 <code>nid.naver.com/login</code>이라는 주소가 있다면 첫 번째 슬래시 앞의 끝 두 단어인 <code>naver.com</code>이 진짜 주인입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            피싱범들은 이 구조를 악용해 앞쪽에 유명 브랜드 이름을 붙여 사용자를 속입니다. 가령 <code>naver.com.login-verify-check.xyz/auth</code> 같은 주소를 보내면, 앞부분의 <code>naver.com</code>만 보고 진짜 사이트로 착각하기 쉽습니다. 하지만 첫 번째 슬래시(/) 바로 앞의 끝부분을 보면 <code>login-verify-check.xyz</code>라는 전혀 엉뚱한 도메인이 진짜 주인임을 알 수 있습니다. 또한 소문자 엘(<code>l</code>) 대신 숫자 <code>1</code>이나 대문자 아이(<code>I</code>)를 섞어 <code>naverl.com</code>, <code>kaka0.com</code>처럼 시각적으로 헷갈리게 만드는 ‘타이포스쿼팅’ 수법도 흔하므로, 문자나 이메일로 받은 로그인 링크는 가급적 누르지 말고 직접 검색하거나 즐겨찾기(북마크)해 둔 주소로 접속하는 것이 가장 확실합니다.
          </p>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 dark:border-amber-900/50 dark:bg-amber-950/20 space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-amber-900 dark:text-amber-200">
              🔍 한눈에 보는 가짜 URL 판별 예시
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              • <strong>진짜:</strong> <code>https://mail.naver.com/read</code> → 첫 슬래시 앞 끝부분이 <code>naver.com</code> (안전)<br />
              • <strong>가짜:</strong> <code>https://naver.com-security.top/login</code> → 진짜 주 도메인은 <code>com-security.top</code> (피싱 사이트!)
            </p>
          </div>
        </section>

        {/* 섹션 4: 마무리 */}
        <section className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            💡 오늘부터 실천할 2가지 안전 습관
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-7">
            첫째, 외부에서 금융·업무 로그인을 해야 할 땐 무조건 와이파이를 끄고 모바일 데이터를 쓰세요. 둘째, 문자나 메일로 “계정이 정지되었습니다”, “미확인 결제가 있습니다”라는 링크가 오면 그 링크를 누르지 말고, 평소 쓰던 공식 앱을 직접 열어 알림을 확인하세요. 이 두 가지만 지켜도 네트워크와 피싱 사고의 대부분을 피할 수 있습니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="wifi-url-security-guide" />
    </div>
  );
};
