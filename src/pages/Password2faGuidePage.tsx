import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

export const Password2faGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="디지털 상식" title="비밀번호 & 2단계 인증(OTP·패스키)" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              ACCOUNT SECURITY &amp; PASSKEY • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              계정 해킹 막는 비밀번호 &amp; 2단계 인증(OTP·패스키)
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              “내 계정에는 돈도 없고 별거 없어서 해커가 노릴 리 없다”고 생각하기 쉽습니다. 하지만 해커들이 노리는 것은 단순한 예금 잔액만이 아닙니다. 포털이나 메신저 계정이 한 번 뚫리면 내 이름으로 지인들에게 사기 문자를 보내거나, 연결된 쇼핑몰에서 소액결제를 시도하고, 다른 금융 사이트의 비밀번호를 재설정하는 통로로 악용됩니다. 복잡한 보안 지식 없이도 계정 해킹을 99% 막아내는 현실적인 관리 원칙을 정리했습니다.
            </p>
          </header>
        </div>

        {/* 섹션 1: 크리덴셜 스터핑 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 왜 같은 비밀번호를 여러 곳에 쓰면 위험할까?
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            보안 사고에서 가장 흔하게 발생하는 공격 방식은 ‘크리덴셜 스터핑(Credential Stuffing)’입니다. 원리는 아주 단순합니다. 해커가 보안이 허술한 옛날 쇼핑몰이나 작은 커뮤니티 사이트를 해킹해 수십만 명의 아이디와 비밀번호 목록을 손에 넣은 뒤, 그 조합을 자동화 프로그램에 넣어 네이버·카카오·구글·주요 은행 사이트에 무작위로 대입해 보는 것입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            만약 내가 10년 전에 가입한 동호회 사이트와 지금 쓰는 네이버, 구글, 쿠팡의 비밀번호가 같다면, 내가 직접 보안 실수를 하지 않았더라도 그 옛날 사이트가 털리는 순간 내 모든 주력 계정이 동시에 열리게 됩니다. 흔히 “비밀번호 끝에 특수문자(!) 하나만 다르게 붙이면 괜찮겠지”라고 생각하지만, 최근 해킹 툴은 숫자 하나를 바꾸거나 특수문자를 추가하는 변형 패턴까지 자동으로 추측해 대입합니다. 따라서 최소한 <strong>이메일, 포털, 금융, SNS</strong>처럼 핵심이 되는 계정은 완전히 다른 구조의 비밀번호를 사용해야 안전합니다.
          </p>
        </section>

        {/* 섹션 2: 문자 인증 vs OTP vs 패스키 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 비밀번호가 뚫려도 막아주는 ‘2단계 인증’, 무엇이 다를까?
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            2단계 인증(2FA)은 아이디와 비밀번호를 맞혔더라도, 내 손에 있는 스마트폰이나 보안 키로 한 번 더 본인 확인을 거쳐야만 로그인을 허용하는 잠금장치입니다. 설령 비밀번호가 유출되더라도 해커가 내 스마트폰을 물리적으로 들고 있지 않는 한 로그인을 뚫을 수 없게 만듭니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            다만 2단계 인증이라고 해서 모두 같은 수준의 보안을 제공하는 것은 아닙니다. 가장 흔히 쓰는 <strong>문자(SMS) 인증</strong>은 편리하지만, 스미싱으로 악성 앱에 감염되거나 유심(USIM) 복제 공격을 당하면 인증번호 자체가 가로채기 당할 위험이 있습니다. 반면 <strong>Google Authenticator, Microsoft Authenticator 같은 OTP 앱</strong>은 통신망과 무관하게 내 기기 내부에서만 30초마다 바뀌는 일회용 숫자를 생성하므로 훨씬 안전합니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            최근 구글, 애플, 네이버, 카카오 등이 적극 도입하고 있는 <strong>패스키(Passkey)</strong>는 여기서 한 단계 더 나아간 방식입니다. 복잡한 비밀번호를 외우는 대신 내 스마트폰이나 노트북의 지문·얼굴 인식으로 암호화 키를 인증하기 때문에, 가짜 피싱 사이트에 속아 로그인 버튼을 누르더라도 도메인이 다르면 아예 작동하지 않아 피싱 자체를 원천 차단할 수 있습니다.
          </p>
        </section>

        {/* 섹션 3: 비밀번호 관리자 활용법 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 수십 개 비밀번호를 머리로 외우지 않는 법: 비밀번호 관리자
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            “사이트마다 다르게 쓰라는 건 알겠는데, 그럼 수십 개를 어떻게 다 외우나요?”라는 질문은 당연합니다. 사실 사람의 기억력으로는 보안성 높은 비밀번호를 여러 개 외우는 것이 불가능합니다. 이럴 때 가장 좋은 해결책이 ‘비밀번호 관리자(Password Manager)’입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            아이폰이나 맥을 쓰신다면 기본 탑재된 <strong>Apple 암호(키체인)</strong>, 안드로이드나 크롬 브라우저를 주로 쓰신다면 <strong>Google 비밀번호 관리자</strong>, 기기 종류와 상관없이 통합 관리하고 싶다면 <strong>Bitwarden</strong> 같은 검증된 도구를 활용해 보세요. 비밀번호 관리자를 쓰면 사이트에 가입할 때마다 <code>x9#Kp2!mQ7vL</code> 같은 16자리 무작위 비밀번호를 자동으로 생성해 저장해 주고, 다음 로그인 때는 지문이나 얼굴 인증 한 번으로 자동 입력해 줍니다. 심지어 가짜 피싱 사이트에 접속했을 때는 도메인 주소가 다르기 때문에 자동 완성이 뜨지 않아 사기 사이트를 구별하는 데도 큰 도움이 됩니다.
          </p>
        </section>

        {/* 섹션 4: 실전 점검 체크리스트 */}
        <section className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/20 space-y-2.5">
          <h2 className="text-base font-bold text-indigo-900 dark:text-indigo-200">
            ✅ 오늘 퇴근 전 5분 투자로 점검해 볼 3가지 설정
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-7">
            거창한 보안 프로그램을 깔 필요 없이 지금 쓰는 계정 설정만 손봐도 안전도가 크게 올라갑니다. 먼저 네이버·카카오·구글 보안 설정에 들어가 <strong>‘2단계 인증’</strong>과 <strong>‘해외·타 지역 로그인 차단’</strong>이 켜져 있는지 확인하세요. 다음으로 ‘로그인 기록’ 메뉴를 열어 내가 모르는 지역이나 낯선 기기가 접속해 있다면 즉시 <strong>‘모든 기기에서 로그아웃’</strong>을 누르고 비밀번호를 변경해야 합니다. 마지막으로 더 이상 쓰지 않는 옛날 쇼핑몰이나 커뮤니티 계정은 미루지 말고 회원 탈퇴를 진행해 개인정보가 유출될 통로 자체를 줄여두는 것이 좋습니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="password-2fa-guide" />
    </div>
  );
};
