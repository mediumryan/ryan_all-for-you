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
              NETWORK &amp; URL SAFETY • 읽는 시간 약 3분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              공용 와이파이 &amp; 가짜 피싱 사이트(URL) 구별하기
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              카페나 공항 무료 와이파이를 쓸 때 무엇을 조심해야 하는지, 그리고 주소창의 `https` 자물쇠 표시만 믿으면 안 되는 이유와 가짜 도메인을 구별하는 요령을 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 공용 와이파이 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 카페·공항 무료 와이파이 사용 시 주의할 점
          </h2>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40 space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <p>
              비밀번호가 걸려 있지 않은 개방형 와이파이나, 카페 이름과 비슷한 가짜 공유기(예: <code>Starbucks_Free_VIP</code>)에 접속하면 중간에서 트래픽을 가로채는 공격(MITM)에 노출될 수 있습니다.
            </p>
            <ul className="list-disc list-inside space-y-1">
              <li>은행 이체, 카드 결제, 주요 계정 로그인은 무료 와이파이 대신 <strong>LTE/5G 모바일 데이터</strong>로 전환해 진행하세요.</li>
              <li>노트북·스마트폰의 “개방형 네트워크 자동 연결” 옵션은 꺼두는 것이 안전합니다.</li>
            </ul>
          </div>
        </section>

        {/* 2. HTTPS와 URL 구별법 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. `https` 자물쇠가 있어도 피싱 사이트일 수 있습니다
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 dark:border-amber-900/50 dark:bg-amber-950/20 space-y-2">
              <h3 className="font-bold text-amber-900 dark:text-amber-200">🔒 자물쇠 = "안전한 회사"가 아닙니다</h3>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                <code>https://</code>는 내 기기와 해당 서버 사이의 통신이 암호화된다는 뜻일 뿐, 그 사이트가 진짜 공식 사이트인지 보증하지는 않습니다. 사기꾼도 무료 SSL 인증서를 발급받아 자물쇠를 달 수 있습니다.
              </p>
            </div>
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/20 space-y-2">
              <h3 className="font-bold text-indigo-900 dark:text-indigo-200">🔍 진짜 도메인 끝부분 확인하기</h3>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                예를 들어 <code>naver.com.login-check.xyz</code>처럼 앞부분에 유명 브랜드 이름을 넣고 뒤쪽에 낯선 도메인을 붙이는 수법이 흔합니다. 항상 <strong>첫 번째 슬래시(/) 바로 앞의 주 도메인</strong>을 확인하세요.
              </p>
            </div>
          </div>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="wifi-url-security-guide" />
    </div>
  );
};
