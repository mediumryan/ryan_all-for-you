import { Link } from 'react-router-dom';
import { ALL_TOOLS } from '../data/tools';
import { STATUTORY_UPDATE_REGISTRY } from '../data/statutoryRegistry';

export const AboutPage = () => {
  return (
    <article className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <header className="border-b border-slate-100 pb-6 dark:border-slate-800">
        <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
          ABOUT ALL FOR YOU
        </span>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
          All For You 서비스 소개 및 운영 원칙
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          All For You(`afyneed.com`)는 대한민국 직장인, 프리랜서, 대학생, 취업준비생이 일상과 업무에서 매일 마주치는 계산·변환·일정 관리를 회원가입이나 앱 설치 없이 즉시 해결할 수 있도록 만든 무료 웹 유틸리티 허브입니다.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          1. 우리가 지키는 3가지 핵심 가치
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-xl mb-1">🔒</div>
            <h3 className="font-bold text-slate-900 dark:text-white">철저한 로컬 프라이버시</h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              급여, 퇴직금, 대출, 자소서 글자수, 텍스트 Diff 비교, 이미지 압축 등 민감한 데이터는 외부 서버로 전송하지 않고 사용자 브라우저 메모리 내에서만 처리합니다.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-xl mb-1">⚖️</div>
            <h3 className="font-bold text-slate-900 dark:text-white">법령·고시 기반 정확성</h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              근로기준법, 고용보험법, 소득세법, 주택임대차보호법, 과기정통부 월력요항 등 공식 정부 고시 기준에 따라 매년·매분기 수치를 점검하고 갱신합니다.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="text-xl mb-1">⚡</div>
            <h3 className="font-bold text-slate-900 dark:text-white">누구나 100% 무료</h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              현재 제공 중인 {ALL_TOOLS.length}종의 실용 도구와 미니게임은 PC와 모바일 환경 모두에 최적화되어 있으며 별도의 유료 결제 없이 무료로 이용할 수 있습니다.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          2. 법령·세율 정기 검증 및 업데이트 체계
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          세율, 4대 보험 요율, 최저시급, 공휴일 데이터 등은 시간이 지나면 변동되기 때문에, All For You는 별도의 법령 업데이트 레지스트리를 운영하며 아래 핵심 항목들을 주기적으로 검증합니다.
        </p>

        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800/80 dark:text-slate-300">
              <tr>
                <th scope="col" className="px-4 py-3 font-bold">도구명</th>
                <th scope="col" className="px-4 py-3 font-bold">공식 기준 출처</th>
                <th scope="col" className="px-4 py-3 font-bold">점검 주기</th>
                <th scope="col" className="px-4 py-3 font-bold">최근 검증일</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {STATUTORY_UPDATE_REGISTRY.slice(0, 8).map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                  <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-white">
                    <Link to={item.route} className="hover:text-indigo-600 dark:hover:text-indigo-400">
                      {item.name}
                    </Link>
                  </td>
                  <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">{item.officialSource.agency}</td>
                  <td className="px-4 py-2.5 text-slate-500 dark:text-slate-400">{item.updateCycle}</td>
                  <td className="px-4 py-2.5 font-mono text-slate-500 dark:text-slate-400">{item.lastVerifiedDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          3. 함께 보면 좋은 가이드 및 문의
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          단순한 계산 결과뿐만 아니라 계산 원리와 절세·생활 노하우를 이해하실 수 있도록{' '}
          <Link to="/guides" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            실전 가이드 칼럼
          </Link>
          을 함께 제공하고 있습니다. 수치 오류 제보나 새로운 기능 제안은{' '}
          <Link to="/contact" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            문의하기 페이지
          </Link>
          를 통해 언제든 전달해 주세요.
        </p>
      </section>
    </article>
  );
};
