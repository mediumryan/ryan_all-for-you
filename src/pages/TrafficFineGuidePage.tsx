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
    fine: '벌점 없음 (단, 기본 금액이 범칙금보다 보통 1만 원 정도 높음)',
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
              DRIVING &amp; TRAFFIC RULES • 읽는 시간 약 4분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              교통 과태료 vs 범칙금 차이 &amp; 착한운전 마일리지
            </h1>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
              운전을 하다 보면 우편함에서 무인단속 사전통지서를 마주칠 때가 있습니다. 고지서를 펼쳐 보면 보통 ‘과태료’와 ‘범칙금’ 두 가지 금액이 함께 적혀 있는데, 범칙금이 1만 원 정도 더 저렴해 보여 무심코 범칙금을 선택하는 운전자들이 적지 않습니다. 하지만 당장 1만 원을 아끼려다 향후 자동차보험료 할증과 벌점이라는 더 큰 손해를 볼 수 있습니다.
            </p>
          </header>
        </div>

        {/* 1. 과태료 vs 범칙금 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            1. 과태료 vs 범칙금, 1만 원 아끼려다 더 큰 손해를 보는 이유
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            <strong>과태료</strong>는 무인단속 카메라(과속, 신호위반, 주정차 위반 등)에 적발되어 당시 운전석에 누가 앉아 있었는지 특정할 수 없을 때 <strong>차량 소유자(명의자)</strong>에게 부과하는 행정 처분입니다. 실제 운전자가 누구인지 확인하지 않기 때문에 운전면허 벌점이 부과되지 않으며, 가장 중요한 점으로 <strong>자동차보험료 할증 기록에도 남지 않습니다.</strong>
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            반면 <strong>범칙금</strong>은 도로 위에서 교통경찰관에게 직접 적발되거나, 무인단속 고지서를 받은 뒤 본인이 운전했음을 인정해 범칙금으로 전환 납부할 때 <strong>실제 위반 운전자</strong>에게 부과됩니다. 문제는 범칙금에는 위반 항목에 따라 벌점(예: 신호위반 15점, 시속 20~40km 초과 과속 15점 등)이 따라붙고, 신호위반·중앙선 침범·속도위반 같은 중대 법규 위반 기록이 일정 횟수 이상 쌓이면 다음 해 자동차보험 갱신 시 보험료가 최대 5~10% 이상 할증될 수 있다는 점입니다. 따라서 무인단속에 걸렸다면 특별한 사정이 없는 한 범칙금으로 전환하지 말고 과태료로 납부하는 것이 훨씬 유리합니다.
          </p>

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
        </section>

        {/* 2. 사전납부 감경 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            2. 과태료 사전납부 20% 감경, 범칙금보다 오히려 쌀 수 있습니다
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            많은 분이 놓치는 또 하나의 사실은 과태료를 일찍 내면 금액까지 범칙금보다 저렴해질 수 있다는 점입니다. 질서위반행위규제법에 따라 무인단속 사전통지서를 받은 뒤 <strong>의견진술 기한(보통 통지 후 약 15~20일 이내) 안에 과태료를 자진 납부하면 20% 감경</strong> 혜택을 받을 수 있습니다. 예를 들어 신호위반 과태료가 7만 원이고 범칙금이 6만 원일 때, 의견진술 기한 내에 과태료를 사전 납부하면 20%가 깎인 <strong>5만 6천 원</strong>만 내면 되므로 벌점도 피하고 돈도 아끼는 일석이조의 효과를 얻습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            반대로 고지서를 미뤄두고 납부 기한을 넘기면 감경 혜택이 사라질 뿐 아니라, 기한 경과 즉시 3%의 가산금이 붙고 이후 매월 1.2%씩 중가산금(최대 60개월, 총 75%까지)이 눈덩이처럼 불어납니다. 장기 체납 시에는 차량 압류나 번호판 영치 대상이 될 수도 있으니 사전통지서를 확인한 즉시 처리하는 것이 좋습니다.
          </p>
        </section>

        {/* 3. 착한운전 마일리지 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            3. 미리 쌓아두는 면허 보험, ‘착한운전 마일리지’ 활용법
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            아무리 조심해도 운전하다 보면 현장 경찰관에게 단속되어 벌점을 받거나 예기치 못한 교통사고로 벌점이 쌓일 수 있습니다. 이를 대비해 꼭 신청해 두어야 할 제도가 바로 <strong>착한운전 마일리지</strong>입니다. 운전면허를 보유한 사람이라면 경찰청 교통민원24(이파인)나 정부24 홈페이지·앱에서 1분 만에 무위반·무사고 서약을 할 수 있습니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            서약일로부터 1년간 교통사고를 내지 않고 도로교통법 위반 처분(과태료가 아닌 범칙금·면허정지 등)을 받지 않으면 매년 <strong>10점씩 마일리지</strong>가 차곡차곡 적립되며, 별도로 해지하지 않으면 매년 자동 갱신됩니다. 이렇게 쌓아둔 마일리지는 평소에 사라지지 않고 보관되어 있다가, 나중에 벌점이 40점 이상 누적되어 면허 정지 처분 위기에 놓였을 때 적립된 점수만큼 벌점을 차감해 정지 일수를 줄여주는 든든한 방패 역할을 합니다.
          </p>
        </section>

        {/* 4. 마무리 */}
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2">
          <h2 className="text-base font-bold text-emerald-900 dark:text-emerald-200">
            🚗 고지서를 받았을 때 기억할 한 줄 요약
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            무인단속 고지서가 날아왔다면 <strong>‘범칙금 전환 없이, 의견진술 기한 내 과태료 20% 감경 납부’</strong>가 대부분의 상황에서 가장 현명한 선택입니다. 아직 착한운전 마일리지 서약을 하지 않으셨다면 오늘 바로 온라인으로 신청해 두세요.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="traffic-fine-guide" />
    </div>
  );
};
