export const PrivacyPolicyPage = () => {
  return (
    <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
        개인정보처리방침 (Privacy Policy)
      </h1>
      <p className="text-xs text-slate-500">최종 수정일: 2026년 11월 28일</p>

      <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <section>
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1">
            1. 개인정보의 수집 및 이용 목적
          </h2>
          <p>
            'All For You'는 사용자의 회원가입 없이 완전히 무료로 제공되는 정적 웹 유틸리티 서비스입니다.
            D-Day 등 사용자가 입력한 데이터는 서버로 전송되지 않으며, 사용자 개인 브라우저의 로컬 저장소(LocalStorage)에만 안전하게 보관됩니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1">
            2. 쿠키(Cookie) 및 제3자 광고 서비스(Google AdSense)
          </h2>
          <p>
            본 웹사이트는 구글(Google LLC)을 비롯한 제3자 광고 사업자가 제공하는 맞춤형 광고를 게재할 수 있습니다.
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>
              Google을 포함한 타사 공급업체는 쿠키를 사용하여 사용자의 본 사이트 또는 다른 웹사이트 방문 기록을 기반으로 광고를 게재합니다.
            </li>
            <li>
              사용자는 Google 광고 설정(https://adssettings.google.com)을 방문하여 맞춤설정 광고 게재에 사용되는 쿠키를 비활성화할 수 있습니다.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1">
            3. 면책 조항
          </h2>
          <p>
            본 사이트에서 제공하는 시계, 공휴일 표, 글자수 및 급여 계산기 등의 정보와 결과값은 참고용으로 제공되며,
            관련 법령의 개정이나 세법 변경에 따라 실제 결과와 차이가 있을 수 있습니다.
          </p>
        </section>
      </div>
    </div>
  );
};
