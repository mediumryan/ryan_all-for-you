import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const SECURITY_HABITS = [
  {
    title: '1. 사이트마다 비밀번호는 무조건 다르게',
    desc: '보안이 약한 쇼핑몰 한 곳이 해킹당하면 유출된 아이디·비밀번호 조합을 네이버·구글·금융 사이트에 그대로 대입하는 "크리덴셜 스터핑" 공격을 당합니다. 최소한 이메일·금융·포털 계정은 완전히 다른 비밀번호를 쓰세요.',
  },
  {
    title: '2. 문자(SMS) 인증보다 OTP 앱 · 패스키(Passkey) 사용',
    desc: '스미싱에 걸리면 문자 메시지가 가로채기 당할 수 있습니다. Google Authenticator 같은 OTP 앱이나 스마트폰 지문·얼굴 인식으로 로그인하는 "패스키(Passkey)"를 켜두면 비밀번호가 유출돼도 로그인이 차단됩니다.',
  },
  {
    title: '3. 외우기 힘들다면 비밀번호 관리자 활용',
    desc: '수십 개의 복잡한 비밀번호를 머리로 외울 필요는 없습니다. Apple 암호(키체인), Google 비밀번호 관리자, Bitwarden 같은 신뢰할 수 있는 관리 도구를 활용하면 사이트마다 16자리 랜덤 비밀번호를 쉽게 쓸 수 있습니다.',
  },
];

export const Password2faGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="디지털 상식" title="비밀번호 & 2단계 인증(OTP·패스키)" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              ACCOUNT SECURITY &amp; PASSKEY • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              계정 해킹 막는 비밀번호 &amp; 2단계 인증(OTP·패스키)
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              “내 계정은 별거 없어서 괜찮겠지”라고 생각하기 쉽지만, 포털이나 메신저 계정이 털리면 지인 사칭 사기와 소액결제 피해로 이어집니다. 최소한의 노력으로 계정 해킹을 99% 막는 실전 보안 습관을 정리했습니다.
            </p>
          </header>
        </div>

        <section className="space-y-4">
          {SECURITY_HABITS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-2"
            >
              <h2 className="text-base font-bold text-slate-900 dark:text-white">{item.title}</h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/20 space-y-2">
          <h2 className="text-sm font-bold text-indigo-900 dark:text-indigo-200">
            ✅ 지금 바로 점검해 볼 3가지 설정
          </h2>
          <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <li>네이버·카카오·구글 계정 설정에서 <strong>“2단계 인증”</strong> 및 <strong>“타 지역/해외 로그인 차단”</strong> 활성화하기</li>
            <li>로그인 알림 내역에서 내가 모르는 기기나 브라우저가 있다면 즉시 <strong>“모든 기기에서 로그아웃”</strong> 누르기</li>
            <li>더 이상 쓰지 않는 옛날 쇼핑몰·커뮤니티 계정은 회원 탈퇴로 개인정보 노출 면적 줄이기</li>
          </ul>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="password-2fa-guide" />
    </div>
  );
};
