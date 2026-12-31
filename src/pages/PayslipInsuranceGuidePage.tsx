import { AdBanner } from '../components/common/AdBanner';
import { ToolGuideArticle } from '../components/common/ToolGuideArticle';
import { KnowledgeBreadcrumb } from '../components/common/KnowledgeBreadcrumb';
import { getStatutoryRates } from '../data/statutoryRegistry';

export const PayslipInsuranceGuidePage = () => {
  const statutory = getStatutoryRates();
  const npPct = (statutory.nationalPension.employeeRate * 100).toFixed(2);
  const hiPct = (statutory.healthInsurance.employeeRate * 100).toFixed(3);
  const ltcPct = (statutory.longTermCare.ratioOfHealthInsurance * 100).toFixed(2);
  const eiPct = (statutory.employmentInsurance.employeeRate * 100).toFixed(1);

  return (
    <div className="space-y-8">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-8">
        <div>
          <KnowledgeBreadcrumb subCategory="기초 실무" title="급여명세서 해석 & 4대보험 기본 상식" />
          <header className="border-b border-slate-100 pb-5 dark:border-slate-800">
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              PAYSLIP &amp; 4 MAJOR INSURANCES • 읽는 시간 약 5분
            </span>
            <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              직장인 급여명세서 항목별 해석 &amp; 4대보험 기본 상식
            </h1>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
              첫 월급날 통장에 찍힌 금액을 보고 "내가 계약한 연봉을 12로 나눈 것보다 왜 이렇게 적지?"라며 놀란 경험은 직장인이라면 누구나 한 번쯤 겪는 통과의례입니다. 급여명세서에는 세전 급여에서 각종 사회보험료와 세금이 빠지는 구조가 고스란히 담겨 있습니다. {statutory.year}년 법정 요율을 기준으로 급여명세서의 구조와 4대보험, 그리고 근로소득세의 원리를 알기 쉽게 풀어드립니다.
            </p>
          </header>
        </div>

        {/* 1. 급여명세서 큰 구조 */}
        <section className="space-y-3.5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. 급여명세서의 뼈대: 지급 항목(과세·비과세)과 공제 항목
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            복잡해 보이는 급여명세서도 크게 보면 왼쪽의 <strong>지급 항목(세전 급여)</strong>과 오른쪽의 <strong>공제 항목(세금 및 보험료)</strong> 두 덩어리로 나뉩니다. 지급 합계에서 공제 합계를 뺀 최종 금액이 바로 내 통장으로 입금되는 '실수령액'입니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            여기서 꼭 알아두어야 할 핵심 개념이 '과세급여'와 '비과세급여'의 구분입니다. 지급 항목에는 기본급, 직책수당, 연장근로수당처럼 세금을 매기는 과세급여와 함께 식대, 자가운전보조금, 육아수당처럼 법이 정한 한도 내에서 세금을 매기지 않는 비과세 수당이 섞여 있습니다. 4대보험료와 소득세는 세전 총액 전체가 아니라, 총액에서 비과세 수당을 뺀 <strong>과세급여(보수월액)</strong>를 기준으로 계산됩니다. 따라서 같은 세전 월급 300만 원이라도 식대 20만 원이 비과세로 분리되어 있다면 과세급여가 280만 원으로 줄어들어 매달 떼이는 세금과 보험료가 조금씩 가벼워집니다.
          </p>
        </section>

        {/* 2. 4대보험 상세 */}
        <section className="space-y-3.5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. 매달 빠져나가는 4대보험, {statutory.year}년 요율과 숨은 특징
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            근로자가 급여에서 부담하는 사회보험은 국민연금, 건강보험(장기요양보험 포함), 고용보험입니다. 흔히 말하는 '4대보험'의 나머지 하나인 산재보험은 회사가 전액(100%) 부담하기 때문에 근로자의 급여명세서 공제란에는 나타나지 않습니다. 각 보험은 내 월급에 아래의 법정 요율을 곱해 산정되며, 회사가 절반(고용보험은 회사 부담률이 더 높음)을 함께 내어주는 구조입니다.
          </p>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                <tr>
                  <th scope="col" className="px-4 py-3 font-bold">보험 항목</th>
                  <th scope="col" className="px-4 py-3 font-bold">근로자 부담 요율 ({statutory.year}년)</th>
                  <th scope="col" className="px-4 py-3 font-bold">핵심 역할 및 특이사항</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">국민연금</td>
                  <td className="px-4 py-3 font-mono font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                    {npPct}%
                  </td>
                  <td className="px-4 py-3">
                    만 65세 이후 노후·장애·유족연금 재원. 기준소득월액 상·하한액(
                    {statutory.nationalPension.baseMin.toLocaleString()}원 ~{' '}
                    {statutory.nationalPension.baseMax.toLocaleString()}원) 적용
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">건강보험</td>
                  <td className="px-4 py-3 font-mono font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                    {hiPct}%
                  </td>
                  <td className="px-4 py-3">
                    병원·약국 진료비 급여 지원. 매년 4월 전년도 실제 소득 기준 보수총액 정산 발생
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">장기요양보험</td>
                  <td className="px-4 py-3 font-mono font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                    건강보험료의 {ltcPct}%
                  </td>
                  <td className="px-4 py-3">
                    고령·노인성 질병 요양 서비스 지원. 건강보험료에 비례해 자동 산정
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">고용보험</td>
                  <td className="px-4 py-3 font-mono font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                    {eiPct}%
                  </td>
                  <td className="px-4 py-3">
                    퇴직 시 실업급여, 육아휴직 급여, 내일배움카드 훈련비 지원 재원
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            실무에서 직장인들이 자주 당황하는 현상 두 가지가 있습니다. 첫째는 <strong>매년 4월 급여가 갑자기 줄어드는 현상</strong>입니다. 이는 건강보험공단이 전년도 1년 동안 내가 실제로 받은 총급여(성과급·인센티브 포함)를 기준으로 보험료를 다시 계산해 부족분을 4월 월급에서 한꺼번에 정산(건강보험 연말정산)하기 때문입니다. 둘째는 국민연금의 <strong>기준소득월액 상한액</strong>입니다. 월 과세급여가 {statutory.nationalPension.baseMax.toLocaleString()}원을 넘더라도 그 이상 구간에는 국민연금 요율이 추가로 붙지 않고 상한액 기준으로만 공제됩니다.
          </p>
        </section>

        {/* 3. 근로소득세 & 80/100/120% 원천징수 */}
        <section className="space-y-3.5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            3. 근로소득세와 원천징수비율(80% · 100% · 120%) 선택의 비밀
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            4대보험 외에 매달 공제되는 또 하나의 큰 항목은 <strong>근로소득세</strong>와 그 10%에 해당하는 <strong>지방소득세</strong>입니다. 근로소득세는 국세청이 정한 '근로소득 간이세액표'에 따라 부양가족 수와 월 과세급여 구간을 기준으로 매달 대략적인 세금을 미리 떼어 둔 뒤, 다음 해 2월 연말정산에서 신용카드 사용액, 의료비, 월세 세액공제 등을 반영해 최종 정산하는 방식으로 운영됩니다.
          </p>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            이때 회사 인사팀에 신청해 매달 떼이는 소득세 비율을 간이세액표 기준의 <strong>80%, 100%, 120%</strong> 중 하나로 선택할 수 있습니다. 80%를 선택하면 매달 손에 쥐는 실수령액이 조금 늘어나지만 연말정산 때 환급액이 줄거나 오히려 세금을 토해낼 가능성이 커집니다. 반대로 120%를 선택하면 매달 월급은 약간 줄어들지만 연말정산 때 '13월의 월급'으로 돌려받을 확률이 높아집니다. 결국 1년 전체로 내는 총 세금은 동일하므로, 본인의 자금 운용 성향에 맞게 선택하면 됩니다.
          </p>
        </section>

        {/* 4. 마무리 */}
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2">
          <h2 className="text-base font-bold text-emerald-900 dark:text-emerald-200">
            4. 급여명세서를 매달 1분씩만 확인하는 습관
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-7">
            급여명세서 교부는 회사의 법적 의무입니다. 매달 월급날 통장 잔고만 확인하고 넘어가기보다, 명세서를 열어 내 기본급과 연장수당이 정확히 반영되었는지, 비과세 식대가 누락되지는 않았는지, 4대보험 요율이 정상 적용되었는지 1분만 점검해 보세요. 내 급여의 흐름을 정확히 읽을 줄 아는 것만으로도 연말정산 절세 전략과 이직 시 연봉 협상에서 훨씬 유리한 고지를 점할 수 있습니다.
          </p>
        </section>
      </article>

      <AdBanner />
      <ToolGuideArticle toolId="payslip-insurance-guide" />
    </div>
  );
};
