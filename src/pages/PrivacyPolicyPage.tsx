import { Link } from 'react-router-dom';

export const PrivacyPolicyPage = () => {
  return (
    <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
        <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          PRIVACY POLICY
        </span>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
          개인정보처리방침 (Privacy Policy)
        </h1>
        <p className="mt-1 text-xs text-slate-500">최종 수정일: 2026년 12월 13일</p>
      </header>

      <div className="space-y-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <section>
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
            1. 개인정보의 수집 및 로컬 처리 원칙
          </h2>
          <p>
            All For You(`afyneed.com`)는 회원가입, 로그인, 별도의 개인정보 입력 폼 없이 100% 무료로 제공되는 웹 유틸리티 서비스입니다.
            급여 계산, 퇴직금, 글자수 세기, 문서 Diff 비교, 이미지 압축, D-Day 설정 등 이용자가 화면에 입력하거나 선택한 데이터는 외부 서버로 전송·저장되지 않으며, 오직 이용자 본인 브라우저의 메모리 및 로컬 저장소(`LocalStorage`)에만 보관됩니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
            2. 쿠키(Cookie) 및 제3자 광고 서비스(Google AdSense)
          </h2>
          <p>
            본 웹사이트는 서비스 운영 및 유지보수를 위해 Google LLC 등 제3자 광고 사업자가 제공하는 광고(Google AdSense)를 게재할 수 있습니다.
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1.5">
            <li>
              Google을 포함한 제3자 공급업체는 쿠키를 사용하여 이용자의 본 사이트 또는 다른 웹사이트 이전 방문 기록을 기반으로 맞춤형 광고를 제공할 수 있습니다.
            </li>
            <li>
              Google의 광고 쿠키 사용으로 인해 Google 및 파트너는 이용자의 본 사이트 및 인터넷상의 다른 사이트 방문 데이터를 토대로 맞춤형 광고를 게재할 수 있습니다.
            </li>
            <li>
              이용자는{' '}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:underline dark:text-indigo-400"
              >
                Google 광고 설정(adssettings.google.com)
              </a>
              을 방문하여 맞춤설정 광고를 사용 중지할 수 있으며, 브라우저 설정을 통해 쿠키 저장을 거부하거나 삭제할 수 있습니다.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
            3. 보안 로그 및 외부 API 연동
          </h2>
          <p>
            본 사이트는 Cloudflare Workers 인프라를 통해 서비스되며, DDoS 방어 및 안정적인 접속 유지를 위해 비식별 네트워크 보안 로그가 일시적으로 처리될 수 있습니다. 또한 실시간 환율 계산기 기능은 서버 측 캐시(ExchangeRate-API 데이터)를 조회하여 제공하며 이용자 개인을 식별할 수 있는 정보를 외부로 전달하지 않습니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
            4. 면책 및 문의처
          </h2>
          <p>
            본 사이트에서 제공하는 계산기 및 정보 콘텐츠는 참고용으로 제공되며, 관련 법령 및 고시 개정에 따라 실제 결과와 차이가 발생할 수 있습니다. 개인정보 처리와 관련한 문의는{' '}
            <Link to="/contact" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
              문의하기 페이지
            </Link>
            를 통해 연락해 주시기 바랍니다.
          </p>
        </section>
      </div>
    </article>
  );
};
