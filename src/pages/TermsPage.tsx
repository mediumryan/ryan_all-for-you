import { Link } from 'react-router-dom';

export const TermsPage = () => {
  return (
    <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
        <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          TERMS OF SERVICE
        </span>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
          서비스 이용약관
        </h1>
        <p className="mt-1 text-xs text-slate-500">시행일: 2026년 11월 28일 · 최종 개정: 2026년 12월 13일</p>
      </header>

      <div className="space-y-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <section>
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
            제1조 (목적)
          </h2>
          <p>
            본 약관은 All For You(이하 &ldquo;서비스&rdquo;, 도메인 `afyneed.com`)가 제공하는 웹 기반 계산기, 유틸리티, 정보 가이드 및 미니게임 콘텐츠의 이용 조건과 절차, 이용자와 서비스 운영자의 권리·의무 및 책임사항을 규정함을 목적으로 합니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
            제2조 (서비스의 제공 및 무료 이용)
          </h2>
          <p>
            서비스는 별도의 회원가입 없이 누구나 무료로 이용할 수 있으며, 급여·세율·청약·금융 계산기, 일정·달력 도구, 문서 비교, 이미지 압축 등 다양한 생활·업무 편의 기능을 제공합니다. 운영자는 서비스 품질 향상을 위해 기능의 전부 또는 일부를 수정·추가·변경할 수 있습니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
            제3조 (계산 결과의 참고용 성격 및 면책)
          </h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              본 서비스가 제공하는 실수령액, 실업급여, 퇴직금, 연말정산, 청약 가점, 부동산 중개보수, 환율 등 모든 계산 결과와 가이드 정보는 관련 법령 및 공개 고시 기준을 바탕으로 한 <strong>참고용 모의 계산 결과</strong>입니다.
            </li>
            <li>
              개별 사업장의 취업규칙, 비과세 항목, 개인별 공제 요건, 금융기관 우대율, 세법 및 시행령 개정 시차에 따라 실제 금액과 차이가 발생할 수 있으며, 최종 의사결정이나 법적·세무적 증빙이 필요한 경우에는 반드시 국세청·고용노동부·금융기관 등 공식 기관이나 전문가의 확인을 거쳐야 합니다.
            </li>
            <li>
              서비스는 무료로 제공되는 참고 도구의 한계상, 계산 결과를 신뢰하여 발생한 간접적·부수적 손해에 대해 법적 책임을 부담하지 않습니다.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
            제4조 (지식재산권 및 이용자 준수사항)
          </h2>
          <p>
            서비스 내 UI 디자인, 소스코드, 가이드 문서 및 콘텐츠에 대한 저작권은 운영자에게 귀속됩니다. 이용자는 자동화된 스크래핑·크롤링 봇을 통한 과도한 트래픽 유발, API 무단 남용, 서비스 정상 운영을 방해하는 행위를 해서는 안 됩니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
            제5조 (문의 및 준거법)
          </h2>
          <p>
            본 약관 및 서비스 이용과 관련한 문의사항은{' '}
            <Link to="/contact" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
              문의하기 페이지
            </Link>
            를 통해 접수할 수 있으며, 본 약관은 대한민국 법령에 따라 해석·적용됩니다.
          </p>
        </section>
      </div>
    </article>
  );
};
