import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';

const COMPARISON = [
  {
    item: '부과 상황',
    fine: '무인단속 카메라(과속·신호·주정차) 등 운전자가 특정되지 않을 때',
    penalty: '현장 경찰관 단속 등으로 실제 운전자가 확인되었을 때',
  },
  {
    item: '부과 대상',
    fine: '차량 소유자(명의자)',
    penalty: '실제 위반 운전자',
  },
  {
    item: '벌점 여부',
    fine: '벌점 없음 (단, 금액이 범칙금보다 보통 1만원 정도 높음)',
    penalty: '위반 항목에 따라 벌점 부과 (누적 시 면허 정지/취소)',
  },
  {
    item: '자동차보험 할증',
    fine: '보험료 할증 영향 없음',
    penalty: '신호위반·중앙선 침범 등 중대 법규 위반 횟수에 따라 보험료 할증',
  },
];

export const TrafficFineGuidePage = () => {
  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="생활 상식" title="교통 과태료 vs 범칙금 차이 & 마일리지" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              DRIVING &amp; TRAFFIC RULES • 읽는 시간 약 3분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              교통 과태료 vs 범칙금 차이 &amp; 착한운전 마일리지
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              무인단속 고지서를 받으면 ‘과태료’와 ‘범칙금’ 중 선택할 수 있는데, 1만원 아끼려다 범칙금을 선택하면 오히려 손해를 볼 수 있습니다. 두 제도의 결정적인 차이와 사전납부 감경, 착한운전 마일리지 활용법을 정리했습니다.
            </p>
          </header>
        </div>

        {/* 1. 과태료 vs 범칙금 */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 과태료 vs 범칙금 한눈에 비교하기
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3 font-bold">구분</th>
                  <th className="px-4 py-3 font-bold text-indigo-700 dark:text-indigo-400">과태료</th>
                  <th className="px-4 py-3 font-bold text-rose-700 dark:text-rose-400">범칙금</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {COMPARISON.map((row) => (
                  <tr key={row.item} className="bg-white dark:bg-slate-900">
                    <td className="px-4 py-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">{row.item}</td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{row.fine}</td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-300">{row.penalty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            ※ 따라서 무인단속 고지서에서 1만원 더 저렴하다고 범칙금으로 전환 납부하면 <strong>벌점과 보험료 할증 기록</strong>이 남을 수 있으므로, 대부분 <strong>과태료 사전납부(20% 감경)</strong>를 선택하는 편이 유리합니다.
          </p>
        </section>

        {/* 2. 사전납부 & 착한운전 마일리지 */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2">
            <h2 className="font-bold text-emerald-900 dark:text-emerald-200">💰 과태료 의견진술 기한 내 20% 감경</h2>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              질서위반행위규제법에 따라 의견진술 기한(보통 통지 후 약 15~20일 이내) 안에 과태료를 자진 납부하면 <strong>20% 감경</strong> 혜택을 받을 수 있습니다. 반면 납부 기한을 넘기면 가산금(3%)과 중가산금이 붙습니다.
            </p>
          </div>
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 dark:border-indigo-900/50 dark:bg-indigo-950/20 space-y-2">
            <h2 className="font-bold text-indigo-900 dark:text-indigo-200">🏅 착한운전 마일리지 (연 10점 적립)</h2>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              경찰청 교통민원24(이파인)나 정부24에서 서약 후 1년간 무위반·무사고를 실천하면 매년 <strong>10점씩</strong> 마일리지가 쌓입니다. 추후 벌점 40점 이상으로 면허 정지 처분 위기가 올 때 적립된 마일리지만큼 벌점을 감경받을 수 있습니다.
            </p>
          </div>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="traffic-fine-guide" />
    </div>
  );
};
